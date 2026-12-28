// filepath: /src/blogs/index.js
const allBlogs = import.meta.glob("./**/*.mdx", { eager: true });

// All blog images, keyed by path, so YAML frontmatter can reference a title
// image by filename (e.g. `image: cover.png`).
const allImages = import.meta.glob("./**/*.{png,jpg,jpeg,svg,webp,gif}", {
  eager: true,
  query: "?url",
  import: "default",
});

// Build an array of blog objects extracting frontmatter (or meta) and default export
const blogs = Object.entries(allBlogs).map(([path, module]) => {
  // Check for frontmatter first, then meta
  const meta = { ...(module.frontmatter || module.meta) };

  // Resolve a frontmatter image filename relative to the blog's folder.
  // Already-imported images (old `export const frontmatter` posts) pass through.
  if (typeof meta.image === "string") {
    const folder = path.slice(0, path.lastIndexOf("/") + 1);
    const resolved =
      allImages[folder + meta.image.replace(/^\.\//, "")] ||
      allImages[meta.image];
    if (resolved) meta.image = resolved;
  }

  return {
    id: meta.id,
    meta,
    Component: module.default,
  };
});

export default blogs;
