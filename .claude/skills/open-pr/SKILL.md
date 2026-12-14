---
name: open-pr
description: Run all checks, commit, push and open a pull request for an issue.
argument-hint: "[issue number]"
disable-model-invocation: true
---

# Open the pull request for issue #$ARGUMENTS

1. **Branch:** check the current branch. If it is `main`, stop and tell the user.
2. **Context:** read the issue with `gh issue view $ARGUMENTS`, the plan in `docs/plans/` whose name starts with `$ARGUMENTS-`, and the Commands section of `CLAUDE.md`.
3. **Checks:** run all checks from the Commands section. If one fails, stop and report its output. Do not open the pull request.
4. **Commit:** commit in small steps, one logical change per commit, with a clear message. Stage files by name. Leave out files that do not belong to this issue, and tell the user about them.
5. **Push** the branch.
6. **Pull request:** create it with `gh pr create` against `main`. The body has:
   - `Closes #$ARGUMENTS`
   - **Summary:** what changed and why.
   - **How I tested:** only the commands and manual steps that were really run, with their results.
   - **Acceptance criteria:** every criterion of the issue as a checklist.

Claim nothing you did not check. Tick a criterion only if a passing test or a check you ran proves it. Leave the others unticked and say what is still to be checked, for example by hand in the browser.

End with the link to the pull request. Do not merge it.
