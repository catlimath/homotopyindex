# Using an LLM to contribute to the Homotopy Index

There are two editorial skills available in this repository, corresponding to the two types of entries on the Homotopy Index.

- The [**computation skill**](homotopy-computation/SKILL.md) is designed for writing up individual computations and collections of closely related computations, such as the [homology of $BSU$](https://homotopyindex.org/#reference/homology-bsu) or the [coefficient ring $\mathrm{MU}_*$](https://homotopyindex.org/#reference/complex-bordism).
- The [**abstract construction skill**](homotopy-construction/SKILL.md) is designed for illustrating abstract constructions in homotopy theory, such as [$K(n)$-localization](https://homotopyindex.org/#reference/kn-localization), through concrete examples and calculations.

Both skills coordinate several agents to research, design, write, and review an entry. They include instructions concerning mathematical content, exposition, notation, and formatting, as well as automated checks for some common mistakes.

## The computation workflow

For a reader looking up a computation, a clear statement of the result may be all that’s needed. For a reader using it in a further calculation, much of the difficulty may lie in understanding how it fits together with related results. The agents therefore study how the computation is used in the literature before deciding how to present the result and which of its consequences to work out explicitly.

1. Agents A and B study the literature independently. Agent A chooses the results and presentations. Agent B looks for applications and sets aside a few problems to test the page.

2. Agent A drafts the entry using Agent B's findings without seeing the problems. A separate editor revises the prose and notation.

3. Agent B tries the problems using only the rendered page. For instance, can a reader [convert between two sets of generators for $E_*(BSU)$](https://homotopyindex.org/#reference/homology-bsu?at=bsu-polynomial-generators) in both directions? Meanwhile, Agent C checks the mathematics against the sources.

4. Agent A revises the draft. Agents B and C check the changes.

5. For a rewrite, Agent B now compares the draft with the original and flags any omissions. Agent A makes any further revisions without seeing the original.

## The abstract construction workflow

Much of the planning for a page on an abstract construction concerns how the examples should build on one another. Sometimes it makes sense to work through a few examples and draw a general rule of thumb from them. In other cases, it’s more helpful to begin with a simple description of the construction under suitable hypotheses and use the examples to illustrate when and how it applies. The agents therefore devote much of their time to developing and refining the outline.

1. Agent A studies the literature, chooses examples, and compares two ways of organizing them.

2. The lead agent prepares an outline. Reviewer 1 describes what they expect to learn from it before seeing the reasoning behind it.

3. The lead agent revises the outline, gets a second reading from Reviewer 1, and drafts the entry.

4. Reviewer 2 uses the page alone to explain what the construction does to a familiar input. The lead agent compares this account with what the examples were meant to illustrate.

5. Reviewer 3 checks the exposition and Reviewer 4 checks the mathematics. The lead agent revises the draft and returns substantive changes for review.

## Using the skills

With the [repository](https://github.com/catlimath/homotopyindex) open in a coding assistant that can run independent agents, you can ask for a complete draft or stop at an intermediate stage. Here are two example prompts.

> Use the computation skill in `editorial/homotopy-computation` to rewrite the page on the homology of BSU. Show me the original and the independently written draft side by side, along with the reader's recommendations, before incorporating anything from the original.

> Use the abstract construction skill in `editorial/homotopy-construction` to plan a page on $K(n)$-localization. Include examples of spectra that are already $K(n)$-local. Show me the outline after the proposal review and wait for my comments before drafting.

For a small correction, specify the passage and ask for a local edit. For help with the prose alone, you can give a fresh agent your draft and the [writing instructions](homotopy-computation/references/computation-writing.md). The [manual](MANUAL.md) gives the individual assignments and commands for running the checks.

## Reviewing a draft

When reviewing a draft, pay particular attention to which results the agents have emphasized and whether the terminology and notation are natural in the subject. The following issues came up repeatedly while writing the Index, even in drafts that had already been through several rounds of review.

### What deserves emphasis

- LLMs have a difficult time acquiring the sort of cultural familiarity with a subject that comes from working in it. For instance, which parts of a computation do people typically find confusing? Which results already have good standard expositions in the literature, and which are difficult to find written down anywhere? What do people actually use this computation for? As a result, LLMs often have poor judgment about which results to include, how much prominence to give them, and what deserves a detailed explanation.
- LLMs often invent a motivation when asked to write an introduction. If the first display already gives the answer, the page may not need an introduction.

### Terminology and notation

- LLMs frequently use technically correct terminology that almost no one working in the field would use in that context.
- LLMs often introduce unnecessary shorthand notation for simple objects, merely because you asked them to be concise (e.g. writing $K$ for $K(n)$ or $X_k$ for $BU\langle 2k\rangle$).

### Revising a draft

- LLMs are heavily biased towards existing content, including their own previous drafts. Having a fresh agent start over with just the topic and the skill often works better than making incremental changes to a bad draft.
- Overthinking your feedback can be counterproductive. “This sounds like AI slop, like the writing is weirdly spiky” can work much better than “Starting every sentence with a new subject makes the paragraph difficult to follow, and smoother transitions should be implemented.”

---

You can [submit the entry by email or open a pull request](../CONTRIBUTING.md).
