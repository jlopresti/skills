---
name: capture-demo-video
description: Record a browser, application window, or display for a product demo, with synchronized input timing when available. Use for new walkthrough footage, motion, and before-and-after video.
---

# Record a demo

Use [capture-screenshot](../capture-screenshot/SKILL.md) for still evidence and [create-demo-video](../create-demo-video/SKILL.md) to edit existing footage.

1. Pick one task with a visible result. For before-and-after footage, match the task, viewport, scale, theme, fixture data, and recording settings across versions.
2. Use test data and close unrelated windows or notifications. Keep original media and logs in a fresh local directory outside tracked source paths. Capture the smallest area that shows the interaction, including any dialogs it opens.
3. Use [native recording](references/native-recording.md) for a window, display, multiple documents, or sound. Use [Chromium recording](references/chromium-recording.md) for silent footage of a stable top-level page with synchronized pointer events. If the session already offers an authorized recorder, use it when the resulting footage meets the same requirements.
4. Make a short test in the same capture context. Play it back and check the target, readable geometry, cursor, and any requested audio. Repeat the test after a permission or recorder change.
5. Show the starting state, run the real interaction, and hold the result long enough to read. Record silently unless sound is part of the demonstrated behavior. Keep the recorded cursor unless you have a synchronized pointer journal and plan to animate it.
6. Finalize the recording and inspect it for missing states, clipped UI, and private content. For sound, confirm it matches the action and check for background audio. Stop the processes started for the recording and restore temporary settings.

If you can collect events, follow [action timing](references/action-timing.md) before the take. Keep partial observations and skip effects whose timing cannot be verified.

For capture-only delivery, give the reviewed video and any relevant limitations. For an edit, pass the original video, settings, task, observed outcome, version, and available timing data to [create-demo-video](../create-demo-video/SKILL.md). Keep a recording with private content local until a clean retake or redacted edit passes review.
