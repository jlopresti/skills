# Record a window or display

Use the verified launcher from [cirro-setup](../../cirro-setup/SKILL.md) for each `cirro` command below. List sources in the desktop session where you plan to record.

```sh
cirro record --list --json
cirro record --window WINDOW_ID --duration-ms 4000 -o "/absolute/path/to/test.webm" --json
cirro record --window WINDOW_ID -o "/absolute/path/to/recording.webm" --json
```

Replace `WINDOW_ID` with the current ID of the intended window. If that window is missing, refresh the list or use another recorder for the same window. For dialogs outside it, confirm permission to include the whole display before switching to `--screen SCREEN_ID`. Refresh IDs after window or display changes.

For an open-ended recording, run in a foreground terminal and press Ctrl+C once to finalize. Use `--duration-ms` when the actions fit a known duration. Choose a new output path on every take. Keep the adjacent JSON with the WebM. It includes a `recording` section for editing.

Cirro shows the system cursor by default. Use `--cursor hidden` for a synchronized animated cursor. Cirro's native recorder supplies no input journal. Use an authorized journal from the tool driving the app if one is available.

## Capture sound

On macOS, add `--system-audio` to capture playback with the microphone off. A window captures the owning application's audio, including its other windows and tabs. A display captures the system mix. Pause unrelated playback and verify that the chosen sound plays in the test recording. Check for `capture.audio_streams: 1` in the sidecar. On Windows and Linux, use an available audio-capable recorder if sound is essential.

## Desktop access and alternatives

- On macOS, `record --list --json` checks access without prompting. If the permitted execution context reports `permission_required`, run `cirro record --list --request-permission` to request consent. Follow the OS prompt for the app it names and repeat the short test. Use the host's approval flow if the shell sandbox itself blocks the native capture API.
- On Windows, a private desktop can list a display while hiding the user's windows. List sources and record from the same authorized interactive desktop. Verify the target pixels in the test before the walkthrough.
- On Linux, Cirro requires a working X11 session. For Wayland, use an authorized portal-compatible recorder, such as the desktop recorder or OBS. Keep the target visible at its original size for X11 window capture.
- If Cirro cannot reach the requested target, use an available recorder for that target, such as macOS Screenshot or QuickTime, Windows Snipping Tool, or a supported recorder for the remote desktop. Keep the original file. If no permitted recorder can reach the target, explain the specific access or capture limitation.
