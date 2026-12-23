# Releases and tags

1. Merge the completed backlog changes into `main`.
2. Update `CHANGELOG.md` with the changes included in the release.
3. Copy and complete `templates/release-notes.md`.
4. Create a tag:
   ```bash
   git switch main
   git pull
   git tag -a v0.1.0 -m "Banyan Court Canteen v0.1.0"
   git push origin v0.1.0
   ```
5. On GitHub, open **Releases → Draft a new release**, choose tag `v0.1.0`, add the release notes, and publish.

Only create the release after the work is genuinely merged and tested.
