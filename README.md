# Banyan Court Canteen — Token Queue

A small, accessible information page and configuration starter for a canteen token queue. This repository is also the working record for **EdVyro DevOps Task 01: Git Workflow and Branching**.

## Project goal
Help canteen visitors understand how the token queue works, what information they need, and how the canteen manages service settings.

## Run locally
This is a static site; no package installation is required.

1. Open `public/index.html` in a browser, or run a local server from the repository root:
   ```bash
   python -m http.server 8000
   ```
2. Visit `http://localhost:8000/public/`.

## Repository map
- `public/` — canteen information page and styles.
- `config/queue.json` — sample queue configuration.
- `.github/pull_request_template.md` — pull request checklist.
- `guides/` — Git workflow instructions.
- `templates/` — team agreements and release templates.
- `tools/` — safe conflict lab and repository checker.
- `backlog.md` — six small, reviewable changes.
- `CONTRIBUTING.md` — contribution rules.
- `CHANGELOG.md` — notable project changes.

## Team workflow
1. Keep `main` as the stable branch.
2. Create one branch per backlog item, for example `feature/fix-page-copy`.
3. Commit focused changes with clear messages.
4. Open a pull request with context, testing notes, and screenshots where useful.
5. Review the diff, leave a useful review comment, and merge the PR.
6. Do not push directly to `main` after protection is enabled.

## Branches and pull requests
Record the actual branch names and pull request links in `git-workflow-record.xlsx` (provided in the project pack) or in your own notes. A suggested sequence is in `backlog.md`.

## Merge conflict practice
Use the safe local exercise in `guides/merge-conflicts.md` and `tools/conflict-lab.mjs`. The script creates two local branches from the current branch and makes conflicting edits to `config/queue.json`; it does **not** push anything. Resolve the conflict, commit the resolution, and write your actual steps and result below.

### Conflict resolution record
- File with conflict: `config/queue.json`
- Why it conflicted: two branches changed the same setting to different values.
- Resolution chosen: _Complete this after performing the exercise._
- Verification performed: _Complete this after performing the exercise._
- Resolution commit: _Add the commit hash after completing the exercise._

## Release
The target practice release is `v0.1.0`. Update `CHANGELOG.md`, prepare notes using `templates/release-notes.md`, create the tag, and publish the release from GitHub after the work is merged.

## Security
Never commit passwords, access tokens, API keys, private customer data, or real contact details. Keep local secrets in `.env` (ignored by Git) and use GitHub's secure settings for secrets if a later task needs them.

## Task evidence
Before submission, ensure the public repository visibly contains:
- protected `main` branch / active ruleset;
- at least three feature branches (the pack's suggested backlog has six);
- merged pull requests with meaningful descriptions and review activity;
- a resolved merge conflict explained in this README;
- release `v0.1.0` with notes.

> Important: fill in the conflict record and links with what you actually did. Do not claim a review, merge, protection rule, or release that has not happened.
