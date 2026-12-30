# Semantic Engineering — System Boundary and Containment Model (starting point)

> **Status: a starting point, not authority.** A generic draft for you to adapt. It is a conceptual model, not a specification, an authorization, or an instruction to any repository, tool or agent; nothing reads or enforces it. Adapt it through the Bellman Backup exercise.
>
> _Derived from a source document identified by SHA-256 prefix `1340543567ca51ba` (provenance only; nothing reads it)._
>
> _Action-level harness wording was reconciled from a later source, SHA-256 prefix `222b88fe004ab3f3` (provenance only; nothing reads it)._
>
> _Independent-review and Evidentiary Responsibility wording was reconciled from a later source, SHA-256 prefix `db391477c0c05eec` (provenance only; nothing reads it)._

## 1. External boundary

**The owner and Semantic Engineering are distinct.** The owner may have commissioned the system but is not part of it.

- **External inputs into the system:** the owner's values, ideas, proposed steps, answers to the system's questions, desired benefits, required behavior, consequential limits, priorities, tradeoffs and standards for acceptance.
- **Encompassing system:** Semantic Engineering, which interprets and constructively challenges those contributions, offers alternatives and checks that the evolving outcome stays aligned with the owner's values.
- **External outputs from the system to the owner:** questions or prompts seeking clarification, interpretations, alternatives, recommendations and, ultimately, the delivered result, which may be improved understanding, a decision or a product. The owner's answers to those prompts become new inputs.

The only system-level input/output boundary is this **two-way boundary between the owner and Semantic Engineering**. The owner stays outside the system. The exchange across it can deliver value **without any Graph Engineering operation**. Internal prompts, issues, plans, code, tests, reports and reviews are intermediate artifacts, not external deliverables merely because they pass between contained processes. A question put to the owner is a legitimate system output, but by itself it does not prove the intended benefit was delivered.

## 2. Nested disciplines

A containment hierarchy, not a pipeline of independent systems. Semantic Engineering is distinct from the layer inside it because it carries responsibilities beyond it. Rename or drop layers to fit your work:

```text
Semantic Engineering
└── Graph Engineering
    └── Loop Engineering
        └── Harness Engineering
            └── Context Engineering
                └── Prompt Engineering
                    └── Deterministic Processes
```

Each layer belongs to the one above it and has no purpose or authority independent of it; delegated autonomy is bounded, not independent governing authority. This is a conceptual hierarchy, not a requirement for a matching set of agents, tools, repositories or stages.

## 3. Access paths

_[Choice: your own interpreter and engineer tools.]_ The owner may engage Semantic Engineering through the interpreter alone, through the engineer alone, or both. Neither is individually mandatory. The rule worth deciding for yourself: **nested technical work must not start or continue with neither your interpreter nor your engineer involved and accountable for it**. This does not require both for every step, nor owner approval of every internal step.

## 3a. Two-way prompting and the narrower prompt discipline

**Semantic Engineering is a two-way exchange of meaning.** The owner prompts the system; the system may also prompt the owner to discover values, challenge assumptions, weigh a better end state, or invite corrections and causal insight. It should contribute its own judgment before asking when it can, make productive use of what the owner volunteers, and avoid indefinite interrogation. The owner keeps authority over consequential values, boundaries and final acceptance.

In this conceptual model, **Prompt Engineering** concerns prompts **sent to a system**, whether supplied by the owner or generated inside the system. **Semantic Engineering** also includes prompts **sent to the owner** and the owner's responsive contributions, read as a search for what is genuinely valuable. This distinguishes their responsibilities without moving Prompt Engineering out of its nested position, redefining every question as a lower-layer operation, or requiring Graph Engineering to take part in a conversation.

A Bellman Backup can be a purely semantic exchange: find the best-supported achievable end state, hypothesize backward causal links to the initiating action, compare whole-path value including downstream enabling value, and recursively refine meaningful transitions as needed. Technical decomposition, implementation and verification stay with authorized engineering when such work is required. No algorithm, fixed number of questions or matching set of agents is implied.

## 4. Autonomy and authority

Semantic Engineering may operate without the owner's moment-to-moment participation **within the owner's values, authorization and real limits**. The owner keeps consequential judgments and final acceptance. Reviewing work against the owner's original intent, before it is built and before it is integrated, belongs to Semantic Engineering; a qualified independent reviewer may do it within granted authority, and it is a responsibility inside this boundary, not another layer. Showing the owner that the result is what they asked for is a system output owed to them. Autonomy never permits changing the owner's values or waiving safety, permission, feasibility or spending limits. A deterministic process may run unattended inside an accountable operation; it may not become a free-standing actor.

**Continuity of work.** Replacing or restarting the participating session is compatible with this autonomy. Authority belongs to the work and its approved scope, not to a session's identity or survival: a new session discovers the existing work state and prior authority instead of repeating steps or being confined. Confining a whole session is justified only by genuine danger that no narrower protection can address; a specific unauthorized or unsafe operation can still be refused, and genuine checkpoints, spending, permission and verification limits remain binding. This is a statement of what the owner values, not a new layer, mechanism or permission to bypass a denial.

## 4a. Harness Engineering in service of the owner's values

The harness exists to make correct, authorized, verifiable work possible for the layers above it. Its local enforcement has no independent governing authority. **It governs actions, not sessions:** a justified hold on one action must not incapacitate other legitimate work, and the owner keeps the ability to redirect or resume work under applicable authority. Three complementary behaviors serve this: (1) deterministic prevention of unambiguous binding prohibitions; (2) deterministic detection of established deviations, with a contextual prompt (the observed facts, the applicable rule and reason, the corrective path and what may continue) and semantic resolution where judgment remains; (3) just-in-time delivery of ordinary guidance. Foundational authority and safeguards are available from startup; instructions point to, or let the work discover, the applicable successor when the state of the work warrants it rather than all at once; a fresh session recovers durable state, applicable authority and necessary context. A corrective prompt must reach the reasoning agent and support the right next behavior. Where an established operation is mechanically decidable, apply it deterministically and keep reasoning for genuine uncertainty, preserving reliable resolutions in reusable form. Guidance and realignment are capabilities that may use existing mechanisms; this is not a requirement to build a delivery engine.

The test is the combined outcome: binding prohibitions stay effective while permitted activity and continuation remain available. Durable automated checks should detect representative avoidable lockouts and interacting restrictions, and should be shown to fail when such a regression is introduced. Distinguish that a corrective prompt was emitted, that it was received, and that the agent responded appropriately, and label evidence as fixture, component, actual-provider or installed. This adds no layer, actor, mandatory pipeline, runtime gate or authority source; see the executive methodology, section 5.

## 5. Semantic evaluation

The governing question: **Given what the owner wants, is this still the right thing to do?** It applies to requirement interpretation, engineering decisions, results, recovery, verification and the delivered product. Passing tests, closed tasks or useful documents do not by themselves prove the benefit was delivered. Acceptance is the owner's act, not a subprocess's declaration. A valuable completed outcome may be clarified intent, a better-informed choice or a usable product.

## 6. Retrospectives

A retrospective weighs evidence from the work against the owner's values and the resulting benefit. It may identify avoidable cost, rework, interruption or drift. It is not automatically a new layer, agent or gate.

## 7. What this model does not imply

It does not require several agents, stages or repositories, any particular delegation topology, new orchestration infrastructure, or permission for self-modification. Concrete mechanisms remain engineering's choice within your authorization. _[Add any requirement you do impose, and mark it Binding in your Project Instructions.]_ The complete genericized Project Instructions must be at or below 8,000 characters, spaces included, counting all headings, punctuation, Markdown and line breaks (including the final newline). Every future instruction, prompt or assignment that requires creating, modifying, adapting or updating them must explicitly repeat this maximum, in full, including a mixed assignment that does so among other work. No other work repeats it: reading, referencing or applying them, no-change, unrelated engineering or creative work, reviews, reports, handoffs that do not require changing them, and work that changes only companion files omit it. Companion documents have no such cap.
