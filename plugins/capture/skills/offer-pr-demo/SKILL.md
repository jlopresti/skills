---
name: offer-pr-demo
description: After successfully opening a pull request or when the user says they just submitted one, check whether the visible change calls for a screenshot or video demo and use the user's saved Capture preferences.
---

# Offer a pull request demo

1. Use the PR link to skip a submission already handled in this chat. For each new submission, run `get` as described in [Capture preferences](../check-auto-capture/SKILL.md). Treat an unreadable mode as unset and keep any valid mode for the other format.
2. Read the PR diff or use the known changes. Continue when a reviewer can see a meaningful result on screen. Stop for nonvisual changes or if you cannot establish what the demo would show.
3. Use the format the user requested. Otherwise, choose video when the mode is `always` and the change can be recorded. Choose a screenshot for a static result, a matched pair when the comparison matters, or video when interaction, timing, or a sequence matters. Skip an automatic offer when the chosen format is set to `never`.
4. If the selected format is video and its mode is `always`, prepare it for review. An explicit one-time request also authorizes the requested capture. Otherwise, name the format and what a reviewer would see. Use the Copilot choice prompt if available, or ask in chat and wait for an answer.

| Format | Choices |
| --- | --- |
| Video | **Record once**, **Always capture**, **Not this time**, **Never offer video** |
| Screenshot or matched pair | **Capture once**, **Not this time**, **Never offer screenshots** |

Apply the answer to the current PR. **Always capture** saves `video always` and accepts this recording. **Never offer video** and **Never offer screenshots** save `never` for the chosen format and end the offer. Use the helper's `set` and `get` commands to persist and verify a change. If persistence fails, tell the user and honor the choice for this PR. Leave the PR without a capture if the user dismisses the offer or has yet to answer.

Use [Capture Screenshot](../capture-screenshot/SKILL.md) or [Capture Demo Video](../capture-demo-video/SKILL.md) for an accepted capture. Pass the PR link, exact head revision, what to show, and expected visible result. Include the base revision for a matched pair. Keep the result local for review. Share it on the PR only on separate, explicit instruction.
