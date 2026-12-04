# Atlas Study Command Center

The Next.js application is in [`atlas/`](./atlas/). `Command Center.html` is the original standalone prototype.

## GitHub Pages deployment

Pushing to `main` builds and deploys the static version from `atlas/` with GitHub Actions. In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**.

GitHub Pages cannot run the Next.js API routes. The Pages build therefore:

- saves task progress and personal calendar events in the current browser's local storage; data does not sync to other devices or browsers;
- disables the voice assistant, which requires a server and a private OpenAI API key;
- excludes the API routes from the exported site while preserving them in the source for local/server deployment.

To run the full application locally, follow [`atlas/README.md`](./atlas/README.md). Never commit `.env.local` or `.data/`; they contain private credentials and local data.
