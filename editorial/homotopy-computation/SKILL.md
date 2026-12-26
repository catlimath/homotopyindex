---
name: homotopy-computation
description: Draft or review a reference calculation for the Homotopy Index, such as a coefficient ring, a homology group, an operation or an induced map. Use when the reader wants a particular answer.
---

# Writing up a computation

Use the [full role assignments](references/computation.md). If you are coordinating, read the common instructions and Lead section first. When asked for one role, carry out just that role. For an isolated correction read the [conventions](references/computation-conventions.md), check the passage and affected formulas and links in context, and leave the rest alone.

## Running a whole page

For a new entry or a blind rewrite, keep the old entry, existing bibliography, history and evaluation with the lead. Work in clean contexts with no inherited conversation or access to the old files. Give the researchers a neutral topic, access to the literature, and their own assignments. Do not send the entire skill to a blind participant. Use independent sessions or people when agents are unavailable. Identify any missing independent pass.

1. Start **A** with the common, reading and design sections of the assignments. Start **B** independently with common, reading and uses. Save both accounts before sharing either. Have B keep real questions and their answers separate from the account for A.
2. Return to A with B’s findings, the draft assignment, [conventions](references/computation-conventions.md) and [source syntax](references/format.md). Save A’s complete first version. For a request limited to design, stop before drafting.
3. Give a **fresh writer** only that draft and [the full writing brief](references/computation-writing.md). It includes the original exchange about spiky prose. Read the exchange before editing. Keep the earlier version for comparison.
4. Give B the rendered page alone, then the reader assignment and conventions. Try the reserved questions. Give **fresh C** the page, sources and math assignment. Send the findings to A for resolution and back to B and C for rechecking. Save the checked source, rendered page and review code together.
5. Only for a rewrite, give **the same B** the saved version, original and compare assignment. Which problems can a reader no longer solve? Send A only B’s recommended reader problems and mathematical reasons. Keep A blind even now. If recommendations alone were requested, report them first and stop.
6. Work on a copy of the saved version. Recheck substantive changes with B and C. Follow the release assignment, reconcile permanent IDs, existing links and attribution, and compare the selected build to the reviewed text. Record unresolved issues and respect the requested stopping point.

## Using the repository

The lead can generate each brief from the root of the Homotopy Index checkout. Keep one notes file outside it, starting with a neutral heading and the route on its own line.

```text
# Homology of BU
@route computation
```

```sh
python3 editorial/run.py brief lead homology-bu --notes ../bu.md
python3 editorial/run.py brief design homology-bu --notes ../bu.md
python3 editorial/run.py brief uses homology-bu --notes ../bu.md
```

Use the same command with `draft`, `writing`, `reader`, `math`, `compare` or `release` at the corresponding step. Pass each participant the output and only their materials. The lead handles builds and checks in the checkout. The repository’s `editorial/MANUAL.md` covers review codes, batches, introductions, layout and visible landings.

When using this folder alone, use the referenced assignments directly. Before handoff, open the result at the first display and at individual links with explanations closed. Check the title notation, conventions, independent centering of degrees and tables, and any calculation lost in revision. Report checks that require the checkout separately.
