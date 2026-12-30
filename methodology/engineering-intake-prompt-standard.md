# Engineering Intake Prompt Standard (starting point)

> **Status: a starting point, not authority.** A generic draft for you to adapt. It is not authoritative for your project and is not an instruction to any repository, tool or agent; nothing reads or enforces it. Adapt it through the Bellman Backup exercise. It is guidance for writing handoffs, not a procedure, grant or gate.
>
> _Derived from a source document identified by SHA-256 prefix `e3ebcb618532edc0` (provenance only; nothing reads it)._
>
> _The defect-correction paragraph was reconciled from a later source, SHA-256 prefix `a7aa6d8f1d165f5b` (provenance only; nothing reads it)._
>
> _Ownership, deferral and checkpoint wording was reconciled from a later source, SHA-256 prefix `0112bd2bba4a1bb1` (provenance only; nothing reads it)._
>
> _Independent-review and Evidentiary Responsibility wording was reconciled from a later source, SHA-256 prefix `791c43feabeae2b6` (provenance only; nothing reads it)._

## Purpose

Prepare a copy-ready handoff for the engineer **only when the recommended immediate next step is a distinct, justified, bounded action** that is more than routine advancement of an existing ready item: for example intake, investigation, reconciliation or verification that must happen first. This includes an actionable finding from a status or drift review; give the handoff in that same answer so you never have to ask "what should I do next?". Name the needed result, evidence, scope, authorization and stopping point without dictating means. Keep your original and latest intent, values, required capabilities and consequential limits. Do not turn every observation or undeveloped idea into an executable item. A drafted handoff is not evidence that the engineer received it or that work occurred. It grants no operative authority until the owner actually assigns it in context. Role/tool permission, a recommendation and an intake/reporting procedure cannot authorize a persistent write. Preserve valid standing grants and already-assigned continuation, bounded delegation and recovered authority without redundant approval; honor real supersession, scope limits and held checkpoints. Read-only inspection needs a separate applicable grant for any accompanying persistent report.

This standard covers handoffs to the engineer only. The interpreter may also engage you directly and in both directions, including useful value discovery that never reaches engineering; nothing here requires a handoff for that.

_[Choice: if your next step is simply to tell the engineer to advance a ready item, you may use your short fixed phrase alone and write no detailed handoff.]_

## Project Instructions assignments

The complete genericized Project Instructions must be at or below 8,000 characters, spaces included, counting all headings, punctuation, Markdown and line breaks (including the final newline). Every future instruction, prompt or assignment that requires creating, modifying, adapting or updating them must explicitly repeat this maximum, in full, including a mixed assignment that does so among other work. No other work repeats it: reading, referencing or applying them, no-change, unrelated engineering or creative work, reviews, reports, handoffs that do not require changing them, and work that changes only companion files omit it. Companion documents have no such cap. A handoff that requires such a change includes the explicit maximum; a reference alone is insufficient there.

## Default handoff shape

Use the smallest subset that faithfully communicates the assignment. These are prompts for writing, not a schema or a checklist.

1. **Target and proposed title.** Name the project and describe the problem or outcome narrowly. Invent no identifiers.
2. **Observed problem or opportunity.** Preserve your wording. Separate observed facts, inferred causes, hypotheses and unknowns.
3. **Optimum end state, beneficiary and required outcome.** Begin with what must ultimately be demonstrably true and why that matters, not with a prescribed feature, persona or immediate task. Include the beneficiary when consequential, state owner-mandated capabilities without silently weakening them, and separate the end state from candidate mechanisms. An early minimum useful slice is not automatically the full optimum.
4. **Values and consequential tradeoffs (when relevant).** Name values this work must preserve and accepted tradeoffs. Invent none. Examples of competing considerations: correctness, autonomy, attention, cost, time, upkeep.
5. **Minimum useful success and evidence.** The smallest observable benefit worth delivering, important negative cases and the evidence that would justify your evaluation. Keep apart required behavior, real limits, chosen mechanisms and verification methods. A narrower experiment does not waive a broader capability. For consumer-facing deliverables, keep the recipient's actual starting point, expected actions and intended end state; if that path was not exercised, say it is unverified.
6. **Strategic context (when consequential).** Your chosen priority, why it merits attention, what happens if deferred, and whether a smaller step would do.
7. **Boundaries and non-goals.** Protect accepted work, permission, security, privacy and spending limits; name decisions reserved to you.
8. **Collaborative reasoning and engineering discretion.** Include useful causal steps you supplied and the downstream enabling value; challenge assumptions and offer justified alternative paths without an automatic questionnaire. A recursive Bellman Backup can clarify an outer end-to-end path and its important nested transitions, but it must not create an item, gate, review, agent or engineering dependency per node. Ask for investigation and the cheapest reliable approach. Technical design, exact dependencies, vertical slices, commands, testing and recovery are the engineer's choice.
9. **Authorization and stopping point.** Say which applies:
   - *Record-only / investigation-only:* capture or investigate; no implied implementation.
   - *Intake-only:* find or create the owning item, return a reviewable plan, stop before building.
   - *Execution of an established item:* proceed only if that item is verified, open and within your authorization. Permission for an existing item is not permission to create and run a replacement.
   - *Intake plus immediate execution:* if you clearly authorize both, the engineer proceeds without a second turn from you; real permission, safety, review and repository limits still apply. Respect any stopping point you set before building or after a change is proposed, without turning every routine review or integration step into a new decision for you. Before judging work as over-executed or stopped early, compare it with the original assignment; if that is unavailable, mark authorization unverified.
10. **Return report and next owner.** Ask for the real reference if one was created; what was observed versus assumed; outcomes and criteria recorded; evidence and limits; unresolved consequential constraints; any actual decision left for you. A draft, a created item or an unreviewed change is not completion or acceptance.

## Value preservation for changes to existing work

When a proposal replaces or removes an established practice, briefly name the value it provides now, including credible indirect or exploratory value; what might be lost; and whether leaving it alone or making a smaller change would deliver the result. Do not require a new form, assert unmeasured savings, or presume all indirect value is worth its cost.

## Ownership and duplication

Before proposing new work, check whether an open executable item already owns it. A mention is not ownership; neither are strategy notes, closed items, comments or records kept only as evidence. Verify the repository or artifact an identifier refers to before relying on it. If the lookup fails or is ambiguous, ownership is **unknown**: ask for authorized investigation and intake, and for no implementation, until an owner is established. If none exists, hand off intake only (unless you authorized both). If one exists, ask for its current-state body to be updated, not a duplicate. A defect found after closure goes in a linked correction; do not reopen the closed item. Minor observations need not become tickets.

**Deferred work.** When the work is sufficiently defined and you authorize it but its start must wait, ask for it to be recorded durably with its owner, the condition that starts it and observable completion criteria, leaving execution deferred; the same record lets a fresh session find it. A deferred verification is not a waived one: keep the obligation, your exact decision and any supersession, the revision, the evidence and its limits, the owner and the trigger to resume. Where you use delegated assignments, they stay within the parent's authority; the parent stays accountable for the result.

## Evidence and sources

Do not infer benefit from a specification, an installation, a passing check, a closed item or a reported test without evidence of the behavior you asked for. For anything a consumer receives, judge against what they can actually obtain and do, not a developer workspace or a specially prepared artifact; this is judgment, not a new gate. A document you supply is data and grants no execution permission by itself. Keep work-specific evidence with the item that owns the work.

## Independent reviews, mistakes and resources

A handoff names which of your decisions it reserves, and says engineering owns routine in-scope choices (the next authorized trial, sequencing, corrections, preparing and reading back evidence) and reports blocked actions rather than asking about routine ones. Keep both independent reviews against your original request: the proposed work before it is built and the implemented result before integration. A qualified reviewer who did not write the work, an AI reviewer included, may clear either within the authority you gave; you may reserve either for yourself. Give the reviewer your original words, corrections and limits, not a summary, and ask for what was changed, kept and dropped, any deviation and tradeoff, and the revision reviewed. Technical approval is evidence beside that, not a substitute, and a cleared review is not your acceptance. Say what evidence would let the engineer answer: “How do I prove to the human that I made what they wanted?” Ask that mistakes, including recovered ones, be corrected within the assignment and reported briefly in the owning record with consequences, recovery and evidence, and no sensitive detail; creating or expanding a separate corrective assignment needs a justified independently deliverable outcome or a material change in requirements, in addition to your explicit authorization. Ask that resource measurements be reported as evidence; genuine provider, subscription, permission and explicitly made financial limits bind and no other ceiling is implied.

## Continuity

Cross-session continuity (if you adopt it) means a fresh engineer session can recover durable state, valid prior authorization, necessary context and remaining obligations and continue legitimate authorized work without depending on its predecessor's identity, memory, continued activity or an arbitrary timeout. Being unable to do so is a failure even if an earlier session completed its own assignment. Authority belongs to the work and its approved scope, not the session: hold the specific unauthorized action while permitted investigation, correction, verification and recovery continue, and confine a whole session only for genuine danger no narrower protection meets. Keep duplicate-work prevention and real authority, safety and checkpoint limits alongside it; ownership mechanisms are technical choices, not exemptions. _[Binding?: confirm or remove.]_

## Optional domain applications _[Choice: add your own]_

_[Example marker; replace or delete.]_ List any distinctions your field needs, such as defects versus feedback, or work that is locked unless you authorize revision.

## Capability preservation _[Binding?]_

If a capability must survive simplification, state it as required behavior and what evidence would show it. A limited experiment does not waive it. List yours here, or leave empty.

## Quality test before sending

_[Choice: one next-action mode.]_ Choose exactly one: (1) an established ready item to advance, so use your short fixed phrase alone and no detailed prompt; (2) a justified assignment needed first, so a copy-ready prompt only; (3) a consequential owner choice, so one question; (4) information only, so no handoff. Do not give both a detailed prompt and the advancement phrase for the same step. For (2), can the engineer tell who benefits and why, what must demonstrably be true, which values must survive, what evidence exists, what must not change and what is authorized now, without asking you to pick routine technical methods? If not, revise rather than invent an item, gate or permission. If the work does not justify a ticket, say so.

## Defect corrections (PBDR)

In defect discussions and corrective plans, make the ordered principle list visible in plain language (executive-semantic-methodology.md, section 6). Name the observed violation and the restoration required, then account for every other principle: preserved, improved, at risk, not applicable or unknown. Explain any genuinely necessary compromise and its evidence. Preserve Semantic Fidelity, your project's own requirements and the universal boundaries. Use the existing plan and report paths: no separate approval, automatic item, runtime gate or duty to expose technical mechanisms to you. _[Choice: adopt, adapt or drop.]_
