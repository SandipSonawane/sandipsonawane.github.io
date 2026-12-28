// filepath: /src/books/searchIndex.js
// Full-text keyword search over book chapters. Indexes the *raw* MDX
// sources (so it sees exactly what the reader sees, minus markup) and
// returns chapter/section hits with a highlightable snippet.
//
// Used by <BookSearch /> on the book overview page and the chapter reader.

// Raw markdown of every chapter, keyed by "./[book-id]/chapter[N].mdx".
const rawChapters = import.meta.glob("./*/chapter*.mdx", {
  eager: true,
  query: "?raw",
  import: "default",
});

// Strip everything that isn't reader-visible prose from an MDX fragment.
const cleanMdx = (src) =>
  src
    .replace(/^import .*$/gm, " ") // MDX imports
    .replace(/```[\s\S]*?```/g, " ") // code blocks
    .replace(/\$\$[\s\S]*?\$\$/g, " ") // KaTeX (display + inline)
    .replace(/<[^>]*>/g, " ") // JSX tags / demo components
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ") // images
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1") // links -> link text
    .replace(/[*_`>#|]/g, " ") // residual markdown punctuation
    .replace(/\s+/g, " ")
    .trim();

// chapter raw source -> [{ section, text }], where the pre-heading intro
// gets section = null.
const splitSections = (src) => {
  const body = src.replace(/^---\n[\s\S]*?\n---\n/, "");
  const parts = body.split(/^#### (.*)$/m); // [intro, h1, body1, h2, body2…]
  const sections = [];
  const intro = cleanMdx(parts[0]);
  if (intro) sections.push({ section: null, text: intro });
  for (let i = 1; i < parts.length; i += 2) {
    sections.push({ section: parts[i].trim(), text: cleanMdx(parts[i + 1] || "") });
  }
  return sections;
};

// Lazily-built index: { [bookId]: [{ chapter, section, text, lower }] }
let index = null;
const buildIndex = () => {
  index = {};
  for (const [path, src] of Object.entries(rawChapters)) {
    const [, bookId, chapterNum] = path.match(/^\.\/(.+)\/chapter(\d+)\.mdx$/);
    const entries = splitSections(src).map((s) => ({
      chapter: Number(chapterNum),
      section: s.section,
      text: s.text,
      lower: `${s.section ?? ""} ${s.text}`.toLowerCase(),
    }));
    (index[bookId] ??= []).push(...entries);
  }
  for (const bookId of Object.keys(index)) {
    index[bookId].sort((a, b) => a.chapter - b.chapter);
  }
};

const countOccurrences = (haystack, needle) => {
  let n = 0;
  for (let i = haystack.indexOf(needle); i !== -1; i = haystack.indexOf(needle, i + needle.length)) n++;
  return n;
};

// Build a snippet of ~`radius` chars around the first occurrence of `term`.
const makeSnippet = (text, term, radius = 90) => {
  const at = text.toLowerCase().indexOf(term);
  if (at === -1) return text.slice(0, radius * 2) + (text.length > radius * 2 ? "…" : "");
  let start = Math.max(0, at - radius);
  let end = Math.min(text.length, at + term.length + radius);
  // snap to word boundaries
  if (start > 0) start = text.indexOf(" ", start) + 1 || start;
  if (end < text.length) end = text.lastIndexOf(" ", end);
  return (start > 0 ? "…" : "") + text.slice(start, end) + (end < text.length ? "…" : "");
};

/**
 * Search one book. Every whitespace-separated term must appear in a
 * section (case-insensitive substring); results are ranked by total
 * occurrences, with a boost for matches in the section title.
 *
 * Returns [{ chapter, section, snippet, score }].
 */
export const searchBook = (bookId, query, limit = 12) => {
  const terms = query.toLowerCase().split(/\s+/).filter((t) => t.length >= 2);
  if (!terms.length) return [];
  if (!index) buildIndex();

  const results = [];
  for (const entry of index[bookId] || []) {
    if (!terms.every((t) => entry.lower.includes(t))) continue;
    let score = 0;
    for (const t of terms) {
      score += countOccurrences(entry.lower, t);
      if (entry.section && entry.section.toLowerCase().includes(t)) score += 5;
    }
    results.push({
      chapter: entry.chapter,
      section: entry.section,
      snippet: makeSnippet(entry.text, terms[0]),
      score,
    });
  }
  return results.sort((a, b) => b.score - a.score).slice(0, limit);
};
