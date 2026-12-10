import { randomUUID } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import { basename, join } from "node:path";

const journalKey = "capture-plugin-pointer-journal";
const activePages = new WeakSet();

export async function recordPage(page, directory, task, walkthrough) {
  if (activePages.has(page)) throw new Error("A recording already owns this page.");
  activePages.add(page);
  try {
    return await capture(page, directory, task, walkthrough);
  } finally {
    activePages.delete(page);
  }
}

async function capture(page, directory, task, walkthrough) {
  await mkdir(directory);
  const cdp = await page.context().newCDPSession(page);
  const owner = { keyName: journalKey, id: randomUUID() };
  let screencastStarted = false;
  let timer;
  let ioFailure;
  let pending = Promise.resolve();
  const frames = [];

  try {
    const viewport = await page.evaluate(({ keyName, id }) => {
      const key = Symbol.for(keyName);
      if (window[key]) throw new Error("A recording already owns this document.");
      const events = [];
      const controller = new AbortController();
      const viewport = { width: innerWidth, height: innerHeight, dpr: devicePixelRatio };
      const journal = { id, events, controller, root: document.documentElement, viewport, changed: false };
      window[key] = journal;
      const options = { capture: true, passive: true, signal: controller.signal };
      const log = (event) => {
        if (!event.isTrusted || ("pointerType" in event && event.pointerType !== "mouse")) return;
        if (event.type === "click" && event.detail === 0) return;
        const observation = {
          type: event.type,
          epochSeconds: (performance.timeOrigin + event.timeStamp) / 1000,
          x: event.clientX,
          y: event.clientY,
          button: event.button,
          buttons: event.buttons,
        };
        if (event.type === "wheel") {
          observation.deltaX = event.deltaX;
          observation.deltaY = event.deltaY;
          observation.deltaMode = event.deltaMode;
        }
        events.push(observation);
      };
      for (const type of ["pointermove", "pointerdown", "pointerup", "click", "dblclick", "auxclick", "contextmenu", "wheel"]) {
        window.addEventListener(type, log, options);
      }
      const setChanged = () => { journal.changed = true; };
      window.addEventListener("resize", setChanged, options);
      window.visualViewport?.addEventListener("resize", setChanged, options);
      window.addEventListener("pagehide", () => {
        controller.abort();
        delete window[key];
      }, options);
      return viewport;
    }, owner);

    const firstFrame = new Promise((resolve) => {
      cdp.on("Page.screencastFrame", ({ data, metadata, sessionId }) => {
        pending = pending.then(async () => {
          try {
            if (!Number.isFinite(metadata.timestamp)) throw new Error("Chromium omitted the frame timestamp.");
            if (metadata.timestamp < (frames.at(-1)?.epochSeconds ?? 0)) {
              throw new Error("The Chromium frame clock moved backwards.");
            }
            if (metadata.pageScaleFactor !== 1) throw new Error("The page scale changed during recording.");
            const file = `frame-${String(frames.length).padStart(6, "0")}.png`;
            await writeFile(join(directory, file), Buffer.from(data, "base64"), { flag: "wx" });
            frames.push({ file, epochSeconds: metadata.timestamp, metadata });
            resolve();
          } finally {
            await cdp.send("Page.screencastFrameAck", { sessionId });
          }
        }).catch((error) => { ioFailure ??= error; });
      });
    });

    await cdp.send("Page.startScreencast", { format: "png", everyNthFrame: 1 });
    screencastStarted = true;
    await Promise.race([
      firstFrame,
      new Promise((_, reject) => {
        timer = setTimeout(() => reject(ioFailure ?? new Error("Chromium supplied no frames.")), 5000);
      }),
    ]);
    clearTimeout(timer);
    const outcome = await walkthrough();
    const { events, stopEpochSeconds } = await page.evaluate(({ keyName, id }) => {
      const journal = window[Symbol.for(keyName)];
      if (journal?.id !== id || journal.root !== document.documentElement) {
        throw new Error("The document changed during recording.");
      }
      const { viewport } = journal;
      if (journal.changed || innerWidth !== viewport.width || innerHeight !== viewport.height ||
          devicePixelRatio !== viewport.dpr || (visualViewport && visualViewport.scale !== 1)) {
        throw new Error("The viewport changed during recording.");
      }
      return {
        events: journal.events,
        stopEpochSeconds: (performance.timeOrigin + performance.now()) / 1000,
      };
    }, owner);
    await cdp.send("Page.stopScreencast");
    screencastStarted = false;
    await pending;
    if (ioFailure) throw ioFailure;
    const recordedFrames = frames.filter((frame) => frame.epochSeconds <= stopEpochSeconds);
    if (!recordedFrames.length || stopEpochSeconds <= recordedFrames[0].epochSeconds) {
      throw new Error("The frame clock did not align with the page clock.");
    }

    const manifest = join(directory, "manifest.json");
    await writeFile(manifest, JSON.stringify({
      session_id: basename(directory),
      task,
      outcome,
      viewport,
      firstFrameEpochSeconds: recordedFrames[0].epochSeconds,
      stopEpochSeconds,
      frames: recordedFrames,
      events,
    }, null, 2) + "\n", { flag: "wx" });
    return manifest;
  } finally {
    clearTimeout(timer);
    if (screencastStarted) {
      await cdp.send("Page.stopScreencast").catch(() => {});
    }
    await pending;
    await cdp.detach().catch(() => {});
    await page.evaluate(({ keyName, id }) => {
      const key = Symbol.for(keyName);
      if (window[key]?.id === id) {
        window[key].controller.abort();
        delete window[key];
      }
    }, owner).catch(() => {});
  }
}
