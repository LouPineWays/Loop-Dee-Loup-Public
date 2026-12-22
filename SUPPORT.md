# What is supported

There is no service, no response-time promise and no warranty (see `LICENSE`). This is what has actually been tried; anything else is unknown, not unsupported-by-policy.

| | Status |
| --- | --- |
| Level 1 (backward-plan exercise), level 2 (adapt the method) | Plain documents; work in any AI chat or on paper. No software compatibility question. |
| Linux, with Node.js 22 or later, git, GitHub CLI 2.46 or later (level 3 tooling) | Experimental. See [the exact versions and checks](EVIDENCE.md). The 19-check repeat-install series passed on `ldl-20261222-954c859c` on a GitHub-hosted Ubuntu runner before publication; the 16 onboarding checks passed by hand on the earlier release `ldl-20261220-8b9710c7` in one cloud container. The three-session Claude Code trial used an earlier candidate. |
| Windows 11, with Node.js 22 or later and git | Experimental. The 19-check repeat-install series (including a CRLF checkout, upgrade and operational readiness on the default branch) passed on `ldl-20261222-954c859c` on a GitHub-hosted Windows runner before publication; 15 onboarding checks passed by hand on an earlier release, on one computer. Launcher `ldl-install.bat` ran only without a terminal; a guided interactive install, the no-Node route and a complete workflow are unverified. |
| macOS | Untested. |
| Agents | I've used internal versions with Claude Code and Codex. An `AGENTS.md` pointer doesn't show a fresh Codex session will discover or follow the rules. Public-package Codex execution, automatic protection and general agent compatibility remain unverified. |
| Real repositories | The author's own use. No outside user has been observed. Use a scratch repository first. |

The tooling can change the repository it is installed in and the pull requests and issues of the GitHub repository you point it at. Read `docs/INSTALL.md` before installing; it describes the dry run and the undo.
