// filepath: /src/books/index.js
// Auto-discovers books. A book is a folder containing a `book.js` (metadata)
// and one `chapter<N>.mdx` per chapter (frontmatter: chapter, title,
// description). See src/books/README.md.
const bookMetas = import.meta.glob("./*/book.js", { eager: true });
const chapterModules = import.meta.glob("./*/*.mdx", { eager: true });

const books = Object.entries(bookMetas).map(([path, module]) => {
  const folder = path.slice(0, path.lastIndexOf("/") + 1);

  const chapters = Object.entries(chapterModules)
    .filter(([chapterPath]) => chapterPath.startsWith(folder))
    .map(([, chapterModule]) => ({
      ...(chapterModule.frontmatter || {}),
      Component: chapterModule.default,
    }))
    .sort((a, b) => Number(a.chapter) - Number(b.chapter));

  return { ...module.default, chapters };
});

export default books;
