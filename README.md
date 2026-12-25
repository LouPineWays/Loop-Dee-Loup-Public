[**Get Started**](#get-started) · [**Documentation**](#documentation) · [**See it in Action**](#see-it-in-action)

# Loop-Dee-Loup

**Build more. Spend Less.**

An opinionated, open-source methodology for engineering with AI.

Loop-Dee-Loup (*loop dee loo*, or LDL in a hurry) is about getting AI to build what you actually want, rather than what it thinks you want, while saving you time and tokens.

Use it in an AI conversation, adapt it to your own projects, or try the experimental engineering tools in this repository.

You don't have to adopt the whole thing. Take what works for you. Leave what doesn't.

## Why I built it

AI can write code quickly, and make junk just as fast.

Long coding-agent sessions get more and more expensive with every step. The context keeps growing and growing, and every bit weighs the agent down. Think of it as needing to read your entire library every time you want to write a page.

Sometimes it 'saves' tokens by throwing the context in a trash compactor, mangling what it thinks it should remember, and running with a misunderstanding of a misunderstanding of a misunderstanding.

Review can become its own little tennis match: find a problem, fix it, ask again, “You missed a spot,” repeat until you can't stand to look at your clean-ish code.

I built LDL to make the agent just FULLY (I'm being nice) do it, already. But I was taking on something bigger than wrangling context.

How do you get AI to understand what you want it to do, figure out how to do it, do it, make sure it did it, and do it right next time without turning you into a techno babysitter?

Loop-Dee-Loup is my answer. It could be yours, too.

## Who this is for

LDL is for people who want:

- More verified work from their AI subscriptions.
- Less time babysitting agents and repeating instructions.
- AI that builds what they want.
- Fresh sessions without lost progress.
- Independent review instead of taking an agent's word for it.
- Tools and knowledge they can reuse across projects.
- An engineering methodology they can make their own.

If you're looking for a magic prompt that guarantees perfect code or makes all your decisions for you, this isn't it. No one's found that Holy Grail of vibe-coding.

## What has actually been proven?

LDL came out of real software development, and I use it in my own projects.

WordBurner was my first LDL dogfooding project. LDL itself is also developed using LDL.

I'm even using it to make YouTube videos about LDL. Yes, it's all very circular. You might even say it's a Loop-Dee-Loup.

I currently use LDL in two private engineering projects. Internal versions have been used with both Codex and Claude Code.

Here's some of what we've actually done:

- Taken real engineering work through planning, implementation, review and integration.
- Had separate AI reviewers catch defects and had engineering correct them before integration.
- Continued engineering work across fresh sessions using recorded plans, decisions and verification evidence.
- Turned recurring engineering problems into reusable tools, procedures and checks.

Separate AI evaluators have also exercised the methodology, and a release candidate has completed a bounded engineering lifecycle across three fresh Claude Code sessions.

But something working for me doesn't prove it'll work for everybody else.

The public tooling is experimental. My experience with internal versions does not establish compatibility with every coding agent or with every environment.

Here's what hasn't been established:

- General compatibility across all coding agents.
- Perfectly reliable autonomous execution across sessions.
- Quantified savings in time or tokens.
- That anyone benefits from or even likes it (except me, of course!)

Independent AI review helps, but two models can share the same blind spots.

Read [EVIDENCE.md](EVIDENCE.md) for what we've tested and [SUPPORT.md](SUPPORT.md) for compatibility and limitations.

I would rather tell you what I haven't proven than have you discover it the hard way.

## Start at the end

Suppose you ask an AI to build a feature.

Yes, it will build *A* feature. Will it be what you want? Go ahead, roll the dice, if you're feeling lucky, and try not to crap out.

LDL starts with the desired outcome and works backward.

I call this a **Bellman Backup**, from Richard Bellman's principle of optimality.

Yes, I know it's a mathematical formula, not a qualitative methodology, you pedant. I'm borrowing the cool idea to make a point.

Rather than asking what we should do next, we ask what we want when we're done.

Then we work backward step by step until we get to where we are and what we can do right now.

If it gets more twisted than a pretzel, time for another Bellman Backup to straighten it out.

We weigh each step by what it contributes to the whole journey. Sometimes taking a step sideways keeps you from having to take twenty steps backward.

Sometimes the best solution is to write new software.

Sometimes it's to use software you already have.

Sometimes it's to leave it alone, for God's sake.

You can spend a few minutes figuring out what you want instead of spending a whole afternoon walking off a cliff and climbing back up to start all over again.

## Engineering with AI

LDL organizes engineering into seven nested disciplines:

- **Deterministic Processes:** Doing things without asking AI to figure them out again.
- **Prompt Engineering:** Telling the system what to do.
- **Context Engineering:** Getting the right information to the right agent at the right time.
- **Harness Engineering:** Giving agents the tools, boundaries and guidance they need.
- **Loop Engineering:** Organizing execution, verification, correction and continuation.
- **Graph Engineering:** Finding the paths between where you are and where you want to be.
- **Semantic Engineering:** (My idea!) Working with you to figure out what you want and making sure the work serves that purpose.

These aren't seven agents, seven mandatory meetings or seven things you have to install.

Each discipline contains the ones before it.

If a script can solve a problem, why pay an AI to solve it every single time? (You'd be surprised how many professionals can't answer this question. Don't be one of them. I'm begging you.)

## You are the founder

I use the term *founder* throughout LDL.

That's you.

You don't need a company, employees, a venture capitalist or a particularly impressive LinkedIn profile. Even someone like me can use it!

You decide what's worth doing, what matters, what must be preserved and whether the result is good enough.

Your AI should challenge your assumptions, offer alternatives and ask questions that matter. It should not shove in its own objectives over yours.

This is what LDL calls **Semantic Fidelity**.

We don't make the AI agree with everything you say. That makes for a boring dinner. But we make sure that, even when it disagrees with you, it's still working toward something you value.

## How the loop works

Here's how the LDL workflow is designed to work:

1. Discuss what you want.
2. Develop a plan that respects your requirements and constraints.
3. Review and authorize the plan.
4. Let engineering do the work.
5. Have someone who didn't do the work review it. Fix the problems.
6. Review the result against what you wanted before authorizing integration.
7. Preserve the work, evidence and anything left to do for future sessions.

Easy.

You make the big decisions, boss. The AI figures out the rest.

You shouldn't have to tell it to run its own tests, fix its mistakes, recite its own documentation, remind it what it was doing 5 minutes ago or read it a bedtime story. Just let it rip.

## Sessions are disposable. Work isn't.

GitHub is LDL's shared memory. Your chat history isn't.

Issues describe the work. Repository documents preserve requirements and decisions. Pull requests and verification records show what happened.

A fresh session should pick up where another one left off without making you explain everything again.

And if you want to keep working in the same session, go ahead.

LDL treats continuity as a requirement. The harness governs actions, not sessions.

When an agent hits a roadblock, it should find a way forward within its authority instead of stopping dead in its tracks and telling you you're wrong.

## Intelligence should accumulate

Imagine hiring a brilliant employee with the memory of a goldfish.

Imagine paying them each morning to remember what they were doing yesterday.

Does that sound like something you want to spend money on? (If it does, I'm in the job market!)

LDL keeps what its agents need to remember in GitHub.

Sometimes that's documentation. Sometimes it's a skill. Sometimes it's a script that eliminates the need to think through the problem again.

It builds a toolbox that gets more useful as it works.

Use intelligence to discover. Use tools to do it fast and cheap again. Use intelligence when there's something new to figure out.

## Principles

LDL has a set of principles I use to judge engineering decisions and improvements. Get ready to scroll, there's a lot of 'em.

- **Semantic Fidelity:** Build what the founder values.
- **JuFDIA (Just FULLY Do It Already):** Make progress toward the goal. Don't invent reasons to stop. Yes, FULLY. F... U... and the rest.
- **Continuity:** Preserve work, authority and context across sessions.
- **Context Sufficiency:** Give agents what they need, when they need it.
- **Proportional Intervention:** Intervene only as much as necessary.
- **Verification:** Show that it works. Don't just say it does.
- **Autonomy:** Let engineering handle engineering.
- **Cumulative Intelligence:** Keep what you've learned and reuse it.
- **Economy:** Don't waste time, tokens, money or human attention.
- **Simplicity:** Complexity has to earn its existence.
- **Portability:** Don't tie yourself to a model, provider or environment without a good reason.
- **Continuous Improvement:** Learn from mistakes and improve how you work.

Semantic Fidelity governs the rest. None of these principles gives an agent permission to ignore safety, security, privacy, authorization or resource limits. (Don't even try doing something naughty with my LDL, you rascal.)

## Continuous improvement

LDL is meant to improve the way it works.

Mistakes, wasted tokens, unnecessary interruptions and repeated work tell us where we can do better.

Instead of interrupting you every time something goes wrong, LDL uses telemetry and session post-mortems to collect information for review.

Not every mistake deserves a new tool. Not every inconvenience deserves a new rule. Not every interesting idea deserves a GitHub Issue.

Improvements should make engineering better, not more elaborate.

I'm still working on the more advanced diagnostics.

## See it in Action

- [I Built a Vibecoding Methodology Twice. Round Two Made This Video.](https://www.youtube.com/watch?v=ZfZPFLedZ7o) — The story of why I discarded an engineering system that was getting real work done, how its complexity turned me into a techno babysitter, and what I changed. Includes the limitations of the rebooted system.
- [Work backward from a decision](backward-plan-exercise.md#a-worked-example-invented-to-show-the-shape). This example is fictional.
- [One small change, three fresh AI sessions](IN-ACTION.md). We asked a word counter to read from a pipe. Here's what went wrong and what worked.

## Get Started

There are three ways to use LDL. You don't have to do one before another.

### Level 1 — Try a technique

You don't need to install anything.

Take a problem and work backward from what you want using the [Bellman Backup exercise](backward-plan-exercise.md).

You can do this with an AI agent or with a piece of paper.

If that's all you take from LDL, cool.

### Level 2 — Make it yours

The [methodology documents](methodology/) explain the principles behind LDL.

The [adaptation guide](methodology-guide/your-first-bellman-backup.md) helps you write project instructions based on your own values, requirements and preferences.

You don't have to organize your business the way I organize mine. (You probably shouldn't.)

You're building your system, not impersonating me. (Really, you shouldn't.)

### Level 3 — Try the tooling

LDL includes experimental tools for putting the methodology to work in a GitHub repository.

The tools handle installation, work ownership, authorization, checkpoints, review and verification.

Start with the [installation guide](docs/INSTALL.md), then follow the [first-cycle tutorial](docs/TUTORIAL.md).

Use a scratch repository first. Review the installation, merge it into your default branch and verify that it's operational.

Once you have an Issue and a plan, starting work takes one line:

> Please work on #12

Naturally, you'll want to replace 12 with an Issue that actually exists. Unless you enjoy confusing your AI, you sick puppy.

The session-led tooling makes no model calls of its own. Your coding agent still costs whatever it normally costs. I'm not the one billing you.

LDL uses your agent's credentials and does not enforce a dollar ceiling on model usage. Mind your permissions and spending.

I work with Claude Code and Codex. The methodology isn't tied to either. Tool compatibility is still being tested.

## Documentation

- [Explore the methodology](methodology/) or [work backward from one decision](backward-plan-exercise.md).
- [Adapt the instructions to your project](methodology-guide/your-first-bellman-backup.md).
- [Install the experimental tools](docs/INSTALL.md) and [try a first cycle](docs/TUTORIAL.md).
- [See both examples](#see-it-in-action), [check the evidence](EVIDENCE.md) or [look up compatibility and support](SUPPORT.md).
- [Contribute](CONTRIBUTING.md) or [report a vulnerability privately](SECURITY.md).

## A growing methodology

LDL is meant to discover better ways of engineering with AI and preserve those discoveries so other people can use them.

If a technique works, use it.

If it doesn't, use the other ones that you like.

If you discover something better, I'd like to hear about it.

Different strokes for different folks, but LDL for me.

Now get to it. Here we go, Loop-Dee-Loup!

**Build more. Spend less.**

— Lou Pine

## License and contributions

Loop-Dee-Loup is released under the [MIT License](LICENSE).

See [CONTRIBUTING.md](CONTRIBUTING.md) for contributions and feedback, and [SECURITY.md](SECURITY.md) for reporting vulnerabilities.

A Wolfscairn project.
