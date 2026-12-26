---
name: homotopy-construction
description: Plan, draft or review a Homotopy Index entry that explains a construction through explicit calculations. Use when the reader wants to understand how the construction behaves on examples.
---

# Explaining a construction through examples

The lead reads the [workflow](references/workflow.md) and [construction assignments](references/design.md). Combine their Lead and Release sections. For Design, Proposal review and Reader use the construction assignments. Use the workflow for Draft, Writing review and Mathematics.

Start with the [review skill](references/review.md), [structure skill](references/structure.md) and the entry section of the [writing guide](references/writing.md). Use the whole guide for drafting, writing review and mathematics. Consult [editorial precedents](references/precedents.md) and [models](references/models.md) where relevant. For an isolated correction use the review skill and draft assignment locally. For a whole-page polish arrange an independent writing review of the rendered page.

## New entries and substantive rewrites

Keep the lead’s notes, proposals and decisions outside the repository. Use separate fresh sessions or people for Design, Proposal review, Reader, Writing review and Mathematics. If an independent pass is unavailable, say which. Give each participant only their own material, without inherited context. The lead reconciles findings, writes the draft and checks the release.

1. **Design.** Begin with the topic and the literature before seeing the old entry. Compare two ways of organizing the page on the same inputs. The lead then tests both against the existing treatment. Follow the [proposal instructions](references/proposal.md) when preparing the exact outline a maintainer will see.
2. **Proposal review.** Give a fresh reviewer only the neutral questions and the exact proposal. Have them reconstruct its purpose and contents before opening links. Record their reading. Only then supply background, earlier entries and design choices for the comparison. Recheck the complete revised proposal. Stop at an outline if requested.
3. **Draft.** Follow the chosen organization and the [guidance on examples, introductions and headings](references/construction-introductions.md). Build the page. Keep the author’s rationale and discarded alternatives away from independent reviewers.
4. **Reader.** Give a new reader only the built page and the first paragraph under Reader in the construction assignments. Record what they learn about the construction by looking up a familiar input. Then supply the full reader assignment and notes. Keep this reader independent of the proposal reviewer.
5. **Writing and mathematics.** Get separate reviews of the whole built page. Have the writer read the introduction guidance and precedents. Ask the mathematician to reproduce deductions and test boundary cases. Reconcile differences and return substantive changes for rechecking.
6. **Release.** Follow both release sections. Compare the reader’s account with the idea behind the design. Check the contents, direct links, search results, mathematical displays and earlier commitments on the final rendered page.

## Using the repository

From the checkout root, give the lead a file outside the checkout such as `../kn.md` starting with `# K(n)-localization`. Omit the computation route. These commands generate distinct assignments. Give the proposal reviewer time to respond before the comparison step.

```sh
python3 editorial/run.py brief design kn-localization --notes ../kn.md
python3 editorial/run.py questions
python3 editorial/run.py brief proposal kn-localization --proposal ../outline.md
```

After their independent reconstruction, use `brief proposal kn-localization --compare --notes ../kn.md`. For a new reader, use `brief reader kn-localization --first-pass` before `brief reader kn-localization --notes ../kn.md`. See `editorial/MANUAL.md` for checking and freezing the proposal and the build.

When using this folder alone, follow the corresponding sections of the linked files directly. Make clear which site checks could not be run.
