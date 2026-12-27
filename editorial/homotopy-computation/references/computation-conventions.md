# Writing computations for the Index

Put the familiar mathematical notation in the page title alongside the name. Readers may recognize the symbol first. For a coefficient ring, include the ring itself, as in “Special unitary bordism $\mathrm{MSU}_*$”. Preserve the distinction between $E(n)$ and $E_n$ at a glance.

First read the page without a separate introduction, from the title through the first result, with explanations closed. What would a reader lose if the introduction were deleted? Often nothing. In that case start with the calculation. This is a complete opening.

For example, a reader looking up the cohomology of $\mathbb{CP}^\infty$ can go straight from the hypotheses on the theory and its orientation to the power series ring. A sentence announcing the calculation would delay the answer. The same is often true of a coefficient ring. Leave the hypotheses and notation needed to read a result with that result.

Include an introduction when it does useful work that the title, headings and first result leave undone. It may explain why two calculations belong together, distinguish the scope of several cases, or give an intuition that makes the answer easier to understand. A long contents list does not by itself call for a paragraph. Decide for this page, regardless of its category or how many other pages have introductions.

If the page benefits from an introduction, the examples below illustrate how it can sound.

Imagine a colleague has turned to this page and you have a moment to introduce the subject before you start calculating. Give yourself room to do that. A sentence can earn its place simply by helping the reader get oriented.

Catherine singled out this opening from the Index page on $K(n)$-localization.

> On this page we discuss a collection of results, calculations, and examples concerning $K(n)$-localization. Intuitively, the $K(n)$-localization of a spectrum $X$ is meant to capture its “height $n$ data.” We will see that in sufficiently nice cases, $K(n)$-localization on homotopy groups amounts to inverting $v_n$ in $\pi_*X$ and completing at $(p,v_1,\ldots,v_{n-1})$.

Judge each page on its own. It is fine for many entries to start the same way. A natural opening often tells the reader what is being computed, then explains how we go about it. An interesting feature of one answer can wait until we reach it.

When you use “On this page”, it usually works best at the beginning, where it gives the reader direction. In chromatic homotopy theory readers already understand that we are working at a prime. Specify the prime where the choice matters.

Notice how the author takes time to explain the idea. The author gives us an informal sense of what localization is meant to do, then lets us in on what that will mean in a calculation. We can already imagine inverting and completing. We can wait for the precise hypotheses.

Listen for that voice when you read your own opening aloud. The example illustrates a way of talking to the reader. Let the subject suggest how to begin and how much to say. Some computations need only a sentence.

This simpler example for $E(n)$ illustrates a natural way to write a short introduction. On the actual page the first result already gives the construction, so we would omit the paragraph.

> On this page we describe the homotopy groups of the Johnson–Wilson spectrum $E(n)$, which is obtained by inverting $v_n$ in the truncated Brown–Peterson spectrum $\mathrm{BP}\langle n\rangle$. We also discuss how to compute $E(n)$-homology from Brown–Peterson homology.

The subject here is the homotopy of $E(n)$. The construction explains the answer, and the last sentence lets us know what else we can look up. Calling the whole page a study of the relationship between two theories would give the secondary calculation too much weight. We can state the construction directly. “Recall that” assumes the reader already knows something they may have come here to learn.

Let the emphasis of the page guide the paragraph. There is no need to find a deeper motivation, announce a surprise or tie every result into a single argument. When the sentences feel disconnected, reconsider which ideas belong in the opening before moving them around.

If writing an introduction, read the whole page before settling on the opening. A familiar example, an application or a rough description of the answer can make the point of the calculation clear. A detail that explains just one case usually belongs with that case. Avoid questions, lists of results and applications supplied out of obligation.

Read from the title through the first display with explanations closed. Does the reader have a sense of what we are trying to understand and why we start here? Keep the words that make it easy to follow the thought, even if the mathematical assertions would survive without them.

Read the paragraph as a continuous explanation to a colleague. Where would the reader have to stop and reconstruct the thought? Keep what already reads well. The writer’s brief gives Catherine’s own account of what makes the prose feel “spiky.”

When the calculation starts directly under the page title, use that same title for the first contents link. A reader following the link should find the words they clicked. Keep a visible heading and its matching link when it distinguishes a case, such as the prime or coefficient group. Check the rendered contents and the landing together.

If keeping an introduction, put it in the `introduction` field of `page.yml`. Set `collection: true` so the first section has its own heading below the introduction. Use descriptive headings that name the mathematical result. Avoid questions as headings.

Give the computation promised by the page title first, with the hypotheses needed to read it. Let the first display of each section give its answer. If the full result takes several sections, show how the pieces fit together up front. For $\mathrm{tmf}_*$, give the additive decomposition before explaining the edge map and integral lifts. Label exactly what the display determines.

Center tables as mathematical displays within the text column. Center independent lines of a display separately, including degrees, index ranges, auxiliary definitions and descriptions of summands. In TeX use gathered for these lines. Use aligned within it for genuinely parallel equations or corresponding maps. An equals sign in an annotation gives no reason to align it with the main equation.

State conventions directly. Reserve “write” and “denote” for introducing notation. Avoid directing the reader to “use” a convention, generator, or formula.

Make the mathematics easy to recognize, understand and use. Use inline subsection headings to distinguish individual results within a section. Supply the hypotheses, conventions and definitions a mathematician familiar with the subject needs to interpret the answer on direct entry. Judge what can be assumed. Give intuition or motivation where it helps the reader see the point.

Keep the statement usable with explanations closed. Put proofs and derivations in a collapsed Explanation immediately after the result, before examples. Highlight only the main answers. Examples are unhighlighted and show what becomes of the input. Cite precise source locations, distinguishing deductions from published results or identified human-authored preprints.

Use mathematical notation in sentences when it clarifies the assertion, including explicit ideals, ranges and named arrows. Indicate the structure computed and any unresolved extensions. Use the Oxford comma.

## Notation

Name the theory in compounds by its symbol, e.g. $K(n)$-homology and $\mathrm{KU}$-cohomology. Write “Morava $K$-theory” for the theory itself. Specify primes as “at $p=2$”.

Use $E_*(X)$, $E^*(X)$, $E_*=\pi_*E$, and $E_0$. Show the periodicity power when changing degrees. Prefer $E_*\{\beta_0,\beta_1,\ldots\}$ for a basis. Keep established generators, $[\mathbb{CP}^n]$, $BU\times\mathbb Z$, and Eilenberg–MacLane. Avoid aliases for short expressions.

Follow the terminology customary for the particular calculation. If the product is clear from context, leave it implicit. In a Hopf ring calculation, distinguish $*$ from $\circ$ when both occur.

For a complex line bundle, use its first Chern class. If the calculation uses a degree-zero coordinate, name the coordinate and its pullback. In a map of presented rings, a row such as $R_r\to R_s$ still leaves the reader to reconstruct both rings. Show the presentations on that row. If the notation check flags an expression you would keep, explain what the reader gains from it in the page notes.

## Spectra

Use $\mathbb S$ for the sphere spectrum, $S^n$ for spaces, $QS^0$ for the infinite loop space, and $A$ for the Eilenberg–MacLane spectrum of $A$ where clear. Use $\otimes$ and $\oplus$ for spectra and modules, $\wedge$ and $\vee$ for based spaces. Unless reduced, $E_*(X)=\pi_*(E\otimes\Sigma^\infty_+X)$ for spaces. For spectra use $\pi_*(E\otimes X)$.

## Chromatic conventions

Name the localization explicitly. The paired definitions $L_n^f=L_{T(0)\vee\cdots\vee T(n)}$ and $L_n\simeq L_{K(0)\vee\cdots\vee K(n)}$ are the sole exception to the direct sum convention for spectra. At fixed height set $E=E_n$ for Morava $E$-theory and specify the model when relevant.

## Maps and orientations

Align the map on objects, the map on presentations with relevant relations and completions, and the generator images in one display, one row per $\mapsto$. Specify base spaces and distinguish products of spaces from external products of classes in $\otimes$ coordinates. Fix the orientation and sign. Write $x+_F y$, $x+_{\mathbb G}y$, or $x+_E y$, with $+_{\mathrm{MU}}$ for the standard orientation. For cyclic groups use $t$ for the coordinate and $z$ for the class.
