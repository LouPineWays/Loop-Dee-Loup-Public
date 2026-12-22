# Keeping LDL current from public releases

LDL publishes experimental releases in the public repository (`LouPineWays/Loop-Dee-Loup-Public`). An installed LDL can find, check and apply a newer one with `.ldl/update.mjs`, using only Node 22+, git and the public GitHub API. No private repository, token or maintainer action is involved. Updating never commits, pushes to your default branch or merges anything on its own.

## What you control
Create `.ldl/update-policy.json` (yours; the installer never writes it). With no file, or `"mode": "off"`, nothing is checked or changed.

```json
{ "mode": "check", "prerelease": true }
```

| Field | Meaning |
| --- | --- |
| `mode` | `off` does nothing. `check` only reports. `apply` also stages the update and (with the workflow) proposes it as one pull request. |
| `prerelease` | Every release so far is a prerelease. They are ignored unless you set `true`. |
| `repo` | `owner/name` of the release source. Default is the public LDL repository. |
| `migrateFrom` | Only when your installed version is not a public release (for example a source install): the exact installed version you agree to move onto the public line, once, in a change you review. |

## Commands
```
node .ldl/update.mjs status          # installed version and policy; offline
node .ldl/update.mjs check           # is there a newer qualified release? writes nothing
node .ldl/update.mjs apply --manual  # apply to this working tree now (you review and commit)
node .ldl/ldl.mjs verify             # the files match the installed version
```
Exit codes: 0 nothing to do, 10 update available or staged, 2 deferred because you edited a managed file, 3 refused or unavailable, 4 failed verification (rolled back).

## What is checked before anything is written
Only releases that are published (not drafts), version-named, carry exactly the bundle and its `.sha256`, and (unless you opt in) are not prereleases. The newest is chosen only if version order and publication order agree. The release and asset ids are pinned and re-read; the bundle's SHA-256 must equal the published `.sha256` (and GitHub's recorded digest when present); the tag must be in the default branch history; and every `reboot.mjs` and `lib/*.mjs` byte must equal the reviewed public tag tree. The bundle is then treated as data and installed by the installer already in your repository. It is never run. A downgrade, an unknown starting version or a locally edited managed file is refused with nothing written, and a failed verification rolls the managed files back.

Limit, stated plainly: the public tag tree covers `reboot.mjs` and `lib/*.mjs`. `.ldl/ldl.mjs` and `.ldl/update.mjs` are trusted on the release checksum alone, so a proposal that changes them says so and you should review those two files in the diff. The workflow runs a copy of the updater taken before staging, so an updater arriving in a release is never executed until you have merged it.

## Daily pull requests (optional)
Copy `.ldl/ldl-update.workflow.yml` to `.github/workflows/ldl-update.yml`. It runs daily and on demand, needs no secret, and in `apply` mode opens one pull request on `ldl-update/<version>` containing only LDL-managed files. Only one proposal stays open; a stale base or a policy change defers the run. Merge it under your own review rules (an independent review of the head is recommended). To stop, set `"mode": "off"` or delete the workflow.

## Rolling back
Revert the merge commit of the update pull request, or restore the managed paths from the earlier commit. Your instructions, config, project files and LDL work state are not managed files and are not touched by an update.
