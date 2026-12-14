---
name: create-issue
description: Turn an idea into a GitHub issue in the format of the template issues.
argument-hint: "[your idea]"
disable-model-invocation: true
---

# Create an issue

The idea: $ARGUMENTS

1. Read two or three files in `.github/templates/` to get the format and tone. Run `gh issue list --state all` to see the existing titles and to check that the idea is not an issue already.
2. If the idea is too vague to write acceptance criteria, ask the user first.
3. Draft the issue:

   - **Title:** short, in the style of the existing titles.
   - **Body:**
     - One or two sentences that describe the feature.
     - `## Value Proposition` with **As a** ..., **I want to** ..., **so that** ...
     - `## Acceptance Criteria` as a checklist. Each criterion is one observable behaviour that can be tested.
     - `## Tasks` as a checklist of implementation steps.
     - Optionally a hint in a `<details>` block.

4. Show the full draft (title and body) and ask whether to create it. Change it until the user agrees.
5. Only after the user agreed, run `gh issue create` with exactly that title and body. Then give the user the link.
