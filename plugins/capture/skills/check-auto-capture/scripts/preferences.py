import argparse
import json
import os
import sys
from pathlib import Path
from tempfile import NamedTemporaryFile


MODES = {
    "video": ("unset", "ask", "always", "never"),
    "screenshot": ("unset", "never"),
}


def read_preferences(directory):
    preferences = {}
    for kind, choices in MODES.items():
        try:
            mode = (directory / kind).read_text(encoding="utf-8").strip()
            if mode not in choices:
                raise ValueError("unexpected preference value")
        except FileNotFoundError:
            mode = "unset"
        except (OSError, ValueError) as error:
            print(f"Cannot read the {kind} preference: {error}", file=sys.stderr)
            mode = None
        preferences[kind] = mode

    print(json.dumps(preferences))
    return 1 if None in preferences.values() else 0


def write_preference(directory, kind, mode):
    directory.mkdir(mode=0o700, parents=True, exist_ok=True)
    temp_path = None
    try:
        with NamedTemporaryFile(
            mode="w", encoding="utf-8", dir=directory, delete=False
        ) as temp:
            temp_path = Path(temp.name)
            temp.write(f"{mode}\n")
        os.replace(temp_path, directory / kind)
    finally:
        if temp_path is not None:
            temp_path.unlink(missing_ok=True)


def main():
    parser = argparse.ArgumentParser(description="Manage Capture preferences for pull requests.")
    commands = parser.add_subparsers(dest="command", required=True)
    commands.add_parser("get", help="read the video and screenshot preferences")
    setter = commands.add_parser("set", help="change one preference")
    setter.add_argument("kind", choices=MODES)
    setter.add_argument("mode", help="video: unset, ask, always, never; screenshot: unset, never")
    args = parser.parse_args()

    copilot_home = os.environ.get("COPILOT_HOME")
    config_directory = Path(copilot_home).expanduser() if copilot_home else Path.home() / ".copilot"
    directory = config_directory / "capture"
    if args.command == "get":
        return read_preferences(directory)

    if args.mode not in MODES[args.kind]:
        setter.error(f"choose one of {', '.join(MODES[args.kind])} for {args.kind}")

    try:
        write_preference(directory, args.kind, args.mode)
    except OSError as error:
        print(f"Cannot save the {args.kind} preference: {error}", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
