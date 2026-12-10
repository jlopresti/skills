const assert = require("node:assert/strict");
const { mkdtemp, readFile, rm } = require("node:fs/promises");
const { tmpdir } = require("node:os");
const { join } = require("node:path");
const { test } = require("node:test");
const { chromium } = require("playwright");

test("a navigation during a take leaves the next recording independent", async (t) => {
  const { recordPage } = await import("../plugins/capture/skills/capture-demo-video/scripts/record-page.mjs");
  const directory = await mkdtemp(join(tmpdir(), "capture-test-"));
  t.after(() => rm(directory, { recursive: true, force: true }));
  const browser = await chromium.launch({
    chromiumSandbox: true,
    executablePath: process.env.CAPTURE_TEST_CHROMIUM,
  });
  t.after(() => browser.close());
  const page = await browser.newPage();
  await page.setContent("<h1>First page</h1>");

  const interrupted = recordPage(page, join(directory, "first"), "Navigate", async () => {
    await page.goto("data:text/html,<button>New page</button>");
    await assert.rejects(
      recordPage(page, join(directory, "overlap"), "Overlap", async () => "Overlapped"),
      /already owns this page/
    );
    return "Navigated";
  });
  await assert.rejects(interrupted, /document changed/);
  await assert.rejects(readFile(join(directory, "first", "manifest.json")), { code: "ENOENT" });

  const path = await recordPage(page, join(directory, "retry"), "Click", async () => {
    await page.getByRole("button", { name: "New page" }).click();
    return "Clicked";
  });
  const manifest = JSON.parse(await readFile(path, "utf8"));
  assert.equal(manifest.outcome, "Clicked");
  assert.equal(manifest.events.filter((event) => event.type === "click").length, 1);
  assert.ok(manifest.frames.length > 0);
});
