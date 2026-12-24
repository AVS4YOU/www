# Commits and pushes

This rule has no `paths:`: every change ends in a commit, whatever files it touches. The
changelog format is in `CLAUDE.md` ("Commits and the changelog").

## 1. No AI attribution, anywhere

The author of a commit is the person who commits it. This is the owner's rule for the
repository and it overrides any default the agent harness suggests (the project
`.claude/settings.json` also sets `attribution` to empty):

- no `Co-Authored-By: Claude ...` trailer, and no other AI co-author;
- no "Generated with Claude Code", robot emoji or link to an AI tool in commit messages, PR
  titles and descriptions, merge messages, tags or `Client/Changelog.md`;
- no wording that says or implies an AI wrote the change ("as an AI", "Claude suggested"), in
  messages or in code comments.

When you amend, squash or rebase a commit that carries such a line, remove it. The rule is about
attribution only: a message may name `CLAUDE.md` or `.claude/` when those files are what changed.

## 2. Subject line

`type: summary`, in English, at most 72 characters.

- `type`: `feat` (new or changed content or behaviour a visitor sees), `fix` (something was
  wrong), `docs` (README, changelog-only commits, these instructions), `chore` (repository
  housekeeping, versions), `build` (Node, dependencies, build setup), `refactor` (same behaviour,
  different code).
- `summary`: what changed for the site, not which file was touched; imperative or a plain
  statement, lower case first word, no trailing period. Good, from the history:
  `fix: hide Black Friday banner and wheel until next year`,
  `feat: add AVS Image Converter to download page`. Not like this (also in the history):
  `Update layout.js`, `updated versions`, `Update Changelog.md`.
- Merge commits are written by git or GitHub; leave their text as is.

## 3. Body

A blank line, then plain sentences wrapped at about 72 columns: what changed and why, and every
page and locale a visitor would see changed. A small change with an obvious reason needs no body.
Numbers and words like "all", "every", "never" in a message must be true: count before writing.

## 4. One logical change per commit

- One commit does one thing that can be reviewed and reverted on its own: a page fix, a banner
  switch, a version update. Its `Client/Changelog.md` lines, locale keys in all 12 files and
  images go into the same commit as the code that needs them.
- Two unrelated fixes are two commits, even in the same file. A formatting or clean-up change of
  code you did not otherwise need to touch is its own commit, or is left out.
- Stage only the files of the change (`git add <paths>`, not `git add -A`), and look at
  `git diff --cached` before committing.

## 5. What never goes into a commit

- Build output and caches: `Client/out/`, `Client/.next/`, `Client/generated/`, `Client/.cache/`,
  `Client/public`, `Client/storybook-static/`, the routes in `Client/pages/` (all but `_app.js` and
  `_document.js`), `node_modules/`, `Server/bin/`,
  `Server/obj/`, `Server/Release/`, `Server/packages/`, `.vs/`. They are in `.gitignore`; never
  force-add them (the server's build output and packages were tracked until December 2026).
- Secrets: passwords, API keys, tokens, SMTP credentials, the reCAPTCHA private key, AWS keys.
  The values in `Server/AppSettings.config` are placeholders and stay placeholders
  (`deploy-and-server.md`), also after you tried real ones in a local run. If you see a real secret in a diff, stop and tell the person.
- Lock and environment changes nobody asked for: `Client/package-lock.json`,
  `Client/.nvmrc`; a `yarn.lock` never.
- Local editor files: `.idea/`, `*.user`, `*.suo`, `.DS_Store`.

## 6. Push, merge, branches

- **No push without a request in this conversation**, and never to `test.new`, `test.teststatic`
  or `production.avs4you`: a push there deploys the site at once.
- No `git push --force`, no rewriting of pushed history, no `--no-verify`.
- Work in the branch that is checked out. Do not create, switch, rename or delete a branch, and
  do not merge, without the person's yes for that step.
- When the request says how to commit ("one commit per fix"), commit that way and list the
  subjects in the report; any other commit (an extra one, an amend) is shown to the person first.
