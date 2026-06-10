# Writing a book

1. Create a folder: `src/books/<book-slug>/`
2. Add a `book.js` with the book's metadata:

```js
export default {
  id: "my-book-slug",          // becomes the URL: /#/books/my-book-slug
  title: "My Book Title",
  subtitle: "One-paragraph hook shown on the card and overview page.",
  author: "Sandip Sonawane",
  publishDate: "June 2026",
  tags: "AI / LLM",
  description: "Longer back-cover description for the overview page.",
  audience: "Optional one-liner about who the book is for.",
};
```

3. Add one `chapter<N>.mdx` per chapter, with frontmatter:

```mdx
---
chapter: 1
title: "Chapter Title"
description: "One-line summary shown in the table of contents."
sections:
  - "A section heading"
  - "Another section heading"
---

#### A section heading

Plain markdown, same as blog posts (see src/blogs/README.md).

#### Another section heading
```

The `sections` list powers the expandable outline in the chapter reader's
sidebar: each entry must exactly match a `####` heading's text, and clicking
it scrolls to that section (navigating across chapters when needed).

That's it — books and chapters are auto-discovered by `src/books/index.js`;
no registration needed. Chapters are sorted by their `chapter` number.

Notes:

- **Math is supported** via remark-math + KaTeX. Use `$$...$$` for inline
  math inside a sentence, and a `$$` block on its own lines for display
  math. Single `$` is plain text (so prices don't break).
- Interactive components live in `<book-slug>/components/` and are imported
  at the top of a chapter like any MDX import. Wrap demos in the shared
  `DemoCard` for consistent styling.
- The chapter reader (`src/pages/BookChapter.jsx`) provides the sidebar
  table of contents and prev/next navigation automatically.
