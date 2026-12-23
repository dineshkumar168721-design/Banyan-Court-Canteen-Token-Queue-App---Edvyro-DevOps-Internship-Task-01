# Protect `main`

1. Open the GitHub repository and choose **Settings**.
2. Open **Rules → Rulesets** (GitHub may show slightly different labels).
3. Create a **New branch ruleset** named `protect-main`.
4. Set enforcement to **Active**.
5. Target the default branch or explicitly include `main`.
6. Enable **Require a pull request before merging**.
7. For a solo learner, do not require an approval count that cannot be met. If a genuine teammate is available, you may require one approval.
8. Save the ruleset.

## Verify it
Check the ruleset is active and targets `main`. If permitted by your repository settings, attempt a harmless direct push from a test branch targeting `main` only after understanding the command; the protection should reject it. Do not disable the ruleset to bypass the exercise.
