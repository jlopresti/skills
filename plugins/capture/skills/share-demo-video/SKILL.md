---
name: share-demo-video
description: Deliver reviewed screenshots or demo videos to a pull request, merge request or another requested destination, as a single result or a matched comparison. Also prepares a local draft.
---

# Share a demo

Identify the requested destination, repository and audience. A request to attach a demo to a draft PR includes the upload. A request for proposed PR text or a local preview ends with local files and copy-ready Markdown. For an automatic post-PR capture, wait for the user's direction to publish. Uploading a file can already expose it.

Review the final media, filenames, preview and any audio for private content. Use [Create Demo Video](../create-demo-video/SKILL.md) if the recording still needs editing. Share the reviewed PNG or WebM. Retain the original encoding and respect the host's limits and audience.

- **Single result.** Give the action and what the viewer should see, then embed the final media.
- **Before and after.** Identify the baseline and changed revisions. Match the task, viewport and data. Put a short observation and one player or preview in each column of the same table.
- **Different platforms or workflows.** Label the columns with their actual names. If the host cannot render two players in a row, use linked previews or labeled links in the cells.

Use the [GitHub attachment workflow](references/github.md) or the [GitLab upload workflow](references/gitlab.md) for the repository's host. For another destination, use its supported attachment mechanism and check that its audience can access the result. Reuse an existing upload when retrying an edit.

Preserve the current PR or MR description and template when adding the evidence. Use a comment if requested. Read the published result back, check each preview, link and player on the destination, and test playback when a browser is available. Report the published URL and any access or playback you could not verify. If sharing is blocked, return the reviewed local files and copy-ready text with attachment placeholders.
