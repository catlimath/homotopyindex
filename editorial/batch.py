"""Run existing checks for a named batch. Read only. Give the output to the lead."""
import argparse
from pathlib import Path
import re
import subprocess
import sys

from check import read_catalog
from run import HERE, SITE


def outline(catalog, pages):
    refs = {r["id"]: r for r in catalog["references"]}
    records = {r["id"]: r for r in catalog["entries"] + catalog["proposals"]}
    for pid in pages:
        if pid not in refs:
            raise ValueError("Expected an article with sections for --outline: " + pid)
        ref = refs[pid]
        print("\n#", ref["title"], f"({pid})")
        for section in ref["sections"]:
            for rid in section["members"]:
                row = records[rid]
                print("\n##", section.get("title") or row["title"], f"({rid})")
                main = row.get("result", "")
                display = re.search(r"\$\$(.*?)\$\$", main, re.S)
                if display:
                    print(display[0])
                else:
                    print(main.partition("\n\n")[0] or "(See the built entry.)")
                for block in row.get("blocks", []):
                    label = "closed" if block.get("explanation") else "detail"
                    print("-", label, block.get("heading") or "(untitled)")
                if row.get("table") or row.get("degreeTable"):
                    print("- table")


def main():
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("pages", nargs="+")
    cli.add_argument("--site", type=Path, default=SITE)
    cli.add_argument("--notes-dir", type=Path, required=True)
    cli.add_argument("--outline", action="store_true", help="Include main displays and block headings for reconciliation")
    cli.add_argument("--expect", type=Path, help="Output of the first successful batch check")
    args = cli.parse_args()
    if len(set(args.pages)) != len(args.pages) or any(not re.fullmatch("[a-z0-9-]+", x) for x in args.pages):
        cli.error("Supply distinct page IDs")
    expected = {}
    if args.expect:
        log = args.expect.read_text()
        pairs = re.findall(r"^Batch code ([a-z0-9-]+) ([0-9a-f]{16})$", log, re.M)
        expected = dict(pairs)
        if len(pairs) != len(expected) or set(expected) != set(args.pages) or not log.rstrip().endswith("Batch checks passed."):
            cli.error("Use a successful first check for exactly this set of pages")
    failed = False
    for pid in args.pages:
        print("\nChecking", pid, flush=True)
        cmd = [sys.executable, str(HERE / "run.py"), "check", pid, "--site", str(args.site),
               "--notes", str(args.notes_dir / (pid + ".md"))]
        if expected:
            cmd += ["--expect", expected[pid]]
        result = subprocess.run(cmd, stdout=subprocess.PIPE, text=True)
        print(result.stdout, end="")
        code = re.search(r"^Review code ([0-9a-f]{16})$", result.stdout, re.M)
        if result.returncode or not code:
            failed = True
        else:
            print("Batch code", pid, code[1])
    if failed:
        return 1
    if args.outline:
        outline(read_catalog(args.site / "index.html"), args.pages)
    print("\nBatch checks passed.")
    return 0


if __name__ == "__main__":
    try:
        sys.exit(main())
    except (OSError, ValueError) as error:
        sys.exit(str(error))
