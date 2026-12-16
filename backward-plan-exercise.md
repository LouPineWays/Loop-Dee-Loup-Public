# Level 1: Backward-plan one decision

Before you ask an AI to build something, work out what you actually want, what has to be true for you to get it, and which path gets you there. This takes about 20 to 30 minutes, longer for a hard decision. You need a real engineering decision you are facing and either any AI chat or a page of paper. Nothing to install.

You do the thinking. The AI helps you do it honestly.

## What a finished backward plan contains

The seven steps below are a checklist of what you end up with, not a script to march through in order. Real thinking goes back and forth. Start wherever you are clearest. When something you learn in one step changes an earlier answer (an option reveals a constraint you had not noticed, a missing prerequisite shows the outcome was vague), go back and correct the earlier step, and say so. A plan is done when every step holds together, not when you have visited each once.

1. **The outcome.** Who benefits, and what is different for them when this is done? Say it as a result you could observe, not as a task. "Finance has the report by 07:00 every morning" is an outcome. "Rewrite the exporter" is a solution.
2. **What must survive, and what binds you.** What already works and would hurt to lose? And which constraints really bind: there may be one or several (budget, deadline, a system you cannot touch, a rule you cannot break, a fact such as when data becomes available). List each, and note whether it is firm or only a preference.
3. **Work backward from the outcome.** Ask: for the outcome to be true, what must be true immediately before it? And before that? Keep going until you reach something that is already true today or something you can change. Mark each link in the chain:
   - *necessary*: the outcome fails without it;
   - *enabling*: it makes the later links possible, cheaper or knowable (a measurement, access, data being complete);
   - *one way of doing it*: a solution in disguise. Test it by asking whether the outcome could still happen another way without it.

   The chain can branch, and a constraint from step 2 may reappear as a link; both are fine. If you do not know whether a link holds, mark it *unknown*: looking at it is an enabling step that comes before choosing a path.

   What you end up with is the gap between today and the outcome, and the links that you must understand before you can choose anything. If you cannot say whether a link holds because you lack data, say what you would need to look at; that is your first step.
4. **Every path across the gap.** List them all, always including **do nothing** and **reuse or adjust what already exists**, not only the new-build ideas. For each: which links it covers, which it leaves open, what it costs (time, money, risk, your attention), and what it puts at risk from step 2.
5. **Choose by the value of the whole path.** Compare each path on the whole way from here to the outcome, not on its first step or its price today. Count verification and likely rework. Count what it keeps or loses from step 2. Count what it makes easier or harder afterwards: a path that also leaves you with a measurement, a reusable part or a proven baseline is worth more than one that only closes the gap once. The cheapest first step is not always the cheapest path. Defend your choice in two sentences. If you cannot, go back to step 3 or 4.
6. **How you will know, and when you will stop.** Name one check you can observe that shows the outcome happened (not "the tests pass" unless passing tests is the outcome). Passing that check, or an AI telling you it looks right, is evidence. Whether it is good enough is still your call. Name a stop condition: the point at which you will stop and reconsider instead of pushing on. If you cannot observe the check yet because you lack data, the decision is provisional until you have seen it. If nobody has set a target (for example how much better is "fixed"), propose one, mark it as your suggestion, and get it confirmed by whoever owns the outcome.
7. **What stays yours.** Within what is permissible, list the decisions you will not hand over (spending, deleting, deploying, anything you cannot undo, whether the result is good enough). Also reserve any change to the outcome, the constraints or the scope. Routine choices inside the path you picked can be left to whoever or whatever does the work, without asking you each time. Ownership of a decision never lifts a limit: safety, the law, security, privacy, permissions you do not hold and other binding restrictions are not yours to waive, and a plan that needs one of them to be broken is not a path, however much you prefer it. Disagreements over permissible choices are ordinary; those limits are not open to debate.

## Using an AI chat to do it with you

Paste this and answer its questions. It should ask one at a time.

```
Help me backward-plan an engineering decision before anything is built. We are working backward from the outcome I want, so do not recommend a solution until we have the outcome, my constraints, and a backward chain of what must be true. If I mention a solution early, note it and treat it later as one path among others.
Ask me ONE question at a time and wait for my answer. Cover, in whatever order the conversation needs (the numbers are the exercise's steps, not a sequence):
1. The outcome I want, who benefits, and what I could observe that shows it happened.
2. What already works that must survive, and every constraint that really binds (there may be several; ask which are firm).
3. The backward chain: for the outcome to be true, what must be true immediately before it, and before that, until we reach what is true today. Help me mark each link as necessary, enabling, or merely one way of doing it, and ask what I do not yet know that I would need to look at.
4. Every remaining path across the gap, always including "do nothing" and "reuse or adjust what exists". For each: which links it covers, what it costs, and what it risks from step 2. Ask me about paths I may have missed.
Go back to an earlier answer whenever something I say changes it, and tell me when you do.
Then: compare the paths by the value of the whole way to the outcome (verification, rework, what each keeps or loses, what it leaves me able to do next), not by how easy the first step is. Recommend one and justify it in two sentences. Challenge any assumption of mine that is not actually needed for the outcome. Do not accept a solution I already like just because I like it, but once you have objected and I have heard you, my decision stands among the options that are permissible. That does not extend to anything unsafe, illegal, a breach of security or privacy, or something I am not authorized to do or that breaks a binding limit: do not help plan or carry those out whatever I prefer; say plainly why and offer a permissible way to reach the outcome.
Then: name one observable check and a stop condition. Then ask which decisions I want to keep for myself.
Finish with a one-page summary I can keep: outcome, what must survive and my constraints, the backward chain, paths compared, choice and why, check, stop condition, my reserved decisions. Mark anything that is your suggestion rather than my answer.
```

## A worked example (invented, to show the shape)

Dana maintains a small script that exports invoices to a CSV every night for the finance team. It used to take 40 minutes. Now it takes six hours, starts at 02:00 (a time chosen when it was quick) and finance needs the file by 07:00. Her first thought was to ask an AI to "rewrite the exporter in a faster language."

1. **Outcome.** Finance has the correct file by 07:00 every morning.
2. **Must survive and what binds.** The output has matched finance's own checks for three years, byte for byte, and they rely on it. Two binding constraints: no new servers or services (her team cannot get any approved this quarter), and the nightly close that makes the day's data complete finishes at 22:00, so the job cannot usefully start before then.
3. **Backward chain.**
   - The file is correct at 07:00. *Necessary.*
   - So it is finished by about 05:00, leaving two hours of margin. *Necessary* (without margin, one hiccup misses the deadline).
   - So start time plus run time is at most 05:00. With the earliest start at 22:00, that means a run of up to seven hours; at the current 02:00 start, a run of up to three hours. *Necessary.*
   - So either the start moves earlier, or the run gets shorter, or both. These are two ways of doing it, not requirements.
   - Moving the start earlier is only safe if the run time stays under about seven hours and the database is quiet then. Nobody knows either yet, because the run went from 40 minutes to six hours and may still be growing. *Enabling:* finding out why it slowed down and whether it is still slowing.
   - Whatever changes, the output must still match finance's file. *Necessary:* a way to compare new output with the old, run against the same day's data.
4. **Paths.**
   - *Do nothing:* the file arrives at about 08:00. Fails the outcome.
   - *Rewrite in another language:* weeks of work, new code with no three-year record, and the slow part may not be the language. Covers the shorter run only if the guess about the cause is right; leaves the comparison and the unknown growth open.
   - *Start the job earlier (22:00):* nearly free and reversible. Covers the start link, leaves run-time growth and database load unknown.
   - *Find out why it slowed down and fix that:* the script reads one table that has grown a lot, and a missing index is plausible. Covers the enabling link, shortens the run, and reuses all the proven code.
   - *Export only the rows that changed:* shortens the run, but changes what the script does and needs a full reconciliation against the old output.
5. **Choice, by whole path.** Measure where the six hours go first, since that is the one enabling link everything else depends on. If one slow query is the cause, fix it and also move the start earlier: the whole path is an hour of investigation, one change and one comparison run, it keeps three years of verified output, and it leaves her with a measured baseline she can check when it slows again. Starting earlier alone would get tomorrow's file but would leave her not knowing whether it keeps working next month. A rewrite costs the most and carries the most risk to step 2.
6. **Check and stop.** Check: run it from a 22:00 start against yesterday's data and confirm it finishes before 05:00 with output identical to the current file. Stop and reconsider the changed-rows option if the measured fix does not bring the run comfortably under seven hours.
7. **Stays hers.** Any change to the production database schema or its indexes needs her approval. Everything about how she investigates the slow query can be left to whoever is helping.

What she avoided: asking for a rewrite and then discovering that finance's file changed. This example is made up. It shows how the steps fit together. It is not evidence that the method works.

## What you now have

A decision you can defend, the chain of what has to be true for it to work, and a way to tell whether it did. You can stop here. If you want to carry this thinking into your project's standing instructions, level 2 in `README.md` does that. You do not need it to have benefited from this one.
