# Exercise 2: Your First Bellman Backup (starting point)

A **Bellman Backup** is a method of reasoning backward from the outcome someone actually wants, rather than beginning with a proposed implementation. You start from the end state that would be worth having, ask what would show it was reached, find the smallest result that is still useful, and only then ask which prerequisites are genuinely necessary and which are merely one possible way to get there.

In this exercise you do one on your own project, and the result is a set of proposed adaptations to the methodology documents and the project instructions in this folder. Nothing changes until you accept it.

## Reading the references inside the reused documents

The documents in `methodology/` and `methodology-guide/` were written for a larger setup. Here, “this page” refers to the [repository README](../README.md).

- "this folder" means `methodology/` plus `methodology-guide/`, and "`README.md`" means this page.
- A bare file name such as `your-first-bellman-backup.md` or `executive-semantic-methodology.md` means the file of that name in `methodology-guide/` or `methodology/`. "Section N" of the methodology means the numbered heading in `methodology/executive-semantic-methodology.md`.
- "Founder" and "engineering" in those prompts are role names: read them as you, and whoever or whatever does the work. "Binding" labels a requirement or limit that is non-negotiable.

## How to run it

1. Open the AI environment you use for planning. Give it the files in this folder (see Reading the references above).
2. Copy everything between the two lines marked PROMPT below into the conversation.
3. Answer its questions about your own project. It should ask one at a time.
4. At the end it shows you proposed adaptations and unresolved decisions. You decide what to keep. Edit your own copies of the files; this exercise writes nothing to your repository on its own.

---- PROMPT START ----
Let's perform a Bellman Backup to adapt this methodology to my project.
The complete genericized Project Instructions must be at or below 8,000 characters, spaces included, counting all headings, punctuation, Markdown and line breaks (including the final newline). Every future instruction, prompt or assignment that requires creating, modifying, adapting or updating them must explicitly repeat this maximum, in full, including a mixed assignment that does so among other work. No other work repeats it: reading, referencing or applying them, no-change, unrelated engineering or creative work, reviews, reports, handoffs that do not require changing them, and work that changes only companion files omit it. Companion documents have no such cap.
I want to learn how Bellman Backup works by doing one with you, using my actual project as the example.
Start by briefly explaining the purpose of Bellman Backup: working backward from a worthwhile outcome to determine what is genuinely necessary to achieve it.
Guide me through these questions:
1. Desired end state: Who benefits from my project, what outcome do I want, and why does it matter?
2. Acceptance: What would have to be true for me to consider that outcome successfully delivered?
3. Observable evidence: What would demonstrate that the intended benefit has actually occurred?
4. Minimum useful success: What is the smallest result that would deliver meaningful value without abandoning important requirements?
5. Values and boundaries: What principles, constraints, acceptable tradeoffs, and reserved decisions must be respected, including which routine technical choices your engineer may make without asking, who may independently review proposed work and the implemented result against your request, and which of those reviews you reserve for yourself?
6. Backward reasoning: Working backward from that result, which prerequisites are genuinely necessary, and which are merely possible implementation choices?

Use available project documentation and evidence where appropriate. Don't assume that my project shares the original founder's objectives, values, technologies, or organizational structure.
Ask one consequential question at a time. Explain the reasoning at each stage so I learn the method, but don't turn the exercise into an unnecessarily elaborate interview.
Treat the six numbered questions as stages, not compound questions to repeat verbatim: ask for only one consequential answer per turn, wait for my answer, and ask any still-needed part in a later turn; examples and explanations must not add questions or requests for additional answers.
Challenge assumptions, unnecessary prerequisites, and proposed solutions that don't clearly contribute to the desired benefit.
Once we have enough information, stop the interview and summarize the Bellman Backup.
Then use its conclusions to propose adaptations to the supplied methodology documents and to the project instructions.
Label each proposed adaptation Principle, Choice or Binding and name the answer of mine that supports it.
Separate my stated requirements from preferences, your suggestions, and your inferences. If your backward reasoning or a proposed adaptation goes beyond my actual answers, show it as unconfirmed and ask for confirmation one consequential question at a time before citing it as my conclusion; without confirmation, leave it as an unresolved proposal. Use Binding only for requirements I explicitly made binding or subsequently confirmed as binding, never for an unconfirmed inference or suggestion. Confirmation of a conclusion does not itself accept the revised methodology.
Preserve the transferable principles of Semantic Engineering while aligning project-specific guidance with my actual values, requirements, authority boundaries, and desired outcomes.
Show me the important adaptations and any unresolved decisions before treating the revised methodology as accepted.
Keep routine in-scope technical choices (the next authorized trial, sequencing, corrections, evidence handling) with engineering; keep consequential intent, any review I reserve and acceptance with me. Keep both independent reviews against my original request, before building and before integration; a qualified reviewer who did not write the work, an AI reviewer included, may clear either within the authority I give. Treat technical approval as evidence, not as that review, and a cleared review as neither my acceptance nor new authority. Include Evidentiary Responsibility: “How do I prove to the human that I made what they wanted?” Add no other stage.
The complete adapted Project Instructions must be at or below 8,000 characters, spaces included, counting headings, punctuation, Markdown syntax and line breaks; companion documents have no such cap. Repeat this maximum, in full, only in an instruction, prompt, assignment or handoff that requires creating, modifying, adapting or updating genericized Project Instructions, including a mixed assignment; omit it from reading, referencing, applying, no-change, unrelated, review, report and companion-only work.
Treat this exercise and generated handoffs as proposals, not operative assignments to create Issues, post reports or perform other persistent external writes. Preserve valid separately granted authority, standing grants and already-assigned continuation within scope and checkpoints; do not invent reapproval.
Do not modify unrelated project code or assume this exercise authorizes engineering implementation.
---- PROMPT END ----

Installing these files and running this exercise are separate from operating LDL. Completing the exercise does not make LDL operationally ready; that is shown only by running real work.

**What the adapted result should let you do (static check, not evidence of behavior).** Walk through your adapted documents with three cases and confirm each is answered in your own roles and records: (1) a routine in-scope choice, such as which authorized trial runs next, that engineering makes and reports without asking you; (2) an action your rules hold, where the hold names the rule and the permitted way forward and a fresh session can continue the permitted work; (3) the independent review of proposed work before it is built and of the implemented result before integration: who may clear each, what they must read, what happens to a finding, and that neither a cleared review nor technical approval is your acceptance. Reading the text this way shows what the documents say; whether anyone behaves this way, whether it benefits you and whether you accept it are separate questions answered only by real work and your own decision.
