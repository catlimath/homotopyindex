# Writing an entry

## Build and check

Use Node 24. The dependencies are included in the repository.

```sh
node build.mjs
node tools/check-authoring.mjs
node tools/check-search.mjs
```

Open `index.html` in a browser. No server or dependency installation is needed for the build. The two checks are optional.

## Layout

```
content/
  <page-id>/            one folder per reference page; folder name = page ID
    page.yml            title, introduction, browse area, ordering
    <record-id>.md      one result; file name = record ID
    <record-id>.csv     optional table for the result of the same name
  spheres/              homotopy groups of spheres: stable-stems.csv,
                        unstable-groups.csv, sources.json, page.yml
  _data/*.json          site-wide catalogs (see below)
examples/result-template.md
tools/                  readers and checks used by the build
build.mjs, template.html, *.js, *.css   presentation; not needed for content edits
index.html              generated; never edit by hand
```

Pages and results are discovered from the folders. Adding a page or result needs no
JavaScript change and no registry entry.

## Edit an existing result

1. Find the file: the record ID is in the page URL (`?at=<record-id>`), and the file is
   `content/<page-id>/<record-id>.md`, e.g. `content/complex-bordism/mu-coefficients.md`.
2. Edit the text. Formulas are TeX in `$…$` or `$$…$$`.
3. If you change the mathematics, update `## Sources` to the exact locator you checked.
4. `node build.mjs`, open `index.html`, check the result's page.

Good models: `content/morava-e-theory/morava-e-coefficients.md` (short),
`content/complex-bordism/mu-coefficients.md` (alternate presentations and asides),
`content/complex-bordism/mu-integral-hurewicz.md` (Hurewicz map).

## Add a result

1. Choose the page folder, e.g. `content/homology-bu/`.
2. Pick a new record ID: lowercase words and hyphens, unique across all of `content/`
   (e.g. `bu-integral-homology-ring`). It becomes a permanent link.
3. Copy `examples/result-template.md` to `content/homology-bu/<record-id>.md`. Replace the worked example, including its search terms and citation, with your calculation. Omit optional sections you don’t need.
4. Optionally list the ID under `sectionOrder` in that folder's `page.yml`. Unlisted
   results appear after the listed ones, in file-name order.
5. Build.

Minimal valid result:

```markdown
# $\pi_3(\mathbb S)\cong\mathbb Z/24$

## Result

$$\pi_3(\mathbb S)\cong\mathbb Z/24.$$

The stabilized quaternionic Hopf map $\nu$ generates this group.

## Sources

- [Ravenel · Complex Cobordism and Stable Homotopy Groups of Spheres](https://www.sas.rochester.edu/mth/sites/doug-ravenel/mybooks/ravenel3rd.pdf) — §1.1, table on p. 3
```

## Add a page

1. Create `content/<page-id>/` (lowercase words and hyphens; the ID is a permanent link).
2. Name the object in mathematical symbols and a few standard words, as in *Complex bordism $\mathrm{MU}_*$* or *Homology of $B\mathrm{Sp}$*. A page title is not a list of records: leave results, choices of generators, alternate presentations and individual maps to the section that gives them. Add a prime or range only to distinguish nearby pages. When renaming a page, keep its ID and add the old title verbatim to its search aliases.

   ```yaml
   title: 'Homology of $BSU$'
   description: 'One or two sentences stating the conventions that apply to every result on the page.'
   area: homology
   browseOrder: 35          # optional integer; position within the browse area
   aliases:                 # optional search names for the page
     - 'homology of BSU'
   sectionOrder:            # optional; record IDs in display order
     - 'bsu-homology'
   ```

   Pick an `area` ID from [the browse catalog](content/_data/browse.json).
3. Add at least one result `.md` to the folder. A page with no results fails the build.

Lead with the calculation a chromatic homotopy theorist would look up: for example, title the page *Homology of $BU$ and $BU(n)$*, give $E_*(BU)$ directly, and say once how the product is defined. The page title heads this introduction; don't repeat it, or add a “Presentation” heading above the formula. Put any necessary prime, range or generator convention in the formula or the scope line rather than relying on a heading. An alternate presentation is a different description of the **same** ring or module, not a change of coefficients or a completion. Put such descriptions under **Alternate presentations**, giving the change of coordinates when known. Put induced maps last and name the arrow (for example, `$BSU\to BU$ on homology`). A map that defines the generators belongs with the initial formula. Don't add a heading just to fill a slot.

For a collection of peer computations, set `collection: true` in `page.yml`. For example, the spin and string bordism tables each get their own heading under the shared page title. Every record, including the first, has a heading and, when the page has a Contents list, a link by that name. A `sectionGroups` group may begin with the first record. Omit `collection` (or set it to `false`) when the first record is the page's main calculation and the page title serves as its heading. This option changes no record IDs or permalinks.

Twin homology and cohomology pages use the same section order: ring, structure maps, generator conventions, then induced maps. A reader comparing the two pages should be able to see which calculations have counterparts. When adding a map to one page, add its dual on the other if it is a slight application of the cited result.

If a parallel statement fails for an interesting mathematical reason, one line beside the calculation can say why. Otherwise leave out statements about what the page does not cover.

`sectionGroups` in `page.yml` optionally groups consecutive records listed in `sectionOrder`. On a non-collection page, the first record always stands on its own. For example:

```yaml
sectionGroups:
  'Induced maps': [bu-det, bsu-bu-homology-image]
```

Grouping changes neither the individual citations nor the permalinks. On a non-collection page, a group titled `Examples` is rendered as short run-in examples with one bibliography and one Contents entry. Each run-in example must consist of a self-contained Result (no separate Scope, Details or Table). On a collection, `Examples` is an ordinary group with a heading and bibliography for each record. An example that contributes a single observation can simply be a sentence in the general result. For consolidated records, map their old IDs to the surviving record in `_data/merged-results.json`. Use a Details block instead when two presentations belong to a single record. A different object, operation or base ring usually warrants a separate page, with a link rather than a repeated calculation.

## Result file reference

A result is optional YAML front matter between `---` lines, one `# Title` line, then `##`
sections. The `# Title` identifies the result in search, in the contents and at its permalink. On a collection page, every result repeats this as a section heading; on other pages only later results do. Use a static heading for a distinct mathematical topic, not for a definition or short comment that belongs with the calculation. Keep sections and their text flush left. On a non-collection page the page title is the heading for the initial calculation. Keep examples, standard variants, alternate presentations, and rules on generators visible. Only the bibliography and explicitly marked explanations fold.

Sections (each at most once, any order):

| Section | Required | Shown |
|---|---|---|
| `## Answer` | no | search snippet |
| `## Scope` | no | first line on the page: hypotheses and conventions |
| `## Result` | one of Result, Details, Table | main statement |
| `## Table` | | caption text, then last line `Data: [<record-id>.csv](<record-id>.csv)` |
| `## Details` | | only `### Heading` blocks; `### Example. …` sets a named theorem-style example; `{.aside}` gives a visible run-in note, `{.continuation}` an ordinary paragraph without a heading, `{.paragraph}` a bold inline heading with a permalink, and `{.explanation}` a folded explanation |
| `## Coverage` | | optional indexing note, not shown to the reader; put necessary hypotheses in Scope or Result |
| `## Sources` | yes | citations, below |

Put the answer where a reader opening the permalink will see it: a displayed formula or a table, with the hypotheses that affect its meaning. State the prime or range if restricted. Distinguish a ring from its additive groups or associated graded. Define each generator at the formula and give its degree, including the sign if homological and cohomological gradings differ. Don’t put a convention needed to use the answer in an Explanation, the search snippet, or a different entry.

A worked specialization goes under `### Example. …` (or in a short paragraph beginning `**Example.**`). For a short derivation worth including, use the Explanation block below. Omit routine representing-spectrum definitions.

For an optional proof or derivation, add `### Explanation {.explanation}` under `## Details`, after the statement it explains. For a named explanation, put the topic before the suffix: `### The line bundle calculation {.explanation}` displays as “Explanation (The line bundle calculation)”. The reader can open each explanation separately. Its text stays searchable and prints in full. Keep hypotheses, conventions, qualifications and citations outside it; `{.aside}` still gives an italic run-in label that is always visible.

Give the primary formula **its own display**. Keep a presentation together, but not necessarily on one line: put long lists of degrees below the ring, give each case its own row, and align successive equalities. Open the page at laptop width to check that the display fits.

For a ring, state the coefficient ring, generators, product and relations. Don’t follow a polynomial or exterior algebra with a list of its monomials. Give a basis when it is the answer (e.g. a quotient normal form) or needed for a pairing, image or map. `$E_*\{\beta_0,\beta_1,\ldots\}$` denotes a free module on that basis, with finite sums. Write products and completions explicitly.

Use `$E\otimes F$` for the tensor product of spectra over the sphere, `$\wedge$` for based spaces and `$\vee$` for coproducts. Use the standard notation of the literature for standard classes: for example $b_i$ for the classes of $E_*(BU)$ and $\beta_i$ for $E_*(\mathbb{CP}^\infty)$. Write classes moved to another degree by a periodicity element explicitly (for example $u^{-i}b_i\in\mathrm{KU}_0(BU)$) rather than reusing the original name. Don't reuse a standard letter for an unrelated object. Write `$MP$` for periodic complex bordism, and “group law” rather than “addition law.” Name the actual input to an operation: a coordinate, an orientation and a bundle’s Thom class are not interchangeable.

For the **value of an operation**, display `$$P(x)=…$$` and give its target. For an **induced map**, keep the name, source and target presentations, and rule on elements together, aligned on the arrows. For example, here is the ordinary integral pullback of the determinant (the $c_i$ are the Chern classes):

```tex
$$\begin{aligned}
\det\nolimits^*\colon H^*(\mathbb{CP}^\infty;\mathbb Z)&\longrightarrow H^*(BU;\mathbb Z)\\
\mathbb Z[x]&\longrightarrow\mathbb Z[c_1,c_2,\ldots]\\
x&\longmapsto c_1.
\end{aligned}$$
```

If a result also computes a pushforward, give it **its own display**, labelled Homology, and label the pullback Cohomology. See `content/homology-bu/bu-det.md` for both variances with a general complex orientation. Use `## Result` or ordinary `###` blocks under `## Details`; do not write `## Source` and `## Target` sections. Link the endpoint calculations in a short sentence where useful. For a map known only on an image, a range, or an associated graded, give exactly that information; don't invent a generator formula. A degree-indexed table can be clearer than a formula.

All text may contain TeX in `$…$` or `$$…$$` (`$` always starts math). `## Result` and the
`###` blocks under `## Details` also accept Markdown: paragraphs, `-` or `1.` lists,
`*emphasis*`, `**bold**`, `code`, and `[links](https://…)` or `[links](#reference/<page-id>?at=<record-id>)`.
Underscores are literal. Not supported: headings inside a section, code blocks, block
quotes, Markdown tables (use a CSV), raw HTML, images. Answer, Scope, Coverage, headings,
table cells and citations are plain text with TeX; Markdown there shows literally.
`node build.mjs` checks the entry format. Look for unrendered Markdown in the browser.

Front matter keys (all optional):

| Key | Example | Purpose |
|---|---|---|
| `title` | `'MU · Integral Hurewicz homomorphism'` | plain search name, if different from the H1 |
| `display` | | short typeset label, if different from the H1 |
| `crossReferenceTitle` | | optional label for links to this result in “See also”. Use inline math if helpful. Omit when the section title already makes sense on its own. |
| `kind` | `Homology` | search filter; must match a key in `_data/result-kinds.json` |
| `browse` | `maps` | an extra browse area this result is listed under |
| `objects` | `[mu, hz]` | object IDs from `content/_data/objects.json` |
| `aliases` | block list of `'…'` strings | search spellings for this result |
| `related` | `[bp-hazewinkel]` | record IDs to link as related results |
| `alsoIn` | `[operations]` | further browse areas to cross-list the result in |
| `family` | `{space: bcp, theory: general, variance: Homology, …}` | structured lookup by theory and space |
| `mapDisplay` | `value` | use a displayed value, image or congruence rather than an arrow diagram; leave unset for an ordinary structural map |
| `arrows` | `- {from: bsu, to: bu, role: named}` | maps (`named`) or mapping spaces (`space`); quote `'*'` |
| `degreeTable` | `{object: msu, first: 0, column: 1}` | degree lookup into the table |

For `family`, `arrows` and `degreeTable`, copy from a similar file, e.g.
`content/cohomology-bcp/bcp-general-cohomology.md`. Never put `id` or `page` in front
matter; they come from the file and folder names. `legacy: proposal`, `group` and
`keywords` appear only in migrated files; new results omit them.

### Citations

Every result needs at least one citation, one per line:

```markdown
- [Author · Title (1998)](https://stable-url) — exact locator
```

Give the publication year, or the date of the cited edition or lecture notes. For a preprint whose publication details are not established, use `(preprint, 2004)`; if no reliable date is available, use `(n.d.)`. For a source already in `content/_data/reference-dates.json`, you can leave its date out of the label: References and Copy citation reuse that date. The registry is keyed by the exact source link, including any fragment; its values are a year, `{"edition": 2026}`, `{"preprint": 2004}`, `{"circa": 2005}` for an explicitly approximate date, or `null`. A year explicitly given at the end of a citation label takes precedence. Do not use the access year as a publication year.

The locator (theorem, section, equation, page) is required. Use a stable URL: arXiv
abstract or versioned HTML, DOI, publisher or institutional repository. Check the cited version: do the hypotheses, grading, generator choices and variance agree with the entry? If the source gives inputs rather than the displayed formula, identify those inputs and give the short deduction. Before publishing new or changed mathematics, have a second reader check the statement against the cited passage.

## Tables

A result's table is the CSV next to it with the same base name (header row = column
headings; quote cells containing commas). Every CSV must belong to a `## Table` section.
Examples: `content/unoriented-oriented-bordism/mo-coefficients.csv`,
`content/periodic-topological-k-theory/ku-ko-coefficients.csv`.

Sphere groups live in `content/spheres/`: `stable-stems.csv` (`stem,group,note,source`)
and `unstable-groups.csv` (`degree,dimension,group,note,source`). `group` is TeX without
`$`; `source` is a key in `content/spheres/sources.json`. An optional `rowNotes` entry in
that folder’s `page.yml` attaches an explanatory `.md` result to a row (e.g.
`sphere-third-stem: {stem: 3}`). Edit the CSV for the group value; edit the Markdown
for the explanation. `node tools/check-tables.mjs` checks the tables.

## Site-wide catalogs (`content/_data/`)

- `objects.json`: objects that results refer to (`id`, `symbol`, `display`, `name`,
  `aliases`). Add an entry here before using a new ID in `objects`.
- `browse.json`: the browse areas. Browse lists calculations by subject and object, not in a prescribed reading order.
- `result-kinds.json`: allowed search categories, and their optional secondary Browse area.
- `reference-dates.json` associates citations with dates. See [the search guide](SEARCH.md) for indexing.
- `redirects.json`: retired page IDs and the record IDs they now point to.
- `merged-results.json`: old record IDs and their surviving sections.
- `old-record-pages.json`: previous page IDs for moved or merged records. Only page/record pairs that the site actually linked to belong here; this keeps the subject of a bookmarked correction draft.
- `legacy-order.json`: search tie-break order for migrated content; new content needs no entry.
- `section-landings.json`: `pageDefaults` selects a section for a surviving bare bookmark whose old subject was narrower (new links to that overview explicitly select the general lead); `titleSections` sends an exact former page title to its agreed section. Every such title must remain an alias of the section’s current page.
- `search-examples.json`: use a plain-text query or a pair like `{"query": "Steenrod squares on Chern classes", "compact": "Sq² on Chern classes"}` for narrow screens. Check that both searches lead to the intended result. Tap the Tab button or press Tab or Right Arrow in the empty field to try the example. Results appear immediately. Once the field contains text, Tab moves focus normally.
- `contact.json`: the public contact email shown on **Contribute** and used for private feedback drafts.
- `repository.json`: optional edit links and issue tracker, below.

## IDs and permalinks

Page and record IDs are public URLs. Do not rename or reuse them. When merging records, map each old ID to the closest surviving result in `merged-results.json`. If a whole page is retired, put its old page ID and replacement result IDs in `redirects.json` too. For a move or merger, also add the old record ID and its former page to `old-record-pages.json`. Test the old page, section and correction links in the built site.

## GitHub links

The repository URL and branch in `content/_data/repository.json` determine where issue drafts and source links open. Use `{}` for an email-only build.
