# Maintaining search in The Homotopy Index

Edit the Markdown and YAML, not `index.html`. From this directory, with **Node 24**:

```sh
node build.mjs
node tools/check-search.mjs
```

Open `index.html` directly. No server, npm install, network, or account is needed.

## Add or fix an entry

A page lives in `content/<page-id>/`. Give `page.yml` a `title`, `description` and Browse `area`; add at least one `<record-id>.md`. A record has one `#` heading, a `## Result`, `## Details` or `## Table`, and `## Sources` with precise citations. See [the authoring guide](AUTHORING.md) for the mathematical format. Keep IDs permanent. The page title, record title and record heading already count as names. Optional `names` and `index` lists use the same syntax in a page manifest or a record’s YAML front matter:

```yaml
names:
  - Adams operations on complex projective space
  - name: Adams operations on the complex projective plane
    heading: 'Example. $\mathbb{CP}^2$'
index:
  - {term: 'Adams operations', principal: true}
  - tautological line bundle
```

Use `names` for what a reader would call this computation. For a subcalculation include the existing `###` heading, without a `{.modifier}`. The build rejects missing or ambiguous headings; a result link opens that heading. Use `index` for substantive concepts, as in a book index. Mark a concept `principal` when the calculation is **about** it, not merely when it uses it. These fields never appear on the reference or Browse pages.

**“X doesn't find Y”:** open Y, check its scope, and edit its own `names` or `index`. Don't write a JavaScript exception, index common words from its proof, or turn a narrower theorem into a result about all cases. Old `aliases`, including former titles, are not retrieval fields. Historical URLs still work. Most legacy aliases are **not reviewed** for promotion: the audit found 2,458 uncovered associations after excluding former titles and flagged owners. Do not import them as a batch. Promote only genuine short names for the same calculation (as with `Milnor primitives` or `pi_i O`); do not promote examples, strings of keywords, or broad object names for a restricted result. The BP truncation module uses `Milnor primitive` as a minor term; the Steenrod record is about the primitive itself. For batch import only, `node tools/merge-search.mjs --terms file.tsv` merges `page`, `record_id` (blank for a page), `term` and `principal` columns. `--replace-index` replaces *all* index terms: use it only with a complete authoritative TSV. Normal editing needs no import.

## Abbreviations

Use the whole-word dictionary in `notation.js` for shorthand with a consistent meaning across pages, such as `htpy` and `cohlgy`. The expansion runs after parsing mathematical notation, so `HFP` expands to “homotopy fixed points” while `HFp` remains the spectrum. Keep ambiguous words such as `hom` and `Sp` out of the dictionary. Add subject-specific phrases such as `GH duality` or `Morava stab group` to the relevant page’s `names`, or use `index` for a method used in a calculation. A name can include shorthand, so `Morava stab gp` also works.

## What search does

`notation.js` normalizes TeX, Unicode and keyboard input on both sides of the index. Spelled Greek letters become glyphs (`pi` = `π`, never `p` or `Picard`); `pi 3` and `π3` mean `π_3`. For other unmarked indices the analyzer reads the script conventions in the actual names: if both `H_3` and `H^3` are plausible it searches both as weaker readings, without making explicit subscripts and superscripts interchangeable. `K(2)` remains explicit; standalone `p 3` means `p=3`, not `π_3`. A heading for all degrees can be a fallback, never a numerical cell. Regular plurals and a few ordinary inflections use attested word stems. The final word can be a prefix. For a lone initial, Browse prominence breaks otherwise ambiguous ties rather than preferring a short untyped name. Earlier words of an exact name can disambiguate a lowercase fragment that also spells an object abbreviation. A lone ordinary word must start an entry; symbols count inside names too. Only an **absent** ordinary word longer than three characters is eligible for spelling correction. Object names can also identify records citing that object. Body text never contributes retrieval vocabulary.

`search-engine.js` ranks the candidate sections, then keeps only the best row per page. That row keeps its own heading, excerpt and link. The twelve-row limit applies to distinct pages, so later sections of one page do not crowd out other pages. For a phrase covering the whole query, `FIELD` gives disjoint tiers: names (3), principal terms (2), then minor terms (1). Within each tier literal names precede normalized variants, followed by less exact word/prefix or corrected spellings. An explicit homology or cohomology direction (including `H_*`, `E^*`, `K(n)_*`, or a corrected word) puts an explicitly opposite calculation after compatible ones. Scope comes from the destination’s heading, mathematical kind, title and names; mixed or unspecified scope is not a contradiction. When at least two identifying words agree, one very common short word may differ (`COMMON_SHARE` = .12 of destinations). A lone incidental word is not a name for a longer query: partial matches follow the full-query tiers, using MiniSearch BM25, coverage of both the phrase and query, and order. A record or page’s other fields can support a partial match. Browse prominence and incoming links from distinct other pages (capped at five) add at most .012 to break ties. `LIMIT = 12` is the only list cutoff; a search result is not a mathematical answer.

`table-signatures.js` optionally resolves **literal, present** cells: sphere rows, tagged coefficient tables and numeric row/column headings. It substitutes listed row values into simple indices and uses an explicitly printed modulo-degree axis for nonnegative residues, not general algebra. Unlisted sphere coordinates can link to the existing sphere widget without quoting a nonexistent row. A `names` entry `{name: '…', column: '…'}` can name an equivalent column formula; `column` must exactly equal the CSV heading. Delete the module and rebuild to disable it. A missing degree may still find the record; it never produces a made-up cell.

`search-view.js` renders one list. Each row links to its destination and quotes the corresponding section or local heading, formula (or a labeled table sample) and a summary. Bolding uses the query and matched phrase in visible prose, or the destination’s title when an alternate name doesn’t occur there. Matched inline math uses the pre-rendered KaTeX `\\boldsymbol` face, where available; the main displayed formula stays unchanged. Copied headings keep the original TeX. Click a result to visit it. Enter in the search field does nothing. When the field is empty, Tab or Right Arrow fills the example. A complete mathematical heading copied in the browser pastes as TeX.

The check exercises the **built** index: names, character prefixes, symbol distinctions, every excerpt, examples and the fixed 103-query smoke file. `--quick` skips the full typing census; `--misses` prints smoke misses. The typing census reports both the target page and the target section/heading in the top three; landing on the same page at a different section does not count for the latter. Duplicate titles on a page and its lead necessarily share a visible destination; the report also counts strict URL matches. Negative smoke scores from older answer/abstain interfaces are not directly comparable with a list of partially matching references.

## Third-party components

MiniSearch 7.2.0 (MIT; `tools/vendor/minisearch/PROVENANCE`), KaTeX 0.16.38 (MIT; `typography/katex/LICENSE`), KaTeX fonts (SIL OFL 1.1; `typography/katex/FONT-LICENSE`), and js-yaml 4.1.1 (MIT; `tools/vendor/js-yaml/PROVENANCE`). The build inlines the runtime library, rendered math, fonts and their notices.
