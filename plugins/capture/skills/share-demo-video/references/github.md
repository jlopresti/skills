# Attach evidence to a GitHub pull request

Check the destination host, the intended readers' access and the repository's attachment limit. Use the existing authenticated CLI, editor or integration on that host. [GitHub attachment limits](https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/attaching-files)

## Attach with gh

Check `gh pr edit --help` or `gh pr comment --help` for `--attach`. The option requires push access. For a description, save the full updated body as a file. For a comment, save just the new text. Use a Markdown image with the actual local path for a standalone attachment. For a comparison, place a Markdown link to each local video in its table cell. Repeat `--attach` for each distinct file. [GitHub CLI attachment guide](https://docs.github.com/en/github-cli/github-cli/attaching-files-with-github-cli)

```sh
gh pr edit "$pr_url" --body-file "$body" --attach "$video"
```

For GitHub.com and an older CLI, upload through the endpoint used by `gh` itself. This example uses a POSIX shell and a reviewed WebM. For a screenshot, use the PNG's name and `image/png`. PowerShell can obtain the byte length with `(Get-Item -LiteralPath $video).Length`. [GitHub CLI attachment client](https://github.com/cli/cli/blob/v2.101.0/internal/attachments/client.go)

```sh
repo_id=$(gh api --hostname github.com "repos/$repo" --jq .id)
bytes=$(wc -c < "$video" | tr -d '[:space:]')
gh api --hostname github.com https://uploads.github.com/user-attachments/assets \
  --method POST --input "$video" -F "repository_id=$repo_id" \
  -f name=demo.webm -f content_type=video/webm \
  -H 'Content-Type: application/octet-stream' -H "Content-Length: $bytes" --jq .url
```

Use the returned URL to compose the requested description or comment, then submit it with `--body-file`. A standalone video URL goes on its own line. In a table, use each URL as the target of a labeled link. A failed authentication or authorization requires the appropriate repository access. On Enterprise, keep credentials and media on the enterprise host.

## Other upload routes

Use the attachment control in the PR editor or an installed GitHub integration if it supports uploads. If native attachments are unavailable on GitHub.com, check whether the repository permits a dedicated media branch. Creating it can trigger workflows and makes the files available to repository readers. Confirm that this fits the requested publication scope and audience.

Choose a representative PNG from each final recording. With an edited demo, use `frame screenplay.json --at-ms TIME -o preview.png` at its cover time. For an unedited video, export a still from the same recording with the available player or use a matching reviewed screenshot. Check the preview for private information. [Cirro setup](../../cirro-setup/SKILL.md)

Create binary blobs, a tree, and a commit based on the destination repository, then create a uniquely named branch at that commit. Keep the PR branch untouched. Embed the preview using `https://github.com/OWNER/REPO/blob/SHA/path/preview.png?raw=true` and a labeled download using `https://github.com/OWNER/REPO/raw/SHA/path/demo.webm`. Reuse that commit if updating the PR body fails. Tell the viewer that the video is a download. If the repository cannot host the files, return the local draft.

Read the rendered PR or comment. For a comparison, check that each player or linked preview appears in the intended cell. Check that the link retrieves the media for the intended audience.
