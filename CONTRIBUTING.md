# Contributing to the Homotopy Index

If you'd like to contribute a calculation, you can simply [email me](mailto:catli@uchicago.edu) your write-up. If it's a result of your own, let me know how best to give you credit. For suggestions or corrections, you can also [open a GitHub issue](https://github.com/catlimath/homotopyindex/issues/new).

## Adding a calculation to an existing page

Suppose you'd like to add a calculation to the page on [Adams operations](https://homotopyindex.org/#reference/k-theory-adams-operations). You can do this entirely in your browser without installing anything.

1. Sign in to GitHub or [create an account](https://github.com/signup). Then open the [folder for Adams operations](content/k-theory-adams-operations/). To find the folder for any page, look at its address on the Index. For example, if the URL of the section you're looking at is

   `https://homotopyindex.org/#reference/k-theory-adams-operations?at=ku-adams-bundles`

   then the folder is [content/k-theory-adams-operations](content/k-theory-adams-operations/). The folder name is the part after `#reference/` and before the `?` (or the end of the URL if there's no `?`).
2. Above the list of files, click **Add file**, then **Create new file**. If GitHub offers to make a *fork*, accept. A fork is your own copy of the project on GitHub.
3. Give the file a name ending in `.md`, for instance `ku-adams-lens-spaces.md`. Use lowercase letters, numbers and hyphens. Choose a name that isn't already in use elsewhere on the Index.
4. Copy the following into the editor. Replace the title, calculation and reference with your own. Leave the `#` signs and the headings `## Result` and `## Sources` in place.

   ```markdown
   # Title of your calculation

   ## Result

   Your calculation goes here.

   ## Sources

   - [Author, title](https://example.org/paper) — Theorem 1.2
   ```

5. You can type TeX directly between `$...$` for inline math and `$$...$$` for displays. To see a [filled-in example](examples/result-template.md), open it in a new tab and click **Code** to see the Markdown.
6. Click **Preview** to check the text and formulas. GitHub's preview will look a little different from the finished page. When you're happy with it, follow the steps below to send it in.

## Sending in your changes

1. Click **Commit changes…** and enter a short description, such as “Add Adams operations on lens spaces”. If asked where to save the change, choose a new branch and keep the suggested name. Click **Propose changes** or **Commit changes** to save it.
2. GitHub should show you a comparison of your changes with the original. Click **Create pull request**. If you don't see the comparison, go back to the [Index repository](https://github.com/catlimath/homotopyindex) and look for **Compare & pull request**.
3. Check the title, add any comments you'd like me to see, and click **Create pull request** to submit. This sends me your proposed change for review. It won't appear on the website immediately.

If your screen looks different, GitHub has illustrated instructions for [creating a file](https://docs.github.com/en/repositories/working-with-files/managing-files/creating-new-files) and [opening a pull request from a fork](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/creating-a-pull-request-from-a-fork). You can also [email me](mailto:catli@uchicago.edu) what you've got.

## Editing an existing calculation

On the Index, click **Edit this section** below the calculation. This takes you straight to the relevant file on GitHub. Make your edit in the browser, then follow [Sending in your changes](#sending-in-your-changes).

For a whole new page, or to preview the website on your computer, see the [format and build instructions](AUTHORING.md).

## Using an LLM

If you'd like to try the skills I used to make the website, there's one for [computations](editorial/homotopy-computation/SKILL.md) and another for [abstract constructions](editorial/homotopy-construction/SKILL.md). I've put together a [short guide to using them](editorial/README.md), including some things to watch out for.
