# What was tested, by whom, and what was not

Read this before you rely on anything here. "Evidence" below means something that was observed, with who observed it and where. A document that reads well is not evidence that it works.

## Kinds of evidence

These are different things. Evidence of one kind does not establish another.

- **Methodology portability.** The exercises and instructions are documents. Fresh AI evaluators tried them (*Trying the method*).
- **Observed provider experience.** The author has used internal versions of LDL with Codex and Claude Code on real work (*Using LDL on real work*). A bounded lifecycle trial of a release candidate used Claude Code (*Trying the workflow*).
- **Distribution compatibility.** The current release was exercised on Linux, and an earlier release with the same executable code on Windows, under identified conditions (*Checking the installer*).

Reliability, autonomy and resource efficiency are LDL's goals. They are not demonstrated outcomes.

## Who tested

Every independent methodology evaluation before this release was done by a fresh AI model session given only the files of this repository (or the part named), with no coaching and no access to the author's private materials. Isolation was by instruction, not by technical enforcement. The author wrote the exercises and the cases the earlier evaluators used; a later run used a case the evaluator had not been shown. The author operated the real-work use and the lifecycle trial described below. **No human outside the author has been observed using any level.**

## What we observed

**Using LDL on real work.** I use internal versions on two private projects. Between them, I've used Codex and Claude Code. We've taken bounded changes from a request through review, correction, integration and verification. We've recovered work in fresh sessions and turned repeated tasks into checks and scripts. We also needed interventions and recovery. We recorded decisions and exceptions to our own procedures.

We've seen checks protect requirements. We haven't measured whether they consistently do better than other approaches. Some delegation, coordination and reuse worked. We're still learning how much carries over. Reviewing mistakes and changing our procedures is part of the work. Observing a shortcut once doesn't tell us how much time or money you'll save. Reliability, autonomy and resource efficiency are goals. Both projects are mine. Their records are private, so readers can't independently verify those observations.

**Trying the method.** Fresh AI evaluators tried the exercises. In twelve runs on three support tickets, adapted instructions surfaced 7 of 12 unsourced commitments for review. The original instructions surfaced 0 of 15. All twelve unsourced commitments still appeared in the adapted drafts. More were visible for review. That doesn't establish fewer errors, human review or savings. In the case the drafts are written for a human support agent to check. No person reviewed any of the twelve runs.

**Trying the workflow.** [Three fresh Claude Code sessions](IN-ACTION.md) took one small change through integration on candidate `ldl-20261216-44f87412`. The first attempt failed. Review and integration shared a session and identity on the successful attempt. We haven't demonstrated that lifecycle on the final package.

**Checking the installer.** For the current release `ldl-20261217-76a47eda`, Linux (Node 22.23.5, Git 2.43.0, gh 2.89.0) passed 16 onboarding checks, including refusal of a denied write, and 28 of 28 install and installer tests. Windows has not been run on this release. The Windows results below were recorded on the earlier release `ldl-20261216-66c00709`, whose executable code is the same (only three installed documents and two comment lines in one code file differ): Windows 11 (Node 26.13.0, Git 2.51.0, gh 2.96.0) passed 15 and skipped the denied write, the install integration tests passed 13 of 13, and the broader suite had 59 failures and 73 skips. Installation checks don't establish agent behavior, operational readiness or an end-to-end run.

## Claims

| Claim | Observed | Not shown |
| --- | --- | --- |
| **Level 1.** The backward-plan exercise can be followed without help and produces a decision with constraints, compared whole paths including "do nothing" and "reuse", a check and a stopping rule. | Several fresh AI evaluators did this on realistic cases. They kept stated constraints, compared the paths, and in the author's cases some rejected the proposed rebuild. | That it improves a real decision, saves time or money, or works for a person. The author-written cases had a good answer available. |
| **Level 2.** The adaptation guide produces project instructions and companions for a different project. | One bounded application by a fresh AI evaluator on an unfamiliar support-drafting workflow. Both the original and the adapted instructions were then actually run on three tickets (12 model runs, verbatim): the adapted version made the assistant report its sources, held decisions and a risk flag, and surface 7 of its 12 unsourced commitments for review, against none of 15 before. The drafts are meant for a human support agent to check, and no person reviewed any run. | That a person can do it; fewer errors (the original did not make the named errors on these tickets); time saved; that the assistant obeys the new page fully (12 unsourced commitments remained); the guided interview step; the upstream-reconcile step. |
| **Level 2 character limit.** `tools/check-project-instructions.mjs` counts project-instruction characters exactly (limit 8,000). | Automated tests in the author's repository. | Nothing about how your environment counts. |
| **Level 3 install.** The installer shows a dry run, writes only additive files, verifies, repeats with no change, and can be rolled back before commit. | Checked on Linux for the current release `ldl-20261217-76a47eda`, and on Windows 11 for the earlier release `ldl-20261216-66c00709` with the same executable code (two comment lines differ), as set out above (`SUPPORT.md` repeats the limits). A corrupt file is caught by `sha256sum -c` (the installer does not re-check its own digest, so that check is yours to make), a missing `git` stopped the install before any write, and on Linux a denied write was refused with nothing changed. | Other systems and versions. That a fresh coding-agent session finds and follows the installed instructions on its own. A person installing it. Windows launcher coverage. |
| **Level 3 workflow.** An Issue with a plan, your release of the plan, a pull request, your review and a pinned integration, with recorded authority. | The author's own use on two private projects over several weeks; one three-session Claude Code lifecycle trial of an earlier release candidate, whose first attempt failed; automated tests. | That the lifecycle has been run on the final package; that someone outside the author can do it unaided; that it is reliable across sessions and agents; Codex with the public package; any outside user. It is **experimental**. |
| **Independent review by a second AI.** The tooling can require a review of each change by a session that did not write it. | Works in the author's runs. In the lifecycle trial the reviewer did not write the change but reviewed it inside the final session, with the same model family and GitHub identity. | That the reviewer is truly independent when it is the same kind of model as the worker: it can share the worker's blind spots. |
| **Savings in time or money; benefit to anyone but the author.** | Isolated observations by the author, such as a check catching a problem or a script replacing repeated work. Nothing measured. | Quantified savings in time or money; consistently better results than other approaches; benefit to anyone but the author. Do not assume any of them. |

## Evidence you cannot check

The records of the author's two private projects are private, so the real-work observations above cannot be independently verified. Some installed `.ldl/` documents and code comments also cite the author's private repositories by issue and pull-request number. Those references cannot be followed, and the installed documents no longer name any private project. They are the author's observations; you cannot check them, and nothing here depends on them. Treat them as unverified.

## Rights

Everything here is offered under the MIT licence (`LICENSE`). No third-party code, text or assets are included (`NOTICE.md`). The tooling uses only Node.js built-ins.

## Reproducing this repository

`source/` is the readable tooling source; `release/` holds the installer built from it. The version in the installer file name names the source commit it was built from. Verify the digest with `sha256sum -c` as `docs/INSTALL.md` shows. That page and the `.sha256` file beside the bundle both come from this repository, so they are one route; compare the digest with a second source you trust if the download matters to you.
