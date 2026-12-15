---
name: plan-feature
description: Plan a GitHub issue in Plan mode, then save the approved plan on a new feature branch.
argument-hint: "[issue number]"
disable-model-invocation: true
---

# Plan issue #$ARGUMENTS

Plan the issue. Do not write application code, tests or configuration.

## 1. Plan (read only)

1. Enter Plan mode, if you are not in it already.
2. If you need to leave the sandbox at anytime, ask for permission even if you are in Plan or Auto mode.
2.1. Read the issue with `gh issue view $ARGUMENTS`.
3. Explore the code that matters for this issue: the files it touches, the existing tests and the patterns to follow. Read `CLAUDE.md` if it exists.
4. Present the plan for approval, with these sections:
   - **Goal:** the value proposition in one or two sentences.
   - **Acceptance criteria and tests:** every criterion of the issue, in the order you will implement them, each with the test that covers it (test file and test name). If a criterion cannot be covered by a test, say so and say how to verify it instead.
   - **Files:** every file that is created or changed, with one line on what changes. List changes to existing tests separately, with the reason.
   - **Out of scope:** what you will not do.
   - **Open questions:** everything the issue leaves open. Write "None" if there is nothing.

If the answer to an open question would change the plan, ask it before you present the plan.

## 2. After the user approved the plan

Do exactly these three things, then stop. `<slug>` is a short kebab-case form of the issue title, without the number, for example `gallery-page`.

1. Create the branch `feature/$ARGUMENTS-<slug>` from `main`. If you are not on `main`, or tracked files have uncommitted changes, stop and tell the user instead.
2. Save the approved plan as `docs/plans/$ARGUMENTS-<slug>.md`.
3. Commit that file, and no other file.

Then tell the user the path of the plan file. Do not start the implementation.
