import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import mdx from '@mdx-js/rollup'
import remarkFrontmatter from 'remark-frontmatter'
import remarkMdxFrontmatter from 'remark-mdx-frontmatter'
import remarkGfm from 'remark-gfm'
import rehypeMdxImportMedia from 'rehype-mdx-import-media'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    mdx({
      // Make plain markdown elements (headings, lists, code, ...) render
      // through the components passed to MDXProvider in Blog.jsx.
      providerImportSource: '@mdx-js/react',
      remarkPlugins: [
        remarkFrontmatter,
        // Exposes YAML frontmatter as `export const frontmatter = {...}`
        remarkMdxFrontmatter,
        remarkGfm,
      ],
      // Turns markdown image paths (![...](./img.png)) into imports so Vite
      // bundles them like any other asset.
      rehypePlugins: [rehypeMdxImportMedia],
    }),
  ],
  base: '/',
  server: {
    port: process.env.PORT ? Number(process.env.PORT) : 5173,
  },
})
