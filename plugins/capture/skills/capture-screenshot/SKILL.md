---
name: capture-screenshot
description: Capture an app or browser screenshot, annotate a visible result, or redact private pixels. Use for still evidence and matched before-and-after screenshots.
---

# Capture a screenshot

Use one screenshot for a result and a matched pair for a comparison. Match viewport, scale, theme, app state, and fixture data across revisions. Use [capture-demo-video](../capture-demo-video/SKILL.md) when the evidence depends on motion or timing.

1. Prepare the target with test data. Save the original PNG to a fresh local directory outside tracked source paths.
2. For a browser or remote session, use its authorized screenshot command, such as Playwright's `page.screenshot({path: "/absolute/path/to/raw.png"})`. For a desktop window or display, use the commands below.
3. If the PNG contains private pixels, redact them before delivery. Add a caption or highlight when it helps locate or explain the result.
4. Open each final PNG at its intended viewing size. Check readability, annotation placement, and opaque coverage of all private pixels. Label comparison images and deliver the reviewed files. Keep raw copies local unless the user requests them and they are safe for the audience.

## Capture a native window

Use the verified launcher from [cirro-setup](../cirro-setup/SKILL.md) for all `cirro` commands.

```sh
cirro record --list --json
cirro screenshot --window WINDOW_ID -o "/absolute/path/to/raw.png" --json
```

Use a current ID from the source list. Use `--screen SCREEN_ID` for a display. For permission errors or unsupported desktop sessions, follow [native capture access](../capture-demo-video/references/native-recording.md#desktop-access-and-alternatives) or use the session's built-in still capture.

## Annotate or redact

Measure each rectangle in the PNG's pixels. Write an annotations JSON file with the fields you need.

```json
{
  "caption": "The filter stays visible after scrolling.",
  "highlights": [{"x": 40, "y": 120, "width": 174, "height": 42}],
  "redactions": [{"x": 450, "y": 12, "width": 190, "height": 36}]
}
```

```sh
cirro annotate "/absolute/path/to/raw.png" "/absolute/path/to/annotations.json" -o "/absolute/path/to/result.png" --json
```

When masking would obscure the evidence, recapture with test data. For an authorized external handoff, attach the reviewed PNGs and verify that the destination displays them.
