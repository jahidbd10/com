# Combo Editor
Photo, CV and PDF tools. Current state: Phase 1 (foundation). See docs/ARCHITECTURE.md.

## Run locally (Node 24 recommended)
    npm install
    npm run dev

## GitHub
    git init -b main && git add . && git commit -m "Phase 1: foundation"
    git remote add origin <your-repo-url> && git push -u origin main
Commit package-lock.json. Work on feature branches and merge into main.

## Auto-deploy on Cloudflare
Workers & Pages > Create > import the GitHub repository.
Worker name: combo-editor. Build: `npm run build`. Deploy: `npx wrangler deploy`.
Each push to main then deploys. Add a custom domain under the Worker's Domains settings,
and set the same domain as `site` in astro.config.mjs.
