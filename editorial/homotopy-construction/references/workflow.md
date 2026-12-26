# Editorial workflow

## Lead

Choose scope from the request, per page or closely related pair.

- Specific correction. Check the passage and its search landing directly.
- Any whole-page review or polish. Obtain a fresh independent Writing review of each complete built page every time, even when few edits result.
- New entry or substantive rewrite. Delegate Design, Proposal review, Reader, Writing review, and Mathematics to five separate fresh agents without inherited context. Lead handles reconciliation, Draft, and Release. If an independent stage is unavailable, disclose the gap.

Preserve approved proposals verbatim outside the checkout. Verify attachments with cmp. Identify summaries and recover originals before claiming fidelity. Keep later instructions dated separately. They change only what they address. After independent review, supply each reviewer with the proposal, corrections, and relevant decisions from the maintainer including moved material. Explain why reviewed work is being reopened. Distinguish partial feedback, suggestions, open questions, and approval. Only the maintainer establishes review status.

After Design compare both alternatives and the existing entry on the same tasks. Begin each proposed page with a few sentences for a mathematician new to the topic. What does the object or construction do, where does it enter the subject, and what calculation makes the page worth choosing? For a pair, explain why the pages belong together. This background is for the proposal. Decide separately what the published entry needs.

Give the proposed headings with one sentence each on what readers will be able to compute or understand. Identify the main changes, moves, and omissions. Keep derivations, numerical checks, and detailed formulas in the design notes unless a choice hinges on them.

Obtain Proposal review before presenting the outline or drafting. Resolve objections, return material changes for recheck, and record unresolved choices. Respect existing approvals and stop at a requested proposal.

Keep unapproved alternatives and writer rationale from the later reviewers of the built page. Ask each to compare the actual hierarchy, openings, displays, tables, examples, and emphasis with the approved brief after their own assessment.

## Design

Work from the topic before seeing the old page. Identify a calculation worth collecting across sources and a nearby case where a shortcut fails. Compare two viable organizations within the approved scope on both inputs. Give headings and the purpose of each opening and example. Identify what to omit. Design each page even within a group.

## Proposal review

1. Read only the proposed text the maintainer would see. Could a mathematician new to the topic explain why each page matters and name one use for its answer? Before opening any background, record that use, the purpose and order of the sections, and what would change. Flag any section where a topic list or calculation takes the place of its purpose. Mark any missing context you supplied from your own knowledge.
2. Then consult the design rationale, current entries, relevant sources, and instructions. Independently choose a useful lookup. Challenge the selection and order, compare with what already works, and identify misplaced examples, hidden losses, or unsupported claims. Could the maintainer judge each consequential choice from the proposal alone?

Report specific changes or recommend leaving the material alone. Distinguish flaws in the design from gaps in how it is explained. Recheck revisions against the recorded concerns. The later Reader sees neither this assessment nor the design rationale.

## Draft

Write from the chosen organization. Check inherited examples as carefully as new results. Keep independent search destinations. Use names for lookup phrases and index for concepts. Read See also independently and set crossReferenceTitle on ambiguous destinations. Build before review.

## Reader

First infer the organization from the built page alone. Read in order and enter directly from search with explanations closed. Try both inputs. Report what you could compute, where you had to backtrack, and any misleading dependency. Then compare with the approved brief.

## Writing review

Read the entire built page independently, including inherited text, links, introductions, and examples. For each substantive difficulty identify what the reader must reconstruct, quote the passage, and propose a precise alternative. Explain consequential keeps. Check the surrounding paragraph and direct landing after revision.

## Mathematics

Check each claim against a theorem, formula, or page in the source. Verify hypotheses, variance, grading, normalizations, signs, and generator choices. Reproduce deductions and test a boundary case independently. Flag uncertainty explicitly.

## Release

Record pages, revision, proposal, amendments, alternatives, findings, resolutions, and open issues. Compare the final build section by section with the brief. Return substantive revisions to the affected reviewers.

With Node 24 run the following, supplying all affected directories.

    node build.mjs
    node tools/check-editorial.mjs content/<page-id>
    node --test tools/*.test.mjs
    node tools/check-search.mjs

Inspect flags in context. Check excerpts and destinations for prose, TeX, alternate conventions, and neighboring queries. Check Browse headings, common lookups, adjacent cohomology and homology, the Object filter, and search ties.

Verify the deployment against the commit. Compare the cumulative branch with its base. Link every affected page by topic and navigation view in the PR, including minor changes, removals, and redirects. Link the latest changes directly in updates. Summarize significant choices and outstanding questions.
