# Attach evidence to a GitLab merge request

For a restricted audience, check the project's media authorization setting before uploading. With the check disabled, anyone with the direct media URL can view it, even in a private project. Keep the draft local if that would expose the recording beyond the requested audience. [GitLab upload access controls](https://docs.gitlab.com/security/user_file_uploads/#access-control-for-uploaded-files)

Use the target project's attachment control or an authenticated multipart upload on its GitLab instance. Send the reviewed file bytes in the `file` part of `POST /api/v4/projects/:id/uploads`. Use the numeric project ID or URL-encode the full project path. Save the returned `markdown`, `url` and `full_path`. [GitLab Markdown uploads API](https://docs.gitlab.com/api/project_markdown_uploads/)

Use the returned Markdown in the same project. If the response gives a plain link, use its `url` in the image syntax below to embed a player. For a comparison, place each player in its own cell on the same row. [GitLab video syntax](https://docs.gitlab.com/user/markdown/#videos)

```markdown
![Changing the filter updates the total](/uploads/RETURNED_ID/demo.webm)
```

Update the requested MR description or comment with the returned paths. Check the rendered result and access on that instance. Keep the settings and relative upload paths scoped to their original project.
