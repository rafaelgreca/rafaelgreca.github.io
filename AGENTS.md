# rgrecav.com

Rafael Greca Vieira's portfolio: one Astro page for landing Machine Learning Engineer / Data Scientist roles in Europe and freelance projects. Keep it minimal. The home stays a single page; the only other routes are `/notes`, `/404` and `/cv.pdf`.

## Content lives in `cv.json`

- Every word on the site comes from `cv.json` (JSON Resume-style; types in `src/cv.d.ts`). Components only render it.
- Each section renders only when its data is non-empty, so adding or removing data is how a section appears or disappears. Keep that pattern for any new section.
- In work highlights, wrap a metric and what it measures in `**double asterisks**` to bold it (`**reduced false positives by 21%**`, not just `21%`). Rendered by `src/lib/highlight.ts`. That's the only markup allowed; everything else in `cv.json` stays plain text. Bold one or two phrases per bullet at most, and leave bullets without a metric unbolded.
- Only the first 3 highlights of each job are visible; the rest go behind "Show more". Their order in `cv.json` is the priority.

## Voice: keep the owner's words

The copy is Rafael's own writing and must sound like a person, not marketing. When editing text, fix grammar and context only, keep the original wording and structure, and list each change (before → after) for review. Offer bigger rewrites as suggestions and leave them unapplied.

## Design system

- Tokens (colours, fonts, radius) live in `:root` / `[data-theme="dark"]` in `src/layouts/Layout.astro`, the single source of truth. Components use the tokens, never raw colours.
- One teal accent (`--accent`, `--accent-soft`, `--accent-ink`), used only for availability, the current role, links on hover and focus.
- Fonts: IBM Plex Sans for text, IBM Plex Mono for dates, labels and section headings.
- Layout: one centred column of `--column` width (680px) with the `Section.astro` wrapper.
- Before adding a new visual pattern, reuse an existing one: chips (`.chip`), rows (Education), cards (Projects), buttons (`.btn`).
- Quality floor for every change: visible focus rings, `prefers-reduced-motion`, AA contrast in both themes, works at 390px width, and print (`window.print()` from the command palette) still gives a clean CV.
- For a full UI audit, fetch and apply https://raw.githubusercontent.com/vercel-labs/web-interface-guidelines/main/command.md

## Notes (blog)

- Posts are Markdown in `src/content/notes/` with frontmatter `title`, `description`, `date` and optional `draft: true`. `example-post.md` is a draft template.
- Drafts render only in `pnpm dev`. With no published post, `/notes` isn't generated and the home Notes section and nav link stay hidden. Publishing the first post turns all three on.

## CV PDF

`public/cv.pdf` is optional. Every "Download CV" link (nav, hero, palette) is rendered only when that file exists (`src/lib/site.ts`).

## Build and deploy

- Pushing to `main` deploys to GitHub Pages through `.github/workflows/deploy.yml` (`withastro/action`, pnpm 9.1.1, Node 24).
- Use pnpm only. `pnpm-lock.yaml` is the only lockfile.
- `pnpm-workspace.yaml` stays gitignored, because the config pnpm ≥10 writes breaks the CI's pnpm 9.
- If pnpm isn't installed globally, run it as `corepack pnpm@9.1.1 <cmd>`.
- `pnpm build` (runs `astro check`, then `astro build`) must pass before every commit.
