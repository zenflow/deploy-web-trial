# Sundial

A tiny sky you can scrub from sunrise to sunset. The revision in the corner identifies the copy you’re looking at.

Serve only `public/`. From this directory, run `python3 -m http.server 8000 --bind 127.0.0.1 --directory public` and open [localhost](http://127.0.0.1:8000/). Run `node --test` to check the dial. No build or dependencies are needed.

This is a GitHub and Cloudflare Workers rehearsal. All files are synthetic and safe to read on GitHub. The site should return 404 for `/notes.txt` and other files outside `public/`.

## Deploy Sundial

After the setup PR lands, connect only this repository to [Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/) in the intended Cloudflare account. Check that the Worker name is unused and review the build token's permissions before connecting. The first build publishes Revision A if the baseline is unchanged.

| Setting | Value |
| --- | --- |
| Worker | `deploy-web-trial` |
| Root | Repository root |
| Production branch | `main` |
| Build command (both triggers) | `node --test` |
| Production deploy command | `npx cf deploy ./public` |
| Non-production deploy command | `npx cf previews deploy ./public` |

Use Node 24 LTS with automatic dependency installation enabled. Enable non-production builds only for trusted branch writers. Every branch push can publish a public preview before a PR exists. Direct pushes to `main` publish production too. Keep secrets and private files out of previews.

To check the upload locally, run `npm ci`, `node --test` and `npx cf deploy ./public --dry-run`. Expect only `index.html` and `dial.mjs`.

## Review a change

1. On a branch, change Revision A to B in `public/index.html`. Push and open a PR.
2. Open the Cloudflare check for the latest commit. Save its exact deployment URL. Scrub the dial from 06:00 to 18:00 and check that `/notes.txt` returns 404. Production should still show A.
3. Push Revision C. The branch URL should now show C, the saved deployment B and production A. Review the exact C deployment and confirm the check matches the PR head.
4. If the base changed, update the branch and repeat the checks. Record the current production version in Cloudflare before merging. After approval and merge, verify the active version, revision, dial and 404 on production. Retire the trial preview when finished and check its old links.

## Undo a release

For urgent recovery, open **Workers & Pages → deploy-web-trial → Deployments**. Select the known-good version recorded before release and choose **Roll back**. Confirm it receives all traffic and repeat the production checks. A first release has no previous version.

Cloudflare leaves Git unchanged. Use **Revert** on the merged GitHub PR, review the resulting preview and merge the revert before another release can restore the bug. If recovery can wait for a build, the revert PR alone is enough.
