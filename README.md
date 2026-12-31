# Sundial

A tiny sky you can scrub from sunrise to sunset. The revision in the corner identifies the copy you’re looking at.

Serve only `public/`. From this directory, run `python3 -m http.server 8000 --bind 127.0.0.1 --directory public` and open [localhost](http://127.0.0.1:8000/). Run `node --test` to check the dial. No build or dependencies are needed.

This is a GitHub and Cloudflare Workers rehearsal. All files are synthetic and safe to read on GitHub. The site should return 404 for `/notes.txt` and other files outside `public/`.

## Deployment

Once connected, Cloudflare Workers Builds runs `node --test` before publishing `public/`. Every push to `main` goes live, and other branches get public previews linked from GitHub checks. See the [Deployment guide](https://github.com/zenflow/deploy-web/blob/main/docs/deployment.md).
