# Sundial

A tiny sky you can scrub from sunrise to sunset. The revision in the corner identifies the copy you’re looking at.

Serve only `public/`. From this directory, run `python3 -m http.server 8000 --bind 127.0.0.1 --directory public` and open [localhost](http://127.0.0.1:8000/). Run `node --test` to check the dial. No build or dependencies are needed.

This is a GitHub and Cloudflare Workers rehearsal. All files are synthetic and safe to read on GitHub. The site should return 404 for `/notes.txt` and other files outside `public/`.

## Deployment

[Deploy Sundial](.github/workflows/deploy.yml) runs the dial tests and defaults to a dry run. For an approved live trial, complete both steps.

1. Follow [Deploy Web’s setup guide](https://github.com/zenflow/deploy-web/blob/stable/skills/deploy-web/references/workers.md#connect-once) for `deploy-web-trial`, including the two [Actions secrets](https://github.com/zenflow/deploy-web-trial/settings/secrets/actions). Keep Workers Builds off.
2. Add `SUNDIAL_WORKER_HOST` as a [repository variable](https://github.com/zenflow/deploy-web-trial/settings/variables/actions). Use `deploy-web-trial.<your-subdomain>.workers.dev` without a scheme or path.

This enables public PR previews and production releases on every push to `main`. Keep the variable set until all previews are retired. See [review and rollback](https://github.com/zenflow/deploy-web/blob/stable/skills/deploy-web/references/workers.md#review-and-release).
