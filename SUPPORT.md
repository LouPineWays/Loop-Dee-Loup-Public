# What is supported

There is no service, no response-time promise and no warranty (see `LICENSE`). This is what has actually been tried; anything else is unknown, not unsupported-by-policy.

| | Status |
| --- | --- |
| Level 1 (backward-plan exercise), level 2 (adapt the method) | Plain documents; work in any AI chat or on paper. No software compatibility question. |
| Linux, with Node.js 22 or later, git, GitHub CLI 2.46 or later (level 3 tooling) | Experimental. See [the exact versions and checks](EVIDENCE.md) for `ldl-20261217-76a47eda`; the Windows checks were run on the earlier release `ldl-20261216-66c00709` with the same executable code (two comment lines in one file differ). The three-session Claude Code trial used an earlier candidate. |
| Windows 11 | Installer checks passed with one skip on the earlier release `ldl-20261216-66c00709` (same executable code; two comment lines in one file differ); not run on the current release. Launcher coverage, operational readiness and a complete workflow remain unverified. |
| macOS | Untested. |
| Agents | I've used internal versions with Claude Code and Codex. An `AGENTS.md` pointer doesn't show a fresh Codex session will discover or follow the rules. Public-package Codex execution, automatic protection and general agent compatibility remain unverified. |
| Real repositories | The author's own use. No outside user has been observed. Use a scratch repository first. |

The tooling can change the repository it is installed in and the pull requests and issues of the GitHub repository you point it at. Read `docs/INSTALL.md` before installing; it describes the dry run and the undo.
