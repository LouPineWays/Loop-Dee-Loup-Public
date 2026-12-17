# Loop-Dee-Loup in Action

## One small change, three fresh AI sessions

Can an AI engineering session pick up where another left off without being told everything all over again?

We tested that with a small command-line utility.

The utility counted words in files. The requested change was to let it count words received through standard input as well, while preserving its existing behavior.

The engineering task was deliberately modest. The purpose of the trial was to exercise LDL's engineering lifecycle, not demonstrate the complexity of the software it could produce.

## What happened

### Session 1 — Understand and plan

The first session interpreted the requested change and prepared an engineering plan.

The plan recorded requirements, permitted changes and observable completion criteria.

The session stopped for authorization.

### Session 2 — Implement

A fresh session received the authorization to proceed.

It recovered the engineering plan and work state from durable repository records, implemented the change and ran the tests.

All eight automated tests passed.

It opened a pull request and stopped at the second checkpoint.

### Session 3 — Review, integrate and verify

Another fresh session recovered the outstanding work.

The implemented change was reviewed at its recorded revision, integrated and checked against the engineering criteria. The Issue was then closed.

The three sessions did not need to read one another's conversation transcripts.

The founder authorized the plan and later released the second checkpoint on a preliminary report, before review and before engineering confirmed readiness. The agent offered the wording for both decisions. The record doesn't show whether the founder typed it or clicked it.

## What was verified

A subsequent AI engineering session checked a fresh copy of the integrated repository.

It confirmed that:

- Input supplied through a pipe produced the expected word count.
- Empty and whitespace-only input produced zero.
- Existing file-based counting continued to work.
- A missing file produced an error rather than an incorrect count.
- The documentation described the new behavior.
- All eight automated tests passed.
- The change stayed within the planned file scope.
- LDL reported that it was operational.

One interactive-terminal exit-status check was reported by the original session but was not independently repeated in full.

## What went wrong

The first trial failed because LDL had been installed on a branch but had not become operational on the repository's default branch.

The next AI session therefore proceeded without LDL's installed guidance.

That failure was preserved as evidence.

The installation and verification guidance was subsequently corrected to distinguish a successful installation from an operational one.

The successful lifecycle also encountered procedural friction, including blocked planning operations, a missing review utility and incorrectly formatted verification records. These problems were recovered rather than concealed.

Two non-blocking review findings remained unfixed. So did a wording problem in one acceptance criterion.

The engineering session that set up the trial also integrated the installation after AI review. We didn't observe a fresh session taking over that install pull request.

## What this demonstrates

This was a bounded, founder-operated trial using an earlier experimental release candidate with Claude Code.

It demonstrates that LDL's documented engineering state supported continuation across three fresh sessions, recorded authorization, implementation, integration and subsequent verification.

The reviewer did not write the change, but review occurred within the final session using the same model family and shared GitHub identity. This is limited evidence of review independence.

The trial does not establish general autonomous reliability, Codex compatibility with the public package, measured resource savings or successful adoption by an independent user.

The final published package differs from the release candidate exercised here.

The trial records are private. This account describes what we observed. You can try a similar change, but you can't replay the original run from this page.

## Try it yourself

You do not need to install LDL to begin using its methodology.

- [Try a backward-planning technique](backward-plan-exercise.md).
- [Adapt LDL to your own project](methodology-guide/your-first-bellman-backup.md).
- [Try the experimental tooling](docs/INSTALL.md).
- [Read the evidence and limitations](EVIDENCE.md).
