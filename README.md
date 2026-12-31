# rgrecav.com

Source for [rgrecav.com](https://rgrecav.com), my personal portfolio, built with [Astro](https://astro.build).

## Editing content

Everything on the page comes from [`cv.json`](./cv.json):

| What | Where in `cv.json` |
| --- | --- |
| Name, title, photo, summary, availability banner | `basics` |
| Work experience | `work` (the first 3 `highlights` per job are visible; the rest go behind "Show more". Wrap a metric and its context in `**…**` to bold it) |
| Skills, languages, certifications | `skills`, `languages`, `certificates` |
| Projects and publications | `projects`, `publications` |

A section disappears when its list is empty. Field types are in [`src/cv.d.ts`](./src/cv.d.ts), and `pnpm build` fails if `cv.json` doesn't match them.

- **CV download:** put the file at `public/cv.pdf` and the "Download CV" buttons appear automatically.
- **Link preview image:** `public/og.png` (1200×630).

## Writing a note

1. Add a Markdown file to `src/content/notes/`, e.g. `my-first-note.md`. It will live at `/notes/my-first-note/`.
2. Start it with:

   ```md
   ---
   title: My first note
   description: One sentence shown in the notes list.
   date: 2027-01-15
   ---
   ```

3. Add `draft: true` to keep a note private: drafts show up in `pnpm dev` but not on the live site.

The Notes section, the `/notes` page and the nav link appear on their own once the first non-draft note exists.

## Development

```sh
pnpm install
pnpm dev      # http://localhost:4321
pnpm build    # type-checks (astro check) and builds to dist/
```

Pushing to `main` deploys to GitHub Pages via `.github/workflows/deploy.yml`.
