# Align actions with footage

Keep a local structured journal. Use an existing authorized input journal when available. Record the session, action order, and clock name and units. For each action, record the timestamp of actual input or the measured interval between dispatch and completion. Keep failures and intervals in the journal. Record coordinates in the original coordinate space, including the viewport or capture bounds and scale.

Record pointer moves, button presses, double-clicks, drag endpoints, scroll position and direction, and relevant shortcuts. Keep single-key commands when they explain visible behavior. Use a character count for ordinary typing and a protected marker with no value or length for sensitive typing. Keep typed strings, secrets, and sensitive key names out of logs, captions, and command arguments.

## Map the clock

Use the timestamp of the first frame and input events from the same clock when available. For variable-rate footage, use the actual frame presentation times. For separate clocks, use a harmless visible synchronization signal with a measured input-clock time and a decoded video time.

```text
video_event_ms = (event_clock_seconds - anchor_clock_seconds) * 1000 + anchor_video_ms
```

Use a second anchor near the end to detect drift, dropped frames, or pauses. A recorder launch, file timestamp, or application response with unknown latency gives no exact anchor. If the recording pauses or its clock resets, use verified per-segment anchors or skip the affected effects. Treat dispatch intervals as uncertainty, even when the input call succeeded.

## Map the position

The screenplay uses full decoded frame pixels. Subtract the capture origin in the same units as the event, then scale by the ratio of decoded size to capture-region size for each axis.

```text
video_x = (event_x - region_x) * video_width / region_width
video_y = (event_y - region_y) * video_height / region_height
```

Account for browser device-pixel ratio, desktop scaling, and the window frame. Check that a known action lands on its target in the video. Recheck the transform if capture geometry changes.

Pass only confirmed positions and defensible recording-relative timestamps to `recording.events` in the [screenplay](../../create-demo-video/references/screenplay.md). Preserve original order when events share a timestamp. Omit pointer events when the source includes the cursor. Keyboard-only effects can use aligned events without pointer data. Use a caption if a shortcut is relevant but its exact timing is uncertain.
