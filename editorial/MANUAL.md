# One assignment per page

From the repository root, use the same private Markdown file throughout. Lead records scope, original proposal path, subsequent decisions, and unresolved questions. Keep review findings separately. Include only constraints that actually apply. For instance, a test file might contain

    @opening bp-module-localization
    @first bp-module-localization completing at $(p,v_1,\ldots,v_{n-1})$
    @keep we also have the following isomorphism on homotopy groups

Each directive takes one line. Opening checks for prose. First looks for literal text in the first blank-line-delimited paragraph of that record. Keep looks across the selected page. Use intro/ID for group introductions. These are catalog checks. Inspect visibility and usefulness separately.

    python3 editorial/run.py brief draft kn-localization --notes "FILE"
    python3 editorial/run.py check kn-localization --notes "FILE" --site "SITE" --inventory
    python3 editorial/run.py check kn-localization --notes "FILE" --site "SITE" --expect CODE

Use the review code from the first successful check. It covers the catalog text and notes, excluding the contents of linked files. Rebuild first. The wrapper checks build freshness and reads the skills bundled with this copy. Supply --previous OLD_SITE for carried-over passages. Keep any original proposal and all dated amendments for the comparison after independent reading. Keep any relevant history, including earlier decisions on moved material, in the notes. No review register is required or loaded. Construction briefs include the common guide and relevant workflow section. Technical notation is included for drafting, writing review, and mathematical verification. Consult it elsewhere as needed.

## Writing about constructions

For a construction, begin the notes with just the topic as a heading such as `# K(n)-localization`. Leave out the computation route. Follow the [construction skill](homotopy-construction/SKILL.md). Generate the same command with each role in turn. The proposal and reader each have a separate first pass.

```sh
python3 editorial/run.py brief lead kn-localization --notes ../kn.md
python3 editorial/run.py brief design kn-localization --notes ../kn.md
```

Use the proposal steps below before drafting. Then run these at the appropriate stages.

```sh
python3 editorial/run.py brief draft kn-localization --notes ../kn.md
python3 editorial/run.py brief reader kn-localization --first-pass
python3 editorial/run.py brief reader kn-localization --notes ../kn.md
python3 editorial/run.py brief writing kn-localization --notes ../kn.md
python3 editorial/run.py brief math kn-localization --notes ../kn.md
python3 editorial/run.py brief release kn-localization --notes ../kn.md
```

The design brief receives the topic. Writing and mathematics receive no lead notes in the generated assignment. Supply the approved constraints separately after their independent assessments. For a small correction use `brief draft PAGE_ID --local --notes FILE` on either route.

The [construction assignments](homotopy-construction/references/design.md) supplement the lead and release procedures. Use `python3 editorial/run.py brief reader PAGE_ID --first-pass` to give the Reader only the build and the first paragraph of the Reader assignment. Have them choose an input and find it in the contents before reading the answers. Record their independent account of the construction before sharing the brief. Assess direct lookup separately.

The draft and writing briefs include [guidance on headings, context, and introductions](homotopy-construction/references/construction-introductions.md). If a section title is settled, `@heading SECTION_ID TITLE` checks its exact wording in the built page. A match elsewhere cannot satisfy it. Use `@first` for context that belongs in the opening and `@result` for a presentation that must stay in the main result. These optional checks preserve decisions. The reader still judges whether the title is findable and the result understandable with explanations closed.

For this route, `run.py check` includes the page introduction in the review code. It flags direct questions and common ways of introducing a question throughout the article, including explanations. Judge each in context. Use `@opening page/intro` or `@first page/intro WORDING` for an explicit commitment. Group introductions still use `intro/ID`. For standalone checks add `--construction` to `check.py` with a built page or draft Markdown and YAML.

## Computations and batches

For a whole computation page, start the notes with a subject line and a route.

    # Short mathematical topic
    @route computation

The purpose of the entry decides the route. Keep the construction process for the behavior of a construction across inputs, even if some examples are long calculations. A local correction still uses draft --local.

Run `python3 editorial/run.py brief ROLE PAGE_ID --notes "FILE"` with each role below. The [computation assignments](homotopy-computation/references/computation.md) replace the old skills and construction stages for this route. Send just the relevant output and permissions to each participant. The [writing conventions](homotopy-computation/references/computation-conventions.md) enter at drafting and reading.

For unreviewed computation pages the default is a complete blind rewrite. The lead keeps the history and any human commitments private. Use a neutral topic heading, fresh private IDs and an empty draft directory. Send each participant only their generated brief and the material for that step. Keep the original entry, related site pages, earlier trials, bibliographies, search data and prior verdicts out of the assignments.

1. **lead** starts fresh A (**design**) and B (**uses**) independently with access to the mathematical literature. Save both accounts before sharing B’s findings with A. Keep the reserved questions and answers with B. For a study of mathematical judgment alone, stop after A decides contents, relative emphasis and order.
2. **draft** goes to the same A. Supply B’s findings and the source syntax below. A writes the full page from scratch and records consequential choices privately. Whole-page drafting receives only the subject from the notes.
3. A fresh writer gets the **writing** brief and a copy of A’s complete new draft. Keep the first draft separately. Maintain the new draft’s technical format, citations and working links.
4. Give the same B the rendered rewrite alone, then **reader**. In parallel give fresh C the page, sources and **math**. A resolves the findings and B and C recheck material changes. Run the preview checks and save the checked source, rendered build and review codes together as a possible final version. Keep this copy intact.
5. **compare** goes to the same B only after that save. Supply the saved page and the original site entry privately. Skip this step for new topics. B considers losses for actual readers and may recommend no additions. Keep the comparison record separate. If the requester wants the recommendations first, report them and stop here.
6. Otherwise send A only B’s recommended reader problems and mathematical reasons. Keep the original and its organization away from A even now. A decides which, if any, warrant changes. Make any changes on a copy and return them to B and C for recheck. **release** goes to the lead. Verify the selected version and give the requester one navigable private preview. Only the maintainer establishes human review or authorizes publication.

For example, after the independent review and save, the lead generates B’s assignment with

    python3 editorial/run.py brief compare PAGE_ID --notes "FILE"

For computation previews check the article and its own direct links. Leave existing destinations, search terms, aliases, queries and ranking for PR preparation. At that point reconcile the selected text with permanent IDs, existing links, attribution, human commitments and search metadata. Run the full catalog tests and verify actual search landings.

`run.py check` includes the introduction and flags imperative “Use” for review. For a standalone draft or build check, pass `--computation` to `check.py`.

### Titles, order and layout

Keep familiar symbols alongside names in titles. A reader scanning a list can distinguish $E(n)$ from $E_n$ immediately. Check against the existing title after the blind comparison. Account for any missing computations a reader could previously perform, including exceptional cases and products.

Put the answer promised by the title first. Give the sections descriptive headings, avoiding questions. When a full presentation would take several sections, show the structure of the answer first and say what it determines. For example, give the additive groups of $\mathrm{tmf}$ before explaining which modular forms lift.

Inspect the rendered page. Center tables as displays. Center independent lines such as degrees and auxiliary definitions separately. Reserve alignment for parallel statements or corresponding parts of a map. Carry the layout into the publication build.

### Introducing a computation

Introductions are optional. Read the title and first result without one. What would the reader lose? If the answer is already easy to find and understand, go directly to it. This often suits a coefficient ring or a homology or cohomology calculation. Keep a paragraph when it supplies a useful intuition, explains a comparison, or clarifies the actual scope of the page beyond what the headings tell us.

The [draft and reader conventions](homotopy-computation/references/computation-conventions.md) and the [fresh writer’s brief](homotopy-computation/references/computation-writing.md) illustrate both decisions. The $E(n)$ paragraph is an example of simple prose we can still omit when the first result gives the same information.

For example, the least multiple of $\Delta$ that lifts to $\mathrm{tmf}$ is memorable, but it introduces only one part of the calculation. The relation between modular forms and homotopy explains both the lift problem and the torsion sections.

> After inverting $6$, the homotopy groups of $\mathrm{tmf}$ are given by classical modular forms, with weight $k$ corresponding to degree $2k$. To compute the groups integrally, we also need to know which modular forms lift to homotopy and what torsion is invisible to modular forms.

When retaining an introduction, have the reader reconstruct its point from the introduction alone, compare it with the whole article, and check the transition to the first display. Repeat this check after changes of scope. Keep the $\mathrm{tmf}$ illustration with the lead, out of blind assignments.

For instance, under “Relative $K$-theory of $k[x]/(x^e)$”, saying that the relative groups measure the change in $K$-theory when we adjoin a nilpotent variable mostly explains the word “relative”. A reader who knows that definition may still wonder why truncating a polynomial ring is interesting.

> Adjoining a polynomial variable to a field leaves its algebraic $K$-theory unchanged. If we require the variable to be nilpotent, however, new classes can appear in arbitrarily high degrees.

The familiar calculation gives the reader a reason to care about the new one. Keep this illustration with the lead, out of blind assignments.

When the calculation starts directly under the page title, use that same title for the first contents link. A reader following the link should find the words they clicked. Keep a visible heading and its matching link when it distinguishes a case, such as the prime or coefficient group. Check the rendered contents and the landing together.

### Source syntax for A

`page.yml` holds title, description (listing only), introduction (visible on the page), area, and sectionOrder (an array of record IDs). The introduction is part of the computation review code. Use `@opening page/intro` only when explicitly required. Record a deliberate omission in the notes. Set `collection: true` for peer results and on every reference page with an introduction, even one with a single result. This displays the first record’s title as a section heading below the introduction. TeX in YAML takes single quotes. A record in `ID.md` has YAML front matter with kind and objects, then a single # title. Link to `#reference/PAGE?at=ID`.

Use ## Result for the statement, ## Details for ### blocks, and ## Sources for citations of the form `- [Author · Title (year)](https://…) — locator`. In Details use `### Heading {.paragraph}`, `### Explanation {.explanation}`, and `### Example. Subject`. Put displays on their own $$ lines. If marking displays use exactly one visible {.primary} per record and {.computation} for other highlighted results. No marks in examples or explanations. Map records use an aligned display, a table or mapDisplay set to value for displayed equalities. For tables supply a matching CSV. Keep table data consistent with its display.

If a precise expression belongs in a particular main result, a narrow check can protect it.

    @result bsu-cocycle \beta_i\otimes\beta_j

This tests a literal substring of that record's result field anywhere in the built catalog for the specified page. A heading, separate scope, proof or example cannot satisfy it. Use only for settled wording. It cannot decide which definition is needed or verify the math.

For a batch use PAGE_ID.md per page in one private directory. Work by subject or closely related pair. Decide cross-page conventions once. Record what changed and what was left alone. The lead keeps the record of sources, commitments and destinations separate from blind assignments.

    python3 editorial/batch.py --notes-dir "DIR" --site "BUILT_SITE" PAGE_ID OTHER_ID --outline > "DIR/first.log"
    python3 editorial/batch.py --notes-dir "DIR" --site "BUILT_SITE" PAGE_ID OTHER_ID --expect "DIR/first.log"

Run the first check on the final build, inspect prompts and review, then repeat against that log. The optional outline is a lead's aid showing first displays and detail headings. Inspect the remaining formulas and the article’s direct links too. A changed set, page text or notes needs another check. The per-page codes are the usual run.py codes. Keep pre-edit inventories separate from final logs.

## Proposal review before drafting

For the construction workflow or an explicitly requested outline, use the shared [questions](homotopy-construction/references/proposal.md) without a model answer. Lead checks the whole outline, with the actual number of proposed pages. An intact page or isolated link correction can be reported separately.

    python3 editorial/run.py outline "PRIVATE_PROPOSAL.md" --pages N

Give a fresh reviewer only the neutral questions and the exact proposed outline, including its links. Have them reconstruct it without opening those links. Withhold notes, history, and designs until they send their reading. For a joint proposal, run the first pass once and the comparison for each page.

    python3 editorial/run.py questions
    python3 editorial/run.py brief proposal PAGE_ID --proposal "PRIVATE_PROPOSAL.md"
    python3 editorial/run.py brief proposal PAGE_ID --compare --notes "PAGE_NOTES.md"

The lead sends the comparison command and the design and existing entries separately after the independent reading. The comparison supplies the skills, role, guide and any history you put in the notes. Review the full revised outline against the same questions. After approval by the independent reviewer, repeat with the code for the exact version they read.

    python3 editorial/run.py outline "PRIVATE_PROPOSAL.md" --pages N --expect CODE

The check verifies the paragraph, numbered headings, presence of accompanying text and file version. A mathematically unhelpful paragraph can pass. Record what the reviewer inferred and resolve issues before showing the proposal. Keep the later Reader independent. In a blind experiment, use fresh IDs without history, omit all example files and saved sources, and freeze each independent outline before supplying any comparison. Keep tests and answers apart.

## Standalone checks

Run from the repository root. The Python 3.10+ text checker uses the standard library and reads local files only. Nothing here modifies the site or runs in GitHub CI.

    python3 editorial/test_check.py
    python3 editorial/check.py --draft 'path/to/entry.md' 'path/to/page.yml'
    python3 editorial/check.py --site . --all
    python3 editorial/check.py --site "CURRENT_SITE" PAGE_ID --inventory --previous "OLD_SITE"
    python3 editorial/check.py --site "CURRENT_SITE" PAGE_ID --opening RECORD_ID --keep 'approved words' --expect FINGERPRINT

The last two lines are templates. Supply site roots containing the built index.html. Always rebuild first. Inventory includes group introductions, sections, detail blocks, inherited examples, source notes and search metadata. The previous build option lists unchanged text even after retitling, and missing old destinations. Look for moved results and redirects before diagnosing a deletion. A new page may have no previous build.

The fingerprint covers the inspected catalog text in the requested order. Reuse the same scope. It detects later wording changes, including to an untouched example. A match says nothing about changes to CSS, scripts or mathematical correctness. The modification-time warning is a reminder and cannot prove freshness. Markdown and YAML scans are early feedback. The built catalog is the primary check. Original citations and search aliases are excluded from the naming rule. Authored reference notes are in scope.

Apply --keep once per exact text requirement, on one page at a time. --opening takes a record ID or intro/ID for a group introduction. It checks for preceding prose, not its usefulness. Use the visible check for the reader's actual position. A hidden field cannot satisfy a visible commitment. Avoid treating spelling, punctuation or title changes as permissions to drop an idea.

## Interpreting the output

For both workflows, the notation check pauses on “Euler class”, possible extra names for familiar expressions, and map rows that may substitute names for presentations. Inspect every use in the flagged passage. For a complex line, prefer its first Chern class. In a map, show the rings and relations where the reader needs them.

Revise and rerun the check. If the notation is useful, put `@justify ID REASON` in the page notes using the ID printed by the check. For example, an oriented real bundle may have no complex structure. Give the mathematical reason in the notes and rerun before recording the review code. Each decision covers one rule in one unchanged passage. A standalone `check.py` invocation accepts `--justify ID "REASON"`. Hard errors such as an incorrect theory label still require a correction. Original bibliographic titles and search aliases are excluded.

Exit 1 means an error requiring resolution. Exit 2 means invalid input. With --strict, prompts also return 1, for regression tests. Normal prompts require a decision in context. Do not rewrite to appease a pattern. The danger of an unknown shorthand is inventing hypotheses. Check the source if an explicit replacement needs additional data.

- Hard checks cover specific rejected wording, prescribed spectrum labels, Eilenberg–MacLane spelling, specific aliases, unambiguous named spectrum products and sums, and required text or openings the lead explicitly selects.
- Review prompts flag implicit tuples or maps, unclear references, claims of novelty, suspicious prime notation, formal group laws, coefficient aliases and spectrum notation, lists, generator alignment and proof placement. A based-space smash, the paired telescope wedges, an intrinsic description of an ideal, an actual evaluation point and a map through several targets can all be right.
- Continue running the repository build and editorial, search, and navigation tests. For computation pages, defer the search tests and navigation from search results to PR preparation. This check supplements the repository tests.

## Check a visible landing

For this optional check, install Playwright in your Python environment with `python3 -m pip install playwright` and `python3 -m playwright install chromium`. Build the site and try the example below. The last option can be repeated. For a subsection add --heading with its exact catalog heading. For a new opening add --first with a short phrase in the first 240 characters of the record. TeX fragments use dollar delimiters. Optional --screenshot DIR writes to private notes only.

    python3 editorial/visible.py --site . kn-localization kn-ku-example --first 'Bott class' --contains 'Bott class'

The script serves the single document from memory in a fresh browser context with other requests aborted. It checks the record at 1280 and 390 pixels, hidden text, formula errors and page overflow. It cannot tell whether a sentence is well motivated. Examine the actual rendered page and examples before signing off. Use normal browser inspection for special layouts such as the sphere tables.

## Future tests

Give independent writers the mathematical facts and reader brief only. Give independent reviewers the draft and constraints, with neither the writer’s defense nor the expected verdict. Do not cap their private reasoning or findings to match the length of the user summary. Preserve a baseline and score against criteria frozen in advance, including good passages to leave alone. Test on a different subject before concluding a revision transfers. Use legacy-cases.md as practice only. legacy-key.md is for the evaluator alone. Installed copies do not update themselves.
