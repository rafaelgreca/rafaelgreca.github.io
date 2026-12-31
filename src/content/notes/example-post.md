---
title: Example post
description: One sentence that appears under the title in the notes list.
date: 2027-01-01
draft: true
---

This file shows how a note is written. It is a draft, so it only appears when you run
`pnpm dev`, and never on the live site. To publish your first note, copy this file, give it a
new name (the file name becomes the URL, e.g. `my-first-note.md` → `/notes/my-first-note/`),
change the frontmatter above and remove `draft: true` — or delete this file.

## Headings, lists and links

- Write plain [Markdown](https://www.markdownguide.org/basic-syntax/).
- Images can go in `public/notes/` and be linked as `/notes/image.png`.

## Code

```python
import torch

model = torch.nn.Linear(16, 2)
print(model(torch.randn(4, 16)).shape)
```
