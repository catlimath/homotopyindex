"""Route an editorial assignment or verify its commitments on a built site."""
import argparse
import hashlib
from pathlib import Path
import re
import subprocess
import sys

HERE = Path(__file__).resolve().parent
SITE = HERE.parent
A = HERE / "homotopy-computation" / "references"
B = HERE / "homotopy-construction" / "references"
ROLES = dict(lead="Lead", design="Design", proposal="Proposal review", draft="Draft", reader="Reader",
             writing="Writing review", math="Mathematics", release="Release")


def computation_brief(role, page, notes, *, local=False):
    """Research sees only the subject. Later stages get their own brief."""
    if role == "writing":
        # The fresh writer receives the completed draft separately from this assignment.
        print((A / "computation-writing.md").read_text(), end="")
        return
    common, *parts = (A / "computation.md").read_text().split("\n## ")
    jobs = dict(part.split("\n", 1) for part in parts)
    if local:
        jobs["draft"] = ("Correct the requested passage and check it in context. "
                         "Keep the scope local and verify any affected formulas and direct links.")
    title = next((s[2:].strip() for s in notes.splitlines() if s.startswith("# ")), "")
    # Full notes can contain original text, old headings and prior verdicts.
    # Keep them with the lead, except when making a specific local correction.
    if not local and role not in ("lead", "release"):
        if not title:
            raise ValueError("Give the subject alone as a # heading in the private notes.")
        print(title)
    else:
        print(page, notes, sep="\n")
    print(common.strip(), jobs[role].strip(), sep="\n\n")
    if role in ("design", "uses"):
        print("\n" + jobs["reading"].strip())
    if role in ("draft", "reader"):
        print((A / "computation-conventions.md").read_text())


    if role == "draft" and not local:
        print((A / "format.md").read_text())


def brief(role, local, *, construction):
    print((B / "review.md").read_text().replace("Consult precedents.md for analogous wording decisions.", ""))
    if not local:
        print((B / "structure.md").read_text().replace("Use models.md for comparable decisions.", ""))
    guide = (B / "writing.md").read_text()
    print(guide if role in ("draft", "writing", "math") else guide.split("## Notation")[0])
    def sections(path):
        return dict(part.split("\n", 1) for part in path.read_text().split("\n## ")[1:])

    tasks = sections(B / "workflow.md")
    if construction:
        # Keep approval and release procedures. Specialize the mathematical tasks.
        for heading, body in sections(B / "design.md").items():
            if heading in ("Lead", "Release"):
                body = tasks[heading] + "\n" + body
            tasks[heading] = body
    heading = ROLES[role]
    print("## " + heading + "\n" + tasks[heading])
    if role in ("lead", "design", "proposal") and not local:
        print("\n## Proposal questions\n", (B / "proposal.md").read_text(), sep="\n")
    if role == "lead" and not local:
        print("Before sharing a full proposal, use editorial/run.py outline FILE --pages N. Send the questions "
              "from editorial/run.py questions with the first-pass assignment. Recheck the exact reviewed version with --expect.")


def outline(path, count, expected):
    """Check the presence of the requested parts. Meaning requires independent reading."""
    raw = path.read_bytes()
    pages = re.split(r"(?m)^##[ \t]+", raw.decode("utf-8"))[1:]
    if count < 1 or len(pages) != count:
        raise ValueError(f"Expected {count} page titles (##). Found {len(pages)}.")
    seen = set()
    for page in pages:
        name, _, body = page.partition("\n")
        name = name.strip()
        if not name or name in seen:
            raise ValueError("Supply distinct page titles.")
        seen.add(name)
        intro, *items = re.split(r"(?m)^[ \t]*\d+[.)][ \t]+", body)
        if not items:
            raise ValueError(f"{name} needs a numbered outline.")
        if not re.search(r"[^\W\d_]", re.sub(r"\*\*.*?\*\*", "", intro)):
            raise ValueError(f"{name} needs a purpose paragraph before the outline.")
        for i, item in enumerate(items, 1):
            first = re.split(r"\r?\n[ \t]*\r?\n", item, maxsplit=1)[0]
            heading = re.match(r"\*\*([^\n]+?)\*\*(.*)", first, re.S)
            if not heading or not heading[1].strip() or not re.search(r"[^\W\d_]", heading[2]):
                raise ValueError(f"{name}, item {i} needs a bold heading and a purpose in the same paragraph.")
        print(name, len(items), "sections")
    code = hashlib.sha256(raw).hexdigest()[:16]
    if expected and expected != code:
        raise ValueError("Outline changed. Review the complete new proposal.")
    print("Outline code", code)


def verify(args, notes, flags):
    cmd = [sys.executable, str(HERE / "check.py"), "--site", str(args.site), args.page, *flags]
    if args.previous:
        cmd.extend(["--previous", str(args.previous)])
    if args.inventory:
        cmd.append("--inventory")
    result = subprocess.run(cmd, capture_output=True, text=True)
    print(result.stdout, end="")
    print(result.stderr, file=sys.stderr, end="")
    if result.returncode:
        return result.returncode
    if "source newer" in result.stderr:
        raise ValueError("Rebuild the site before review.")
    digest = re.search(r"Text ([a-f0-9]{16})\.", result.stdout.splitlines()[-1])[1]
    code = hashlib.sha256((digest + "\n" + notes).encode()).hexdigest()[:16]
    if args.expect and code != args.expect:
        print("Page text or instructions changed since review. Recheck the differences.")
        return 1
    print("Review code", code)
    return 0


def main():
    cli = argparse.ArgumentParser(description=__doc__)
    sub = cli.add_subparsers(dest="action", required=True)
    sub.add_parser("questions", help="Neutral questions for independent proposal review")
    o = sub.add_parser("outline", help="Check the structure and version of a complete proposal")
    o.add_argument("file", type=Path)
    o.add_argument("--pages", type=int, required=True)
    o.add_argument("--expect")
    b = sub.add_parser("brief")
    b.add_argument("role", choices=[*ROLES, "uses", "compare"])
    b.add_argument("--local", action="store_true")
    stage = b.add_mutually_exclusive_group()
    stage.add_argument("--first-pass", action="store_true", help="Construction reader, before seeing any background")
    stage.add_argument("--proposal", type=Path, help="First pass, output only the exact proposal")
    stage.add_argument("--compare", action="store_true", help="After recording the independent reading, supply context")
    c = sub.add_parser("check")
    c.add_argument("--site", type=Path, default=SITE)
    c.add_argument("--expect")
    c.add_argument("--previous", type=Path)
    c.add_argument("--inventory", action="store_true")
    for p in (b, c):
        p.add_argument("page")
        p.add_argument("--notes", type=Path)
    a = cli.parse_args()
    if a.action == "outline":
        return outline(a.file, a.pages, a.expect)
    if a.action == "questions":
        print((B / "proposal.md").read_text(), end="")
        return 0
    if a.action == "brief":
        if a.first_pass:
            if a.role != "reader" or a.local or a.notes:
                cli.error("Use brief reader PAGE_ID --first-pass alone, before sharing notes.")
            print((B / "design.md").read_text().split("## Reader\n", 1)[1].strip().split("\n\n", 1)[0])
            return 0
        if a.role != "proposal" and (a.proposal or a.compare):
            cli.error("--proposal and --compare are only for proposal review")
        if a.role == "proposal":
            if a.proposal:
                if a.notes or a.local:
                    cli.error("First pass takes only --proposal FILE. Withhold notes and context.")
                content = a.proposal.read_bytes() if a.proposal.is_file() else b""
                if not content.strip():
                    cli.error("Supply a nonempty proposal file")
                sys.stdout.write(content.decode("utf-8"))
                return 0
            if not a.compare:
                cli.error("Use --proposal FILE first, then --compare after recording the independent reading")
    if a.notes and a.notes.resolve().is_relative_to(SITE.resolve()):
        cli.error("Use private notes outside the checkout.")
    notes = a.notes.read_text() if a.notes else ""
    flags = []
    computation = False
    for line in notes.splitlines():
        if line.lstrip().startswith("@"):
            key, _, value = line.strip().partition(" ")
            if key == "@route":
                if computation or value.strip() != "computation":
                    cli.error("Use a single @route computation or omit it for the default workflow")
                computation = True
                continue
            if key == "@justify":
                finding, _, reason = value.strip().partition(" ")
                if not re.fullmatch("[a-f0-9]{12}", finding) or not reason.strip():
                    cli.error("Expected @justify ID REASON from a notation check")
                flags.extend(["--justify", finding, reason.strip()])
                continue
            if key in ("@first", "@result", "@heading"):
                record, _, phrase = value.strip().partition(" ")
                if not phrase.strip():
                    if key == "@heading":
                        cli.error("Expected @heading SECTION_ID TITLE")
                    cli.error(f"Expected {key} RECORD_ID WORDING")
                flags.extend(["--" + key[1:], record, phrase.strip()])
                continue
            if key not in ("@keep", "@opening") or not value.strip():
                cli.error("Expected @route, @keep, @heading, @opening, @result, or @first. See editorial/MANUAL.md.")
            flags.extend(["--" + key[1:], value.strip()])
    if a.action == "check":
        flags.append("--computation" if computation else "--construction")
        return verify(a, notes, flags)
    if a.local and a.role != "draft":
        cli.error("--local is for a specific correction using draft")
    if computation and a.role != "proposal":
        return computation_brief(a.role, a.page, notes, local=a.local)
    if a.role in ("uses", "compare"):
        cli.error(f"{a.role} requires @route computation in private notes")
    if a.role == "design":
        topic = next((t[2:].strip() for t in notes.splitlines() if t.startswith("# ")), "")
        if not topic:
            cli.error("Give the neutral topic as a # heading in the notes for independent design")
        print(topic)
    elif a.role not in ("writing", "math"):
        print(a.page, notes, sep="\n")
    brief(a.role, a.local, construction=not computation)
    if not computation and a.role in ("draft", "writing"):
        print((B / "construction-introductions.md").read_text())
    if not computation and a.role in ("draft", "writing", "lead"):
        print((B / "precedents.md").read_text())
    if not computation and not a.local and a.role in ("design", "lead", "draft", "writing"):
        print((B / "models.md").read_text())


if __name__ == "__main__":
    try:
        sys.exit(main())
    except (ValueError, OSError, KeyError) as error:
        sys.exit(str(error))
