# Ananyaa Wrapped

Story-style portfolio for Ananyaa Nanavala.

## Run locally

```bash
npm install
npm run dev
```

Open the URL Vite prints, usually http://127.0.0.1:5173.

## Build

```bash
npm run build
```

The static site is written to `dist/`.

## Deploy on Netlify

From this directory:

```bash
netlify login
netlify deploy --prod
```

When the CLI asks for a publish directory, enter `dist`. The build command is `npm run build`. `netlify.toml` already sets both.

To connect the GitHub repository instead of deploying a local folder:

1. In Netlify, choose **Add new site** → **Import an existing project**.
2. Authorize GitHub and select `ananyaananavala/ananyaa-wrapped`.
3. Build command: `npm run build`.
4. Publish directory: `dist`.
5. Deploy. Later pushes to `main` use those same settings.
