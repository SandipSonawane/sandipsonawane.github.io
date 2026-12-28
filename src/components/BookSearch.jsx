import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FiSearch, FiX } from "react-icons/fi";
import books from "../books";
import { searchBook } from "../books/searchIndex";

// Highlight every query term inside a snippet.
const Highlighted = ({ text, terms }) => {
  if (!terms.length) return text;
  const pattern = terms
    .map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    .join("|");
  const parts = text.split(new RegExp(`(${pattern})`, "gi"));
  return parts.map((part, i) =>
    terms.some((t) => part.toLowerCase() === t) ? (
      <mark key={i} className="bg-primary/20 text-primary font-semibold rounded px-0.5">
        {part}
      </mark>
    ) : (
      <React.Fragment key={i}>{part}</React.Fragment>
    )
  );
};

/**
 * Keyword search across one book's chapters. Results deep-link to the
 * matching chapter and scroll to the matching section (same mechanism as
 * the chapter reader's sidebar outline).
 *
 * `compact` renders the sidebar variant (smaller input, dropdown results).
 */
const BookSearch = ({ bookId, compact = false }) => {
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);
  const rootRef = useRef(null);
  const book = books.find((b) => b.id === bookId);

  const terms = useMemo(
    () => query.toLowerCase().split(/\s+/).filter((t) => t.length >= 2),
    [query]
  );
  const results = useMemo(
    () => (terms.length ? searchBook(bookId, query) : []),
    [bookId, query, terms.length]
  );

  // Close the compact dropdown on outside clicks.
  useEffect(() => {
    if (!compact) return;
    const onClick = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) setFocused(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [compact]);

  if (!book) return null;
  const chapterTitle = (n) => book.chapters.find((c) => c.chapter === n)?.title;
  const showResults = terms.length > 0 && (!compact || focused);

  const resultList = (
    <ul
      className={
        compact
          ? "absolute z-30 left-0 right-0 mt-1 max-h-96 overflow-y-auto rounded-xl border border-base-300 bg-base-100 shadow-lg"
          : "mt-2 rounded-xl border border-base-300 bg-base-100 divide-y divide-base-200"
      }
    >
      {results.length === 0 && (
        <li className="px-4 py-3 text-sm text-base-content/50 italic">
          No matches for “{query}”
        </li>
      )}
      {results.map((r, i) => (
        <li key={i}>
          <Link
            to={`/books/${bookId}/${r.chapter}`}
            state={r.section ? { scrollTo: r.section } : undefined}
            onClick={() => {
              setQuery("");
              setFocused(false);
            }}
            className="block px-4 py-2.5 hover:bg-base-200 transition-colors"
          >
            <span className="block text-xs font-mono text-base-content/50">
              Ch. {r.chapter} · {chapterTitle(r.chapter)}
              {r.section && (
                <span className="text-primary"> › {r.section}</span>
              )}
            </span>
            <span className="block text-sm text-base-content/80 mt-0.5 leading-snug">
              <Highlighted text={r.snippet} terms={terms} />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );

  return (
    <div ref={rootRef} className={`relative ${compact ? "" : "max-w-xl"}`}>
      <div className="relative">
        <FiSearch
          className={`absolute left-3 top-1/2 -translate-y-1/2 text-base-content/40 ${
            compact ? "text-sm" : ""
          }`}
        />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setFocused(true)}
          placeholder={compact ? "Search book…" : "Search this book — try “TurboQuant” or “KV cache”"}
          aria-label={`Search ${book.title}`}
          className={`input input-bordered w-full pl-9 ${
            compact ? "input-sm" : ""
          } bg-base-100 text-base-content`}
        />
        {query && (
          <button
            onClick={() => setQuery("")}
            aria-label="Clear search"
            className="absolute right-3 top-1/2 -translate-y-1/2 text-base-content/40 hover:text-base-content"
          >
            <FiX />
          </button>
        )}
      </div>
      {showResults && resultList}
    </div>
  );
};

export default BookSearch;
