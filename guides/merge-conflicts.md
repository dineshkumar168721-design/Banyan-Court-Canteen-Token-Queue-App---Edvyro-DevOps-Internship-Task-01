# Merge conflict exercise

This exercise intentionally creates two local branches that change the same JSON setting differently. The script never pushes to GitHub.

## Before you start
- Commit or stash your existing work.
- Make sure your current branch is clean.
- Run the exercise from the repository root.
- Node.js 22 or newer is recommended.

## Run the lab
```bash
node tools/conflict-lab.mjs
```
The script creates `conflict/base`, `conflict/queue-fast`, and `conflict/queue-slow` local branches. It leaves you on `conflict/queue-slow`.

## Cause the conflict
```bash
git merge conflict/queue-fast
```
Git should report a conflict in `config/queue.json` because both branches changed `averageServiceSeconds`.

## Resolve it
1. Open `config/queue.json`.
2. Find the `<<<<<<<`, `=======`, and `>>>>>>>` markers.
3. Choose a sensible value and keep valid JSON. For this demo, use `180`.
4. Delete all conflict marker lines.
5. Validate the JSON:
   ```bash
   node -e "JSON.parse(require('fs').readFileSync('config/queue.json','utf8')); console.log('JSON OK')"
   ```
6. Stage and commit:
   ```bash
   git add config/queue.json
   git commit -m "Resolve queue settings merge conflict"
   ```
7. Confirm the history:
   ```bash
   git status
   git log --oneline --graph --decorate -8
   ```

## Clean up
After recording the exercise, return to `main`. The conflict branches are local practice branches; do not push them unless your instructor asks. If you need to repeat the lab, remove the local `conflict/*` branches after ensuring you have kept your resolution notes.

## README evidence
Update the conflict resolution record in the root README with the value you selected, the JSON validation result, and the real resolution commit hash.
