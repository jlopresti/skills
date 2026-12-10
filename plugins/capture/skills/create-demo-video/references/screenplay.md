# Cirro screenplay

Use `cirro schema` from the verified launcher in [cirro-setup](../../cirro-setup/SKILL.md) for the complete field contract and `cirro validate` for exact mapped times.

| Section | Contents |
| --- | --- |
| `version` | `1`. |
| `recording` | Source path, decoded dimensions, and optional platform and events. Relative paths resolve from the screenplay directory. A Cirro sidecar supplies a starting point. |
| `edit.clips` | Ordered source ranges in milliseconds with optional `speed`, default 1. Keep ranges contiguous when splitting at a speed change. |
| `edit.cover` | Required `at_ms` in story time. Cirro encodes the composed cover before the story. Keep authored times relative to the story. |
| `edit.audio` | Select `source_track` by zero-based audio-stream index. For a Cirro system-audio recording use `0`. Keep clips contiguous at speed 1. Omit the field for silent output. |
| `edit.camera` | Keyframes with `at_ms`, `center` in recording pixels, and `zoom`. Zoom 1 shows the full frame. |
| `edit.captions` | Story-time ranges and `text`. |
| `edit.highlights`, `edit.redactions` | Story-time ranges and `rect` in recording pixels. Redactions cover pixels with an opaque mask. |
| `edit.style` | Optional appearance and reduced motion. |
| `render` | Output width, height, and frame rate. Preserve aspect ratio. Match source frame rate up to 60 fps. Use a width near 1440 pixels when the source supports it. |

Clip times and `recording.events[].source_ms` refer to the source starting at its first frame. Camera times and overlay ranges refer to the edited story. Each range includes its start and excludes its end. At speed 4, a 4,000 ms source range lasts 1,000 ms in the story.

Use the actual recorded `move`, `click`, `double_click`, `drag`, `scroll`, `shortcut`, and `typing` events. Use full recording pixels and preserve event ordering. Clicks carry the button, and drags carry `from` and `to` points. A shortcut carries `key` and `modifiers`. For ordinary typing, use a count such as `"display": {"mode": "count", "characters": 8}`. For sensitive typing, use only `"display": {"mode": "protected"}`.

## Example

Replace the example's source path, dimensions, timings, and annotations with reviewed values from the actual footage. The second clip compresses a four-second wait into one second. The redaction covers the four-second story and the chosen cover.

```json
{
  "version": 1,
  "recording": {
    "path": "source.webm",
    "dimensions": {"width": 960, "height": 540}
  },
  "edit": {
    "clips": [
      {"start_ms": 0, "end_ms": 1500},
      {"start_ms": 1500, "end_ms": 5500, "speed": 4},
      {"start_ms": 5500, "end_ms": 7000}
    ],
    "cover": {"at_ms": 3000},
    "captions": [{"start_ms": 2500, "end_ms": 4000, "text": "The filtered results appear."}],
    "redactions": [
      {"start_ms": 0, "end_ms": 4000, "rect": {"x": 720, "y": 12, "width": 220, "height": 58}}
    ]
  },
  "render": {"width": 960, "height": 540, "fps": 30}
}
```
