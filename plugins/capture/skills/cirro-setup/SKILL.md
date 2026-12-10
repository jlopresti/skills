---
name: cirro-setup
description: Set up and verify Cirro before a Capture workflow records, renders, or edits media. Use on the machine that will run Cirro, including offline with a trusted local executable.
---

# Set up Cirro

Run [scripts/setup.py](scripts/setup.py) with Python 3.10 or later on the machine that will run Cirro. Use the script's absolute path. It prints the absolute path of a Cirro executable after checking its version.

Use `python3` on macOS or Linux.

```sh
python3 "/path/to/cirro-setup/scripts/setup.py"
```

Use `py -3` in Windows PowerShell, or `python` if that is how Python 3 is installed.

```powershell
py -3 "C:\path\to\cirro-setup\scripts\setup.py"
```

The script selects the arm64 or x64 release for macOS, Linux, or Windows. It verifies the publisher's manifest and the archive against the pinned checksums before extracting the entire package, including libraries and notices, into a private temporary directory outside Git worktrees.

For offline use, append `--executable "/absolute/path/to/cirro"` or pass the absolute path to `cirro.exe` on Windows. Choose a trusted installation of the pinned Cirro release, including a matching runtime from an existing Capture installation. The script checks its version and build locally. Keep the executable alongside the libraries and notices in its distribution.

Replace `cirro` in Capture workflow commands with the quoted path that the script prints. In PowerShell, invoke the quoted path with `&`. Reuse the same path for the workflow, and keep the downloaded directory until recording and rendering finish. If setup exits with an error, report the error before running Capture commands.
