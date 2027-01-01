# Release and recovery

Public endpoint https://mechanical-mastery.vercel.app/. Live before this rebuild was Git SHA `1f2f00d87ef7aaad71558ea3c99cee8f422b4b7b` at [the original deployment](https://mechanical-mastery-obkl90br5-zachary-deparles-projects.vercel.app). The GitHub integration for this exact repository builds main as production. Other existing domain aliases follow that deployment. Change no DNS records.

Verify the active project, Git metadata, root and build logs on a branch preview first. Recheck for main changes, run the release tests and compare authenticated preview to a clean browser. Advance main by fast-forward only. Verify alias, TLS, production SHA, media range requests and guest and account journeys. No force pushes.

If a regression reaches users, use [Instant Rollback](https://vercel.com/docs/instant-rollback) on this project's previous working production deployment. Validate its SHA and alias. Auto assignment stops after rollback. Only [promote](https://vercel.com/docs/deployments/promoting-a-deployment) again after verifying the corrected build. If rollback is unavailable, branch from current main, restore the tracked source tree from the recorded SHA as a new commit, test it on preview and fast-forward. Preserve any intervening unrelated edits. Retain all learner data and media when rolling application code back. Old keys mm-theme and mm-best-scores remain intact.

## Checking the hosted version

Build the revision being released. Run `node scripts/check-host.mjs --files` from the checkout to check every page in the sitemap, every lesson’s text edition, the separate reading files and the public offline shell. Set `MM_EXPECTED` to the Git commit being verified. If testing from a different checkout, set `MM_LOCAL_BUILD` to the directory containing that revision’s `dist` folder, including the trailing slash.

For the protected branch, run `node scripts/check-host.mjs` and then `node scripts/preview-smoke.mjs --account`. Supply temporary preview access only at the private prompt. Keep the link out of logs, screenshots and project files. The walkthrough uses temporary learner data, checks the same work in a second browser and removes the test account.

After the public alias points at the release, rerun both commands with `--production` and the same expected commit. Use a fresh browser for a separate signed-out check of the public site, the original `/#/tools` bookmark and playback from the release host. Compare the public status and asset responses to the candidate before announcing the change.
