# Typography assets

`katex/` is an unmodified subset of the npm package **katex 0.16.38** (published 2026-03-08),
distributed on npm. To obtain the matching source archive:

    npm pack katex@0.16.38
    # integrity sha512-cjHooZUmIAUmDsHBN+1n8LaZdpmbj03LtYeYPyuYB7OuloiaeaV6N4LcfjcnHVzGWjVQmKrxxTrpDcmSzEZQwQ==
    # shasum 45f7b9253ac6b6a80fd168ee893fe0209b755338

Copied from the tarball: `LICENSE`, `dist/katex.mjs`, `dist/katex.min.css`, `dist/fonts/*.woff2`.
`SHA256SUMS` (run `sha256sum -c SHA256SUMS` inside `katex/`) records the copies.

The software license is MIT (Khan Academy and contributors); see `katex/LICENSE`.
The 20 WOFF2 fonts have separate copyright notices and Reserved Font Names under the
SIL Open Font License 1.1; see `katex/FONT-LICENSE`.

`build.mjs` renders at build time (`output: 'htmlAndMathml'`, strict mode = error) and embeds the
font families the output reaches as base64 data URIs. `tex.css` holds the site's small layout
adjustments. No network access at build or view time; no other font is used.
