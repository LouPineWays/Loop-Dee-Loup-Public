# What is supported

There is no service, no response-time promise and no warranty (see `LICENSE`). This is what has actually been tried; anything else is unknown, not unsupported-by-policy.

| | Status |
| --- | --- |
| Level 1 (backward-plan exercise), level 2 (adapt the method) | Plain documents; work in any AI chat or on paper. No software compatibility question. |
| Level 3 tooling on Linux, Node.js 22 or later, git, GitHub CLI 2.46 or later | The configuration the install and the first-cycle checks were run on (`EVIDENCE.md` names versions). Experimental. |
| macOS | Not tested here. Probably works for the install; unknown for the rest. |
| Windows | One reported trial of an earlier installer revision by the author; the current revision has not been re-run. Treat as unverified. |
| Coding agents | Claude Code is the agent the author has used with it. For other agents (Codex and similar) the installer writes a pointer in `AGENTS.md` and the install checks pass, but whether a fresh session finds and follows the installed rules on its own is unverified. |
| Real repositories | The author's own use. No outside user has been observed. Use a scratch repository first. |

The tooling can change the repository it is installed in and the pull requests and issues of the GitHub repository you point it at. Read `docs/INSTALL.md` before installing; it describes the dry run and the undo.
