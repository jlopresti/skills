---
name: create-demo-video
description: Edit new or existing recordings into a local demo video with cuts, captions, zooms, privacy masks, and optional cursor animation, shortcut badges, or source audio.
---

# Edit a demo video

Use [capture-demo-video](../capture-demo-video/SKILL.md) when footage is missing. Keep the original and write edits to a local scratch directory outside tracked source paths.

1. Use the verified launcher from [cirro-setup](../cirro-setup/SKILL.md). Run `cirro inspect "/absolute/path/to/source.webm" --json` on each source. Check the dimensions, duration, frame rate, and audio tracks. Cirro accepts WebM and supported MP4 files and renders VP9 WebM. Review the footage to find the start, action, result, and any delayed state changes.
2. Run `cirro schema` and write a version 1 [screenplay](references/screenplay.md). Use one continuous section with trims at the ends. For silent footage, speed up idle sections while keeping transitions and results readable. For sound, select the intended source track and use contiguous clips at normal speed.
3. Start with the full frame. Zoom toward small controls or results only when it improves readability. Hold the framing through the result and set `edit.style.reduced_motion` when requested. Use short captions and highlights that leave the controls and input badges visible. Set `edit.style.accent` to blue (`#4a8fff`) for walkthroughs, red (`#ef6b73`) for a reproduced bug, or green (`#58c98a`) for a verified fix.
4. Use only verified [action timing](../capture-demo-video/references/action-timing.md) for cursor animation and badges. Use a character count for ordinary typing and a protected marker for sensitive typing. If the original cursor is visible, omit pointer events and retain any trustworthy keyboard events.
5. Apply opaque masks for all private pixels. Check the full affected range, including changes in position, zoom, and the composed cover. Use a clean take if masks would obscure the evidence.

## Validate and render

Fix validation errors before rendering. Inspect hard-to-read or sensitive moments with `frame` by substituting the corresponding story time. Use fresh output paths.

```sh
cirro validate "/absolute/path/to/screenplay.json" --json
cirro frame "/absolute/path/to/screenplay.json" --at-ms 2000 -o "/absolute/path/to/review.png"
cirro render "/absolute/path/to/screenplay.json" -o "/absolute/path/to/demo.webm" --json
cirro inspect "/absolute/path/to/demo.webm" --json
```

Play the rendered file. Check the cover, opening context, important transitions, and result. Review masks throughout their affected ranges. If the demo needs audio, listen for the intended sound at the matching action and for unrelated speech or notifications. Deliver the verified local video and mention limitations. When publication is authorized, continue with [share-demo-video](../share-demo-video/SKILL.md).
