# Record a Chromium page

Use Node.js and the project's existing Playwright setup. Import [record-page.mjs](../scripts/record-page.mjs) in the process that owns the authorized Chromium `page`. For a new browser session, keep `chromiumSandbox: true`. If the host blocks startup, use an existing permitted session, request approval for just the browser launch, or choose another recorder. Complete navigation and setup before recording.

Choose a fixed viewport at default zoom. The helper captures the compositor for one top-level document. Keep the page open and active through the take. For reloads, cross-document navigation, resize, embedded-frame actions, browser chrome, native dialogs, or sound, choose [native recording](native-recording.md) if those elements are part of the demo.

Use a fresh absolute take path under an existing scratch directory. The helper creates the directory, waits for the first frame, and runs the supplied walkthrough. Return a description of the outcome you observed. Keep unsuccessful takes local for troubleshooting and use a new path on retry.

```js
import { randomUUID } from "node:crypto";
import { join } from "node:path";
import { recordPage } from "/absolute/path/to/capture-demo-video/scripts/record-page.mjs";

const takeDir = join(scratchDir, `take-${randomUUID()}`);
const manifest = await recordPage(page, takeDir, "Open appearance settings", async () => {
  await page.mouse.move(20, 20);
  const control = page.getByRole("button", { name: "Appearance" });
  await control.hover();
  await control.click();
  await page.getByRole("heading", { name: "Appearance" }).waitFor();
  await page.waitForTimeout(1500);
  return "The appearance settings were visible";
});
console.log(manifest);
```

Run the same flow on a short test before the full walkthrough. The helper records trusted mouse events with Chromium frame timestamps on the Unix epoch clock. A document replacement or viewport change invalidates the take. Collect keyboard actions separately with [action timing](action-timing.md).

From the take directory, use the verified launcher from [cirro-setup](../../cirro-setup/SKILL.md).

```sh
cirro encode-capture manifest.json -o recording.webm --json
```

Cirro writes `recording.webm` and `recording.json`. Use the sidecar's `recording` object as the starting point for the screenplay. Cirro maps CSS coordinates to decoded frame pixels and measures time from the first frame. It keeps static frames visible until the next sample. Review the sidecar's normalized events alongside the raw manifest. If the encoder omits an observed action such as wheel or double-click, add it only after checking its coordinates and time against the video and removing any duplicate effect. Browser compositor frames exclude the host cursor, so the editor can animate a pointer from those observations.
