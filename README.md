# Loop-Dee-Loup

**Build more. Spend less.**



AI might write code faster and better than you can. But does that code get you where you want to go? Does your agent write the right thing, preserve what already works, and verify the result?



Loop-Dee-Loup is an open-source methodology for engineering with AI so that it gets the results you want instead of the results it thinks you want.



Start with one technique. Apply it to a problem you have. Let it earn its place, then come back for more.



We'll be waiting for you.

## Start here: pick one level, stop when you have what you need

You do not have to adopt all of Loop-Dee-Loup. There are three levels. Each one is useful on its own, and none of them requires the next. If level 1 is all you ever use, that is a fine outcome.

| Level | What you do | What it costs you | What you get | Where to stop |
| --- | --- | --- | --- | --- |
| **1. Try one technique** | Do one backward plan on a real engineering decision you have, using any AI chat or just a page of paper. Open [`backward-plan-exercise.md`](backward-plan-exercise.md). | About 20 to 30 minutes. Nothing to install, no account beyond whatever AI chat you already use. | A written decision meant to be defensible: what you want, what must survive and every constraint that really binds, what has to be true for the outcome to happen (worked out backward from it), the paths you compared on the whole way to the outcome (including doing nothing and reusing what exists), which one you picked and why, and how you will tell whether it worked. | As soon as you have that decision, if that is all you need. |
| **2. Adapt the method to your project** | Give your AI environment the documents in [`methodology/`](methodology/) and run [`methodology-guide/your-first-bellman-backup.md`](methodology-guide/your-first-bellman-backup.md). It works through your own project with you, one question at a time, and proposes standing instructions and companion documents written for your values and your authority. Its questions are a guide, not a fixed script: correct or revisit an earlier answer whenever a later one changes it. | An hour or two of conversation, and your own review of what it proposes. Nothing is installed and nothing in your repositories changes unless you change it. | Project instructions (at most 8,000 characters) and companions that carry the method into your planning conversations. [`methodology-guide/reconcile-with-upstream.md`](methodology-guide/reconcile-with-upstream.md) is a separate, later exercise, not part of level 2: it checks an adapted copy against newer versions of these documents from this repository. | When your adapted instructions say what you want and you have accepted them. Nothing else here depends on it. |
| **3. Try the tooling on one small change** | Install the experimental Loop-Dee-Loup tooling in a repository you are allowed to change and take one small change through its documented workflow: an Issue with a plan, your release of the plan, a pull request, your review. Start at [`docs/INSTALL.md`](docs/INSTALL.md); it is a four-command, additive install with a dry run and no hand editing (the install takes effect only once its pull request is merged into your default branch; `verify` tells you whether that has happened), and [`docs/TUTORIAL.md`](docs/TUTORIAL.md) walks the first cycle and stops at your two review points. You do not need level 1 or 2 first. | Node.js 22+, git, a GitHub repository, an authenticated GitHub CLI (`gh`) and a coding agent that can run shell commands. Paid model calls are made by that agent, not by this tooling's session route, and nothing in this repository limits them. Try it on a scratch repository first. | A way to run AI-assisted work with recorded authority, plans you release before work starts, and a review of each change before it is integrated, on your own terms. It is experimental (see below). | Whenever the first small change is done and you have judged it. Installing authorizes nothing; the tooling merges nothing without a review you can see. |

## How this differs from asking an AI to write the code

Asking for code starts from a solution you have already picked, usually the first one that came to mind. The AI is good at building what you ask for, so a wrong first choice gets built quickly and well.

Loop-Dee-Loup starts at the other end. It makes you say what you actually want, what already works and must not be broken, and what binds you. Then it works backward from the outcome: what has to be true for it to happen, which of those things are genuinely necessary and which are just one way of doing it. Only then does it compare the paths across the gap, including leaving things alone and reusing what exists, by what each is worth over the whole way to the outcome, not by how easy its first step is. You can go back and change an earlier answer whenever something you learn calls for it. The AI still does the building. You decide what is worth building, and you keep the decisions that are yours: spending, anything irreversible, and whether the result is good enough. Those are decisions within what is safe, lawful and authorized; your wishes do not extend them, and the method will not help plan anything that breaks a binding limit.

That is the difference: code that does what you asked, versus a result that does what you wanted.

## What is established and what is not

The full claim-by-claim table, with what was observed, by whom and what was not, is in [`EVIDENCE.md`](EVIDENCE.md). In short:

| Claim | Status |
| --- | --- |
| The backward-planning technique (level 1) can be followed without help. | **Demonstrated for AI evaluators on author-written and unseen cases.** No human outside the author has been observed. |
| The documents in `methodology/` and `methodology-guide/` describe the method and adapt it. | **Written down.** Starting points, not authority. Nothing reads or enforces them. |
| The tooling (level 3) installs additively, repeats safely and can be rolled back. | **Experimental.** See `EVIDENCE.md` for the configurations actually tried. |
| The tooling carries a real change from plan to a reviewed pull request and to integration. | **Experimental.** Exercised in bounded runs by its author; see `EVIDENCE.md`. Not production ready. Not independently validated. |
| Savings in time or money from using the method. | **Unknown.** No measured result is claimed. |
| Anyone other than the author has benefited from it. | **Unknown** until people outside the author use it on real problems. |

An AI reading these files and saying they make sense is not evidence that they work. Only using them on a real problem is.

## Using this repository

- **Licence:** MIT, see [`LICENSE`](LICENSE) and [`NOTICE.md`](NOTICE.md).
- **Report a bug or give feedback:** [`CONTRIBUTING.md`](CONTRIBUTING.md). **Report a vulnerability:** [`SECURITY.md`](SECURITY.md). **What is and is not supported:** [`SUPPORT.md`](SUPPORT.md).

## What is in this repository

- `README.md`: this page. `EVIDENCE.md`: what was tested, how, by whom, and what was not.
- `backward-plan-exercise.md`: level 1.
- `methodology/`: five documents that explain the method and give you starting project instructions. `methodology-guide/`: two exercises. `your-first-bellman-backup.md` (it calls itself "Exercise 2") is level 2; `reconcile-with-upstream.md` ("Exercise 3") is a later, optional exercise, not part of any level.
- `docs/INSTALL.md`, `docs/TUTORIAL.md`: level 3.
- `release/`: the installer bundle (`ldl-<version>.mjs`), its `.sha256` file and two launchers. Check the digest before running it (the commands are in `docs/INSTALL.md`; this repository's release notes give the digest through a second route).
- `source/`: the readable tooling source the bundle is built from (`reboot.mjs`, `lib/`). `tools/`: a character counter for level 2 project instructions.

### Reading the references inside the reused documents

The documents in `methodology/` and `methodology-guide/` were written for a larger setup:

- "this folder" means `methodology/` plus `methodology-guide/`, and "`README.md`" means this page.
- A bare file name such as `your-first-bellman-backup.md` or `executive-semantic-methodology.md` means the file of that name in `methodology-guide/` or `methodology/`. "Section N" of the methodology means the numbered heading in `methodology/executive-semantic-methodology.md`.
- "Founder" and "engineering" in those prompts are role names: read them as you, and whoever or whatever does the work. "Binding" labels a requirement or limit that is non-negotiable.

All of it is written for your own project and your own values. None of it assumes you share the author's.
