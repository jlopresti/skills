---
name: check-auto-capture
description: Check, change, or reset Capture's saved preferences for video and screenshot offers after pull request submission in GitHub Copilot.
---

# Manage Capture preferences

Run the bundled [preferences helper](scripts/preferences.py) by its absolute path with Python 3. Use `python3`, or `py -3` on Windows. The helper stores preferences in `capture` under `COPILOT_HOME` or `~/.copilot`.

- Run `get` each time the user asks for the current settings. It returns `video` and `screenshot` as JSON. Report any `null` value as unverified. If the command fails without JSON, both settings are unverified.
- For an explicit change, run `set video <mode>` or `set screenshot <mode>`. Use `unset` to reset either setting. Run `get` again and report what was saved. If the write fails, say so and report any values you can verify.

| Setting | Mode | Meaning |
| --- | --- | --- |
| Video | `unset` | No choice saved. Ask each time by default. |
| Video | `ask` | Ask each time. |
| Video | `always` | Prepare a demo for eligible pull requests. |
| Video | `never` | Skip automatic video offers. |
| Screenshots | `unset` | Offer screenshots for eligible pull requests. |
| Screenshots | `never` | Skip automatic screenshot offers. |
