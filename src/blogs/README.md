# Writing a new blog post

1. Create a folder: `src/blogs/blog<N>/`
2. Add `blog<N>.mdx` inside it, plus any images.
3. That's it — posts are auto-discovered; no registration needed.

Posts are written in **plain markdown**. No imports or JSX required:

```mdx
---
id: "8"                      # next number, as a string
title: "My Post Title"
subtitle: "One-sentence description shown under the title and on the card."
publishDate: "June 10, 2026"
tags: "AI / LLM"
image: cover.png             # optional title/card image, filename relative to this folder
---

#### A section heading (shows up in the Outline sidebar)

A normal paragraph with **bold**, *italics*, `inline code`, and
[links](https://example.com). Separate paragraphs with a blank line.

##### Key Takeaways:

- **First point:** details here.
- **Second point:** more details.

> A styled blockquote.

```python
print("syntax-highlighted code block")
```

| Column A | Column B |
| -------- | -------- |
| cell     | cell     |

![Caption shown under the image](./figure1.png)
```

Notes:

- Headings `#` through `######` map to the site's heading styles; `####` is the
  usual section level (h1–h4 appear in the Outline sidebar).
- Images referenced in markdown are bundled by Vite automatically and render
  centered in a card with the alt text as caption.
- The element styling lives in
  `src/components/blogs_components/customContent/mdxComponents.jsx`.
- For interactive content (collapsibles, LaTeX, scrollytelling, custom tables
  with search), you can still import and use the components in
  `src/components/blogs_components/customContent/` — markdown and JSX mix freely
  in `.mdx` files.
