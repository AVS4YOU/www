---
name: skill-retro
description: After a task on www.avs4you.com done with a skill, or after a review round, find what a skill, its script, a rule in .claude/rules or CLAUDE.md got wrong or left out, check each finding against the current files, and propose the exact edit (before and after) in the one right place; apply only the items the person approves, as their own commit, then check the skills. Use when asked, in any language, e.g. "what should we fix in the skills after this task", "apply this run to the skills", "the skill told me the wrong file", "go through these remarks about the instructions", "update the rules after this", "что поправить в скилах после этой задачи", "внеси выводы в инструкции", "скил ошибся, поправь его", "разбери замечания к правилам". Not for the site change itself, and not for writing a new skill from nothing.
argument-hint: "[<skill>] [<remarks>]"
---

# Skill retro: from what went wrong to an edit of the instructions

The skills in `.claude/skills/`, the rules in `.claude/rules/` and `CLAUDE.md` get better only from
real runs. This skill turns a run into small, checked edits. Two rules throughout:

- **Only what happened**: every finding has a place in the session or in a list of remarks.
- **Nothing is edited before the person says yes to that item.** Reading and reproducing are free.

## 1. Collect the findings

From the conversation (or the remarks the person pastes, item by item, none dropped). A finding is:

- the person corrected or redid something (quote the message);
- a step took several tries because a skill gave no path, command or order;
- a script failed, or reported "OK" or "clean" about something it had not checked;
- a skill, rule or `CLAUDE.md` named a file, command, number or fact that is not true any more;
- two of them said different things;
- `review-branch` reported a finding that turned out wrong, or missed one a person found.

Not a finding: the task was hard, a network error that a retry cleared, a choice the person made
for this task only.

## 2. Check each one

Read the current file first; it may be fixed already, or the remark may be wrong. Verdicts:

| Verdict | Evidence |
|---|---|
| CONFIRMED | the command and its output, or `file:line` |
| NOT CONFIRMED | the same, and why it does not hold |
| NOT CHECKED | what would check it (a live site, a person, the build server) |

Reproduce a script problem with the smallest input, in a scratch copy outside the repository
(`git clone --no-checkout` into the scratchpad, a sparse checkout of the folders needed), never on
the working tree. Most scripts here take a path option for that (`--client` of `locale-keys.js` and
`release.js`, `--repo` and `--head` of `review-branch.js`). Only CONFIRMED findings get an edit.

## 3. Choose the one place

| Cause | Where the edit goes |
|---|---|
| A script fails or reports what it did not check | the script; in `SKILL.md` only what the reader must now do differently |
| The same manual step came up more than once | a script or an option of an existing one (`locale-keys.js`, `check-i18n.js`); never a second script doing the same |
| A step of a skill is wrong, missing or out of order | that skill's `SKILL.md` |
| The skill was not picked, or picked for the wrong request | its `description` (trigger phrases in English and Russian, as the others have) |
| It holds for every change of those files, whichever skill runs | the rule in `.claude/rules/` whose `paths:` cover them |
| It holds for every session (a command, a branch, a fact of the site) | `CLAUDE.md`, briefly; the detail stays in the rule or skill it points to |
| A fact about one person or one machine | not the repository: memory or the person's notes |

One finding, one place. If the same statement is in several files, grep for it
(`grep -rn "<words>" CLAUDE.md .claude`) and fix it where it belongs, replacing the copies with a
reference (`no-duplicates.md` holds for instructions too).

## 4. Draft the edit

- The smallest change that would have prevented the finding, as before and after.
- The instruction and its reason, not the story of the run; a commit hash or date only where it is
  the evidence the reader needs (as the skills cite `5efebac0` for an example).
- Replace wrong text; do not append a correction below it.
- English, like every committed file. Descriptions stay under 1024 characters, with no `": "` (it
  breaks the frontmatter); `SKILL.md` under 500 lines.
- A script edit keeps its options and output that other skills rely on
  (`grep -rn "<script name>" .claude CLAUDE.md`), and keeps Node 12 to 24 and no dependencies.
- Never weaken a check (a warning instead of an error, a threshold raised) without saying so in
  the item.

## 5. Report and wait

In the person's language:

```
Findings: <n> (<c> confirmed, <x> not confirmed, <y> not checked)

1. CONFIRMED  <what went wrong, one line>
   Source:   <the person's words | remark N | step of the run>
   Evidence: <command and output | file:line>
   Edit:     <file>
   Before:   <the lines as they are>
   After:    <the lines as proposed>
```

Confirmed first, by what a repeat would cost. Then ask which items to apply.

## 6. Apply, check, commit

1. Apply the approved items only.
2. `node .claude/skills/skill-retro/scripts/check-skills.js` from the repository root: frontmatter,
   name, description, line count, the files, skill sections (`` `edit-text` section 3 ``), rules
   and `CLAUDE.md` headings a skill refers to, and `node --check` of every script. Fix an error
   before reporting; report a warning that was there before.
3. For a script edit, run the reproduction of section 2 again (it must now give the right result)
   and the normal case.
4. Commit only the retro files, separately from any site change (`git-commits.md`):
   `docs: <skill> skill <what it now says>` for texts, `fix: <what the script no longer gets
   wrong>` for a script. No `Client/Changelog.md` line: a visitor sees nothing. Do not push.
