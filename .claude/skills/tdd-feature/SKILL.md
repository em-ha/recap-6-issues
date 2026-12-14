---
name: tdd-feature
description: Implement an approved plan test-first, one acceptance criterion at a time.
argument-hint: "[plan file]"
disable-model-invocation: true
---

# Implement $ARGUMENTS

Read the plan in `$ARGUMENTS` and the Commands section of `CLAUDE.md`. Stop and tell the user if the plan file or the Commands section is missing, or if the current branch is not the feature branch of this plan.

## Rules

- Do only what is in the plan. If the plan is wrong or incomplete, stop and ask.
- Never change an existing test, unless the plan says so.
- Never weaken a test, lower a threshold or disable a rule to get a check green.
- Run tests with the single-run command from the Commands section, never in watch mode.

## For each acceptance criterion, one at a time

1. **Red:** write one failing test for this criterion.
2. Run it once. Check that it fails for the right reason: the behaviour is missing. A typo, a wrong import path or a broken setup is not the right reason; fix the test and run it again. If it passes right away, find out why before you go on.
3. **Green:** write the minimal code that makes it pass.
4. Run the test again until it passes.
5. **Clean up:** remove duplication and leftovers, improve names, and run the test once more.

Finish all five steps before you start the next criterion.

If the plan says a criterion is verified without a test, make the change and verify it the way the plan describes.

## At the end

Run all checks from the Commands section of `CLAUDE.md`. Fix failures that your change caused. Report anything else that fails, with its output.

Then report for each acceptance criterion which test covers it or how you verified it, the result of every check, and anything you could not verify. Do not commit or push.
