"""Print the path to a working Cirro executable for a Capture workflow."""

import argparse
import hashlib
import http.client
import io
import os
from pathlib import Path
import platform
import re
import shutil
import subprocess
import tempfile
from typing import BinaryIO
import urllib.error
import urllib.request
import zipfile


PUBLISHER = "https://persistent.oaistatic.com/cirro"
RELEASE = "0.4.0-74b9bbed61ea"
MANIFEST_SHA256 = "80ce358d46d0e825fb7c91183b00cb21eba80a108a24425d33eff29ea8ec1f36"
OPERATING_SYSTEMS = {"Darwin": "macos", "Linux": "linux", "Windows": "windows"}
ARCHITECTURES = {"aarch64": "arm64", "arm64": "arm64", "amd64": "x64", "x86_64": "x64"}


class RejectRedirects(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        raise urllib.error.HTTPError(req.full_url, code, "unexpected Cirro download redirect", headers, fp)


def download(name: str, expected_hash: str, output: BinaryIO) -> None:
    url = f"{PUBLISHER}/{RELEASE}/{name}"
    opener = urllib.request.build_opener(RejectRedirects())
    request = urllib.request.Request(url, headers={"User-Agent": "Copilot-Capture-Cirro/1.0"})
    digest = hashlib.sha256()
    try:
        with opener.open(request, timeout=30) as response:
            for chunk in iter(lambda: response.read(64 * 1024), b""):
                digest.update(chunk)
                output.write(chunk)
    except (OSError, http.client.HTTPException) as error:
        raise ValueError(f"Could not download {name}: {error}") from error
    if digest.hexdigest() != expected_hash:
        raise ValueError(f"SHA-256 mismatch for {name}.")
    output.seek(0)


def archive_hash(name: str) -> str:
    manifest = io.BytesIO()
    download("SHA256SUMS", MANIFEST_SHA256, manifest)
    entry = re.compile(r"([0-9a-f]{64})[ \t]+\*?" + re.escape(name))
    matches = []
    for line in manifest.read().decode("ascii").splitlines():
        match = entry.fullmatch(line)
        if match:
            matches.append(match[1])
    if len(matches) != 1:
        raise ValueError(f"Expected a single checksum for {name} in the Cirro manifest.")
    return matches[0]


def check_version(executable: Path) -> None:
    result = subprocess.run(
        [str(executable), "--version"],
        capture_output=True,
        encoding="utf-8",
        errors="replace",
        timeout=15,
    )
    version = result.stdout.strip()
    if result.returncode:
        message = result.stderr.strip() or version
        raise ValueError(f"{executable} --version exited with status {result.returncode}. {message}".rstrip())
    expected_version, commit = RELEASE.rsplit("-", 1)
    if not re.fullmatch(rf"cirro {re.escape(expected_version)} \({commit}[0-9a-f]*\)", version):
        raise ValueError(f"Expected Cirro release {RELEASE}, got {version!r}.")


def install() -> Path:
    system = platform.system()
    machine = platform.machine()
    if system == "Windows":
        machine = os.getenv("PROCESSOR_ARCHITEW6432") or os.getenv("PROCESSOR_ARCHITECTURE") or machine
    system_id = OPERATING_SYSTEMS.get(system)
    architecture = ARCHITECTURES.get(machine.lower())
    if not system_id or not architecture:
        raise ValueError(f"Unsupported Cirro platform: {system} {machine}.")
    target = f"cirro-{system_id}-{architecture}"

    temp = Path(tempfile.gettempdir()).resolve()
    if any((directory / ".git").exists() for directory in (temp, *temp.parents)):
        raise ValueError(f"Set TMPDIR (macOS/Linux) or TEMP (Windows) outside the Git worktree: {temp}.")
    installation = Path(tempfile.mkdtemp(prefix="capture-cirro-", dir=temp))
    executable = installation / target / ("cirro.exe" if system == "Windows" else "cirro")
    try:
        name = f"{target}.zip"
        checksum = archive_hash(name)
        with tempfile.TemporaryFile(dir=installation) as archive:
            download(name, checksum, archive)
            with zipfile.ZipFile(archive) as package:
                package.extractall(installation)
        if system != "Windows":
            executable.chmod(0o700)
        check_version(executable)
    except BaseException:
        shutil.rmtree(installation, ignore_errors=True)
        raise
    return executable


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--executable", type=Path, help="Use an existing trusted Cirro executable offline.")
    args = parser.parse_args()
    try:
        if args.executable is None:
            executable = install()
        else:
            executable = args.executable.expanduser().absolute()
            check_version(executable)
    except (OSError, ValueError, subprocess.SubprocessError, zipfile.BadZipFile) as error:
        parser.exit(1, f"Cirro setup failed: {error}\n")
    print(executable)


if __name__ == "__main__":
    main()
