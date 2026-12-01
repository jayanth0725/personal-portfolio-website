# Jayanth Raveendra — Portfolio

My personal portfolio site built with Next.js, TypeScript, and Tailwind CSS, and deployed on Vercel.

**[Live Site](https://jayanth0725-personal-portfolio.vercel.app)**

## What's Inside

- **Projects:** Pulls repositories tagged with `portfolio` from my GitHub account (`jayanth0725`) and team organization (`team-zero-latency`) during the build.
- **Scheduled Updates:** A GitHub Actions workflow (`23 1 1,15 * *`) triggers a Vercel deploy hook twice a month so project data stays fresh without committing generated files back into the repo.
- **Contact Form:** Uses Web3Forms with basic validation and local draft saving in the browser.

## Running Locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

To check types, lint, and production build locally:

```bash
npx tsc --noEmit
npm run lint
npm run build
```

## Environment Variables

| Variable | Where It's Used | Notes |
| --- | --- | --- |
| `GITHUB_TOKEN` | Build time | Optional; raises GitHub API rate limits during builds |
| `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` | Contact form | Optional; Web3Forms access key for form submissions |
| `VERCEL_DEPLOY_HOOK_URL` | GitHub Actions secret | Triggers a Vercel rebuild on schedule or manual run |