// filepath: /src/blogs/index.js
const allBlogs = import.meta.glob("./**/*.mdx", { eager: true });

// Build an array of blog objects extracting frontmatter (or meta) and default export
const blogs = Object.entries(allBlogs).map(([path, module]) => {
  // Check for frontmatter first, then meta
  const meta = module.frontmatter || module.meta;
  return {
    id: meta.id,
    meta,
    Component: module.default,
  };
});

export default blogs;
