// Stop-hook guard for session continuity: a session may not end while the repository state it changed is newer than its last
// continuity post, or while a commit it made is not named in any post written after that commit. Pure core + a small hook entry.
// It checks coverage and order (mechanical), not truth: a post can still be wrong. Fail-open on anything it cannot read.
import { readFileSync, realpathSync } from 'node:fs';
import { resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const POST_TOOL = /(?:^|__)(?:add_issue_comment|update_issue_comment|add_reply_to_pull_request_comment|pull_request_review_write|issue_write)$/; // issue_write: an Issue-body update is a continuity post (Issue #258: no new Issue comments)
const WRITE_TOOL = /(?:^|__)(?:create_pull_request|merge_pull_request|push_files|create_or_update_file|delete_file|create_branch|update_pull_request)$/;
const EDIT_TOOL = /^(?:Edit|Write|NotebookEdit)$/;
const GH_POST = /\bgh\s+(?:issue|pr)\s+comment\b|\bgh\s+issue\s+edit\b[^\n]*(?:--body|-b)\b|\bgh\s+api\b(?=[^\n]*\/comments\b)(?=[^\n]*(?:\s-[fF]\b|--field|--raw-field|--input|(?:-X|--method)[\s=]+(?:POST|PATCH)))/;
const GIT_WRITE = /(?:^|[\s;&|(])git\s+(?:-C\s+\S+\s+)?(?:commit|reset|restore|rebase|merge(?!-base)|cherry-pick|revert|stash(?!\s+(?:list|show)\b)|rm|mv|push|clean|checkout\s+(?:--|-[bBf]\b)|switch\s+-[cC]\b|am|apply|tag\s+[^-\s]\S*|branch\s+-[dDmM])(?![\w-])/;
const GH_WRITE = /(?:^|[\s;&|(])gh\s+(?:pr\s+(?:create|merge|close|edit|reopen)|issue\s+(?:create|close|edit|reopen))\b|node\s+\S*reboot\.mjs\s+(?:work|start|resume|run|accept|reject|conclude|activate|prepare)\b/;
const MERGE_CMD = /\bgh\s+pr\s+merge\b|node\s+\S*reboot\.mjs\s+work\b/;
const RECONCILED = /body reconciliation\s*:/i; // a post that states, per affected Issue: updated (with evidence), none affected, or outstanding (reason)
const COMMIT_LINE = /^\[[^\]\n]*\s([0-9a-f]{7,40})\]/gm;

const text = (c) => (typeof c === 'string' ? c : Array.isArray(c) ? c.map((x) => x?.text ?? '').join('\n') : '');

// Entries are the parsed JSONL transcript lines of one session. Returns the ordered events that matter to continuity.
export function events(entries) {
  const uses = []; const results = new Map();
  entries.forEach((e, i) => {
    if (!e || e.isSidechain || !Array.isArray(e.message?.content)) return;
    for (const b of e.message.content) {
      if (e.type === 'assistant' && b?.type === 'tool_use') uses.push({ i, id: b.id, name: String(b.name), input: b.input || {}, cwd: e.cwd });
      else if (e.type === 'user' && b?.type === 'tool_result') results.set(b.tool_use_id, { error: b.is_error === true, out: text(b.content) });
    }
  });
  const out = [];
  for (const u of uses) {
    const r = results.get(u.id); const failed = !r || r.error; const cmd = String(u.input.command ?? '');
    const body = String(u.input.body ?? '') || cmd;
    if (POST_TOOL.test(u.name) || (u.name === 'Bash' && GH_POST.test(cmd))) { if (!failed) out.push({ i: u.i, kind: 'post', body }); continue; }
    if (u.name === 'Bash' && (GIT_WRITE.test(cmd) || GH_WRITE.test(cmd))) { if (failed) continue; out.push({ i: u.i, kind: 'mutation', what: cmd.split('\n')[0].slice(0, 120), merge: MERGE_CMD.test(cmd), commits: [...r.out.matchAll(COMMIT_LINE)].map((m) => m[1]) }); continue; }
    if (WRITE_TOOL.test(u.name) && !failed) { out.push({ i: u.i, kind: 'mutation', what: u.name, merge: /merge_pull_request$/.test(u.name), commits: [] }); continue; }
    if (EDIT_TOOL.test(u.name) && !failed) { // only files inside the repository the session runs in count (scratch files do not)
      const p = String(u.input.file_path ?? u.input.path ?? u.input.notebook_path ?? ''); const root = u.cwd ? resolve(u.cwd) : null;
      if (p && root && (resolve(p) + sep).startsWith(root + sep)) out.push({ i: u.i, kind: 'mutation', what: `${u.name} ${p}`, commits: [] });
    }
  }
  return out.sort((a, b) => a.i - b.i);
}

const names = (body, sha) => body.toLowerCase().includes(sha.slice(0, 7).toLowerCase());

// ok=false when state changed after the last successful post, or a commit made in the session is named in no later post.
export function evaluate(entries) {
  const ev = events(entries); const posts = ev.filter((e) => e.kind === 'post'); const last = posts.length ? posts[posts.length - 1].i : -1;
  const unreported = ev.filter((e) => e.kind === 'mutation' && e.i > last);
  const unnamed = ev.filter((e) => e.kind === 'mutation').flatMap((m) => m.commits.map((sha) => ({ sha, i: m.i }))).filter((c) => !posts.some((p) => p.i > c.i && names(p.body, c.sha)));
  const unreconciled = ev.filter((e) => e.kind === 'mutation' && e.merge && !posts.some((p) => p.i > e.i && RECONCILED.test(p.body)));
  const problems = [];
  if (unreported.length) problems.push(`repository state changed after ${last < 0 ? 'the session started (no continuity post yet)' : 'your last continuity post'}: ${unreported.slice(0, 5).map((m) => m.what).join('; ')}${unreported.length > 5 ? `; and ${unreported.length - 5} more` : ''}`);
  if (unnamed.length) problems.push(`commit(s) made this session and named in no later post: ${[...new Set(unnamed.map((c) => c.sha))].join(', ')}`);
  if (unreconciled.length) problems.push(`a merge/completion (${unreconciled.map((m) => m.what).slice(0, 3).join('; ')}) has no later post with a "Body reconciliation:" line (run \`node lib/body-check.mjs <issue>...\` on each affected Issue; state updated with evidence, none affected, or outstanding with the reason)`);
  return { ok: problems.length === 0, problems, posts: posts.length, mutations: ev.filter((e) => e.kind === 'mutation').length };
}

export const readTranscript = (path) => readFileSync(path, 'utf8').split('\n').filter(Boolean).flatMap((l) => { try { return [JSON.parse(l)]; } catch { return []; } });

export const blockMessage = (v) => `Continuity: ${v.problems.join(' | ')}. Before ending, post a new continuity comment (Thread/As of/Disposition) on the relevant Issue or PR that states the CURRENT state, names every commit above, and says plainly what changed since your earlier report and whether anything was lost, reverted or left unverified. A report that exists but describes an earlier state is not the record. If posting fails or is denied, say so first in your final response.`;

// Claude Code Stop hook: JSON on stdin {transcript_path, stop_hook_active}; blocks with {decision:'block', reason} or exits 0 silently.
// A second consecutive block is not issued (stop_hook_active), so a session that cannot post is never trapped; it must say so itself.
// Driver-spawned workers (REBOOT_OWNER set) are exempt: a `work`/`run` records its own report, and a worker must not post on its own.
export function hook(input, { read = readTranscript, env = process.env } = {}) {
  if (input?.stop_hook_active || env.REBOOT_OWNER) return null;
  let v; try { v = evaluate(read(input.transcript_path)); } catch { return null; } // unreadable transcript: fail open
  return v.ok ? null : { decision: 'block', reason: blockMessage(v) };
}

const isMain = (() => { try { return realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url)); } catch { return false; } })();
if (isMain) {
  let raw = ''; process.stdin.setEncoding('utf8');
  for await (const c of process.stdin) raw += c;
  let input = {}; try { input = JSON.parse(raw); } catch { /* fail open */ }
  const r = hook(input);
  if (r) console.log(JSON.stringify(r));
}
