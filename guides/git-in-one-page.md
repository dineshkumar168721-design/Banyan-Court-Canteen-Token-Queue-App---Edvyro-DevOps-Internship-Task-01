# Git in one page

## One-time setup
Install Git, then set your author details in a terminal:
```bash
git config --global user.name "Your Name"
git config --global user.email "your-verified-email@example.com"
```
Use the same email you want associated with your commits. Do not paste passwords or tokens into commands or files.

## Start from the project folder
```bash
git init
git add .
git commit -m "Initialise canteen queue project"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/edvyro-canteen-queue.git
git push -u origin main
```
If you already created the GitHub repository with a README, first clone it and copy these project files into the cloned folder, then commit and push. Do not run `git init` inside an existing clone.

## Daily feature workflow
```bash
git switch main
git pull
git switch -c feature/short-description
# edit files
git status
git add path/to/changed-file
git commit -m "Describe the change"
git push -u origin feature/short-description
```
Then open a pull request on GitHub.

## Useful commands
```bash
git status
git branch
git log --oneline --graph --decorate --all
git diff
git diff --staged
```

## Safe undo
- Unstage a file: `git restore --staged FILE`
- Discard uncommitted edits: `git restore FILE` (permanent for those edits)
- Create a new commit that reverses a commit: `git revert COMMIT_HASH`

Avoid `git reset --hard` while learning; it can discard work.

## Git messages
- `nothing to commit, working tree clean`: no uncommitted changes.
- `Your branch is ahead`: local commits have not been pushed.
- `rejected`: fetch/pull and inspect before retrying; do not force-push to protected `main`.
