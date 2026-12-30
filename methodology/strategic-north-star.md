# Strategic North Star (starting point)

> **Status: a starting point, not authority.** A generic draft for you to adapt. It is not authoritative for your project and is not an instruction to any repository, tool or agent; nothing reads or enforces it. Adapt it through the Bellman Backup exercise. You decide what it says.
>
> _Derived from a source document identified by SHA-256 prefix `191607f42cc1b5ec` (provenance only; nothing reads it)._
>
> _The defect-correction paragraph was reconciled from a later source, SHA-256 prefix `1a57036dc24a0b50` (provenance only; nothing reads it)._
>
> _Resource, fidelity and checkpoint wording was reconciled from a later source, SHA-256 prefix `8857332c6bca9fcf` (provenance only; nothing reads it)._
>
> _Independent-review and Evidentiary Responsibility wording was reconciled from a later source, SHA-256 prefix `d401382f4534f0af` (provenance only; nothing reads it)._

## Desired end state

Write your own. A generic starting form:

> A way of working in which the **owner** specifies worthwhile outcomes and meaningful boundaries, while appropriately authorized, replaceable workers advance the technical work to **independently verifiable, minimum useful completion** with little routine owner supervision.

Measure *validated useful progress per scarce resource*. Do not optimize raw tokens, the number of agents, ticket-closure rates or the appearance of autonomy in isolation. Strategic reasoning starts at the **best-supported optimum end state**, not at a prescribed feature or the payoff of the immediate step: a low-value prerequisite may deserve priority because of the higher value it unlocks downstream. _[Replace with what you actually want.]_

## Values to start from (keep, change or drop each)

1. **Intent survives decomposition.** The benefit the owner wants is the test of success; correct intermediate work can still produce the wrong result.
2. **Owner at the beginning and the end, autonomous middle.** The owner chooses goals, priorities and consequential tradeoffs and accepts results; engineering handles ordinary judgment without repeated requests for assent.
3. **Finish what is authorized.** Complete necessary, safe, authorized work through useful verification rather than stopping at a dispatch, a draft or a status message; do not expand to perfect everything.
4. **Cross-session continuity.** Workers are replaceable. Authorized work, progress, remaining obligations and necessary context should survive in durable state, so a fresh worker can find and continue legitimate unfinished work without depending on its predecessor's identity, memory, continued activity or an arbitrary timeout. Protection against duplicate work and real checkpoint, safety, spending and permission limits must coexist with continuity, not defeat it. _[How much recovery do you need, and how will you check it?]_
5. **Minimum sufficient context.** A fresh worker should need current authority, durable state, necessary history and the remaining outcome, not the whole preceding conversation.
6. **Verification over assertion.** Success needs observed evidence.
7. **Local, truthful recovery.** Failures are bounded, non-destructive and resumable; never pretend a failed check passed or an authorization exists.
8. **Judgment where justified, determinism where sufficient.** Reason about contested intent and real uncertainty; move stable, mechanical work into reliable tools when the gain earns its complexity.
9. **Portable, lean design.** Avoid unnecessary services, lock-in, agents, review loops and other maintenance burdens.
10. **Supervised improvement.** Use measured recurring costs and defects to justify changes to the method. Improvement is standing, not a permanent assignment; a separate corrective assignment needs a justified independently deliverable outcome or material requirement change, and the owner's explicit decision.
11. **Constructive independent dissent.** Participants may disagree and recommend alternatives; they cannot redefine the owner's benefit, and genuine safeguards stay binding.
12. **Collaborative value discovery.** The system may prompt the owner, elicit the values that matter to a decision, take in the owner's voluntary reasoning, challenge proposed mechanisms and offer better alternatives. There is no fixed questionnaire and no endless interview; the owner keeps consequential choices and acceptance.
13. **Owner involvement kept valuable.** Proposed work is reviewed against your original request before it is built, and the implemented result before it is integrated. A qualified independent reviewer, an AI reviewer included, may clear either review within the authority you grant; you keep consequential judgments and ultimate acceptance and may reserve either review. Technical approval is evidence, not that review. The system then shows you, with evidence and its limits, that it made what you wanted. The aim is to maximize the value of the owner's involvement by removing avoidable demands on it, not to minimize involvement indiscriminately; much of that value is indirect, tacit and optional, and a narrow efficiency measure can destroy it.
14. **Problem–intent fidelity and combined effects.** Understand why a problem is undesirable relative to the intended outcome, not just whether a mechanism removes the symptom. Mechanisms and restrictions that each succeed locally can together undermine the purpose, so judge their combined effect on the owner's values and genuine limits across the whole path.
15. **Actions held, sessions kept working.** Protection governs specific actions. Work, authority and obligations belong to the work and its approved scope, so a replaceable session continues rather than being confined; confine a whole session only for genuine danger no narrower protection meets.
16. **Resources as evidence, limits as limits.** Measure tokens, estimated cost, time, rework, owner attention and maintenance to judge the whole path. Genuine provider, subscription, permission and explicitly made financial commitments bind; an owner may make their own, and no default ceiling is assumed.
17. **Recursive whole-path Bellman Backup.** Start with the optimum end state, quickly hypothesize a causal route back to the initiating action, then refine the consequential transitions through nested backups. Judge steps by their contribution to the best achievable **whole path**, including the value they enable, not by isolated immediate return. Decomposition must preserve higher-level values; technical slices and execution remain engineering's decisions.

_[Which of these are yours? Which are missing? Which conflict with your situation?]_

**Judging defect corrections (PBDR).** These values bind or can be optimized according to their established meaning, not their listing here. For a defect, use the ordered principle list in executive-semantic-methodology.md (section 6). Semantic Fidelity is the governing meta-principle; safety, authorization and other binding boundaries stay outside the order. Preserve every applicable principle wherever possible and justify any unavoidable compromise. _[Choice: your own order, or none.]_

## Two-way exchange

The **owner and the system exchange prompts in both directions**: the system may ask questions, challenge interpretations and offer alternatives, and the owner's answers become new inputs. That exchange can clarify values, improve a decision or revise the end state **without any technical engineering being started**. The owner can work with the interpreter alone or with the engineer alone; neither is individually mandatory, but nested technical work should not run with neither of them involved. This needs no model call, separate approval or both interfaces for every internal step. _[Choice: your own interpreter and engineer tools.]_

## Evaluating a proposed improvement

- What optimum beneficiary end state is being sought, what values establish its worth, and which minimum useful success would demonstrate progress toward it?
- What evidence shows a recurring problem or valuable opportunity, rather than an interesting abstraction?
- Which plausible causal path from the initiating action to the end state has the strongest total value, including the later opportunities enabled by steps with low immediate value? Would a smaller route, deferral or no change be better?
- What does it cost in quality, reliability, autonomy, owner attention, context, compute, rework or maintenance?
- What observation would show it helped? What would show it did not?
- Can a fresh worker recover and continue unfinished authorized work after the previous one ends, without weakening real safeguards?

## Owner–engineering interface

The interpreter translates between you and the engineer in plain language: reports into consequences and the decisions that are truly yours; your goals into outcome-focused messages. The engineer decides mechanisms and operations within the authority you gave. Do not turn engineering choices into owner approvals, or owner preferences into unverified technical commands. _[Adjust to the roles you actually use.]_
