# What was tested, by whom, and what was not

Read this before you rely on anything here. "Evidence" below means something that was observed, with who observed it and where. A document that reads well is not evidence that it works.

## Who tested

Every independent test before this release was done by a fresh AI model session given only the files of this repository (or the part named), with no coaching and no access to the author's private materials. Isolation was by instruction, not by technical enforcement. **No human outside the author has been observed using any level.** The author wrote the exercises and the cases the earlier evaluators used; a later run used a case the evaluator had not been shown.

## Claims

| Claim | Observed | Not shown |
| --- | --- | --- |
| **Level 1.** The backward-plan exercise can be followed without help and produces a decision with constraints, compared whole paths including "do nothing" and "reuse", a check and a stopping rule. | Several fresh AI evaluators did this on realistic cases. They kept stated constraints, compared the paths, and in the author's cases some rejected the proposed rebuild. | That it improves a real decision, saves time or money, or works for a person. The author-written cases had a good answer available. |
| **Level 2.** The adaptation guide produces project instructions and companions for a different project. | One bounded application by a fresh AI evaluator on an unfamiliar support-drafting workflow. Both the original and the adapted instructions were then actually run on three tickets (12 model runs, verbatim): the adapted version made the assistant report its sources, held decisions and a risk flag, and surface 7 of its 12 unsourced commitments to the reviewing person, against none of 15 before. | That a person can do it; fewer errors (the original did not make the named errors on these tickets); time saved; that the assistant obeys the new page fully (12 unsourced commitments remained); the guided interview step; the upstream-reconcile step. |
| **Level 2 character limit.** `tools/check-project-instructions.mjs` counts project-instruction characters exactly (limit 8,000). | Automated tests in the author's repository. | Nothing about how your environment counts. |
| **Level 3 install.** The installer shows a dry run, writes only additive files, verifies, repeats with no change, and can be rolled back before commit. | Run on Linux with Node.js 22, git 2.43 and GitHub CLI 2.89 in scratch repositories (see `SUPPORT.md`). A corrupt file is caught by `sha256sum -c` (the installer does not re-check its own digest, so that check is yours to make), a missing `git` stopped the install before any write, and a denied write was refused with nothing changed. | Other systems and versions. That a fresh coding-agent session finds and follows the installed instructions on its own. A person installing it. |
| **Level 3 workflow.** An Issue with a plan, your release of the plan, a pull request, your review and a pinned integration, with recorded authority. | The author's own use over several weeks; bounded runs recorded in the author's private repositories; automated tests. | That someone outside the author can do it unaided; that it is reliable across sessions and agents; any outside user. It is **experimental**. |
| **Independent review by a second AI.** The tooling can require a review of each change by a session that did not write it. | Works in the author's runs. | That the reviewer is truly independent when it is the same kind of model as the worker: it can share the worker's blind spots. |
| **Savings in time or money; benefit to anyone but the author.** | None observed. | Everything. Do not assume either. |

## Citations you cannot follow

Some installed `.ldl/` documents and code comments cite the author's private repository by issue and pull-request number, and a few installed documents name a private consumer project. They are the author's observations; you cannot check them, and nothing here depends on them. Treat them as unverified.

## Rights

Everything here is offered under the MIT licence (`LICENSE`). No third-party code, text or assets are included (`NOTICE.md`). The tooling uses only Node.js built-ins.

## Reproducing this repository

`source/` is the readable tooling source; `release/` holds the installer built from it. The version in the installer file name names the source commit it was built from. Verify the digest with `sha256sum -c` as `docs/INSTALL.md` shows; the release notes give the expected digest by a second route.
