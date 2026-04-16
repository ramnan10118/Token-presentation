# Token presentation

Interactive slide deck (Vite + React) about tokens, packets, and how LLMs read context.

## Local

```bash
npm install
npm run dev
```

## GitHub Pages

The site is built for **`/Token-presentation/`** (repo name). Live URL after deploy:

**https://ramnan10118.github.io/Token-presentation/**

### One-time setup in the repo on GitHub

1. Open **Settings → Pages**.
2. Under **Build and deployment → Source**, choose **GitHub Actions** (not “Deploy from a branch”).
3. Push to `main` (or merge a PR). The workflow **Deploy to GitHub Pages** builds and publishes `dist/`.
4. After the first successful run, the environment URL appears in the workflow run and in **Settings → Pages**.

Pushes to `main` trigger a new deploy automatically.
