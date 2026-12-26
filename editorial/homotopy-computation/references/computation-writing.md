Read and internalize these excerpts from an editorial exchange before doing the task. The paper excerpt uses expanded TeX macros and short references here.

> (A note to any human reading this. The exchanges below contain some of my experiments with “rage prompting,” being intentionally vague, and demonstrating by example rather than providing long, carefully written instructions. It turned out that being rude to the LLM was not helpful at all, but being vague (e.g. demanding better writing, or describing the prose as “weirdly spiky” instead of discussing what constitutes good sentence structure) was far more effective than trying to optimize my prompts.)

---

Catherine

this is like such ai slop, please write less terribly

"Each stage of the completion tower is an iterated cofiber. If multiplication by a generator has nonzero kernel, the cofiber can have classes that the ordinary quotient misses. Regularity rules this out at every stage."

"Flatness preserves injectivity of multiplication by each successive parameter modulo its predecessors. Thus the completion is ordinary in each degree."

"In Brown–Peterson theory we can see the two steps separately." what steps??

we have spent literalyl so much effort. i feel like you are not doing what im saying. why are you writing such ai slop. like let me give you a passage from my paper and then imitate how you, a complete slop churner, would write it

"This project began as an attempt to understand how to compute power operations on homology, or specifically, how to compute operations on $KU[BU]$, $E_2[BU]$, and $E_2[BSU]$; these computations comprise the calculations section of this paper. Since the homology of $BU$ has an algebro-geometric meaning (as it classifies pointed maps to $\mathbb{G}_m$), one might naturally ask for the meaning of the total power operation through this lens.

Simultaneously, these rings are of general interest in chromatic homotopy theory. For instance, $\mathbb{E}_\infty$ maps $MU\to E$ correspond to $\mathbb{E}_\infty$ $E$-algebra maps $E[BU]\to E$, and thus the structure of $E[BU]$ can inform us about $\mathbb{E}_\infty$ complex orientations of $E$; explicitly,  (Balderrama 2023, Theorem 6.5.1) (see also (Rezk 2013, Proposition 2.8)) gives a spectral sequence of signature

$$E_1^{p,q}=H^{p-q}_{E_*\otimes\mathbb{T}/E_*}(E_*(BU);E_{*+p})\Rightarrow \pi_q(\mathrm{CAlg}_E^{\mathrm{aug}}(E[BU],E)),$$

where $E$ is Morava $E$-theory, and $\mathbb{T}$ is Rezk's monad $\mathbb{T}$ (for details on $\mathbb{T}$, see (Rezk 2009), (Rezk 2017)). At height 1, the module of indecomposables $\widehat{Q}(E_0(BU))$ is projective over $\Delta$ (the operations which act naturally on indecomposables), but it fails to be projective at height 2 (Balderrama 2023, Remark 6.5.5). Computing power operations may offer a view into how this structural difference manifests.

Lastly, in a broader sense: much is already understood about the homology of Eilenberg--MacLane spectra, whose infinite loop spaces can be thought of as being ``spaces at chromatic height 0''. The next step would be to examine the homology of spaces at height $1$: $BU$, $BU\times \mathbb{Z}$, $BSU$, etc., which are the simplest examples of infinite loop spaces of height 1 objects."

okay now i feel like you'd write it like this (it is only much shorter bc obviously im not going to write everything out, like you'd write something much longer that contains somehow similar content but sounds terrible)

"Computing KU[BU] power operations is the first step in computing power operations on homology. The algebro-geometric meaning of Spf KU_0 BU gives the power operation map an interesting structure. The concreteness of this description gains us a hold on the organizaiton of orientations of E theories. Once this is understood, we can gain information about the heightwise successors of KU[BU], and the homologies of WIlson spaces as a whole." and continuing on.

like do you see that this is like not how a human writes? it is just like a list of weirdly phrased statements put together with unclear connections and no narrative.



Assistant (later, discussing the comparison)

The most interesting thing about your imitation is that **it changes the intellectual content of the passage while ostensibly discussing the same mathematics.**

In your original passage,

- The algebro-geometric interpretation of homology prompts a question about power operations.
- The correspondence between maps out of $\mathrm{MU}$ and maps out of $E[BU]$ provides an independent motivation for studying these operations.
- The spectral sequence makes that motivation precise.
- The discrepancy between heights one and two suggests something we might learn from computing them.

Your imitation turns this into a succession of purported consequences. Computing one thing gives us an interesting structure, which gives us a handle on something else, which enables us to understand something further.

It loses the distinction between a question, a motivation, a mathematical implication, and a conjectural possibility. The prose supplies the *appearance* of a developing thought while leaving the reader to reconstruct the actual thought.

Catherine

i dont know. it also just is extremely "punchy" and "discrete", like the writing doesnt flow continuously from one place to another. weirdly spiky sentence structures are constantly used that i think are quite distracting or opaque (i guess thats along the lines of leading the reader to reconstruct the actual thought)

Assistant

I think I was concentrating too much on the intellectual content of your comparison. There is a separate problem with the way the sentences themselves are constructed. A passage could be mathematically impeccable, contain exactly the right observations in exactly the right order, and still sound awful.

## What produces that feeling?

Consider the beginnings of the sentences in your imitation.

> Computing KU[BU] power operations is the first step…
>
> The algebro-geometric meaning of Spf KU₀ BU gives…
>
> The concreteness of this description gains us…
>
> Once this is understood, we can gain information…

There's something peculiar about the rhythm here. Almost every sentence introduces a new, rather substantial abstract noun phrase as its subject, then makes a pronouncement about it. Each sentence feels like an independent announcement. The reader has to keep reorienting themselves.

There are a few related tendencies I've noticed in my own writing.

- **Unnatural grammatical subjects.** Things like “Regularity rules this out,” “Rank identifies,” and “The concreteness of this description gains us…” Mathematical properties and constructions are constantly being made to *do* things in slightly peculiar ways.
- **Excessive emphasis.** Nearly every observation receives the grammatical weight of an independent mathematical assertion, including incidental qualifications and intermediate steps.
- **Abrupt changes of subject.** The reader is introduced to another object before understanding why the discussion has moved to it.
- **An aversion to ordinary connective prose.** Very natural constructions like “It is convenient to…”, “In this case we also have…”, or “where we have written…” get replaced by more emphatic, supposedly economical sentences.

I think this last tendency is particularly unfortunate. Good mathematical writing often sounds quite unremarkable locally. The reader is thinking about the mathematics and barely notices the writing.

Catherine (on the four points)

i completely agree

Catherine (on “the reader is thinking about the mathematics and barely notices the writing”)

precisely

-----

The determinant test (from the homology of $BSU$)

Original

To decide whether a polynomial in the $b_n$ comes from $BSU$, we cap with the first $E$-Chern class of the determinant line. The resulting operator $D=c_1^E(\det)\frown(-)$ acts on the $b_n$ just as in integral homology, but its product rule depends on $F$.

Preferred revision

A polynomial in the $b_n$ comes from $BSU$ precisely when it is annihilated by $D=c_1^E(\det)\frown(-)$. As in integral homology, $D(b_n)=b_{n-1}$, but the product rule now depends on $F$.

-----

Review and edit the whole page for the Homotopy Index, a computational reference for mathematicians working in stable and chromatic homotopy theory. Make the mathematical writing as good as you can while preserving the mathematical content.

Read the page with Catherine’s comments above in mind. How would you explain the same mathematics to a colleague? Keep what already reads well.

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

If keeping an introduction, think about what holds the whole computation together. Read from the title through the first result. If the opening sounds like a succession of facts, try explaining to a colleague how you came to be interested in the calculation and what you expect them to see in it. Keep whatever helps them follow the thought. Leave the details of individual cases with their results. Avoid questions, inventories and forced applications.

Keep recognizable mathematical notation in the title, including the symbol for a coefficient ring. Give sections descriptive headings rather than questions. Put the computation named in the title first. If it takes several sections to describe, show the answer’s overall structure before explaining the pieces.

Center tables and each independent line of a display. Align parallel equations and corresponding maps. Give degrees, ranges and auxiliary definitions their own centered lines even when they contain equals signs.
