import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { MDXProvider } from "@mdx-js/react";
import {
  FiArrowLeft,
  FiArrowRight,
  FiBookOpen,
  FiChevronDown,
  FiChevronRight,
} from "react-icons/fi";
import books from "../books";
import mdxComponents from "../components/blogs_components/customContent/mdxComponents";
import BookSearch from "../components/BookSearch";

// Section headings rendered by MdxHeadings get ids of the form
// `heading-<text>`, so sidebar entries can deep-link to them.
const headingId = (section) => `heading-${section}`;

const scrollToSection = (section) => {
  const el = document.getElementById(headingId(section));
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  return !!el;
};

const BookChapter = () => {
  const { bookId, chapterId } = useParams();
  const location = useLocation();
  const book = books.find((b) => b.id === bookId);
  const chapter = book?.chapters.find(
    (ch) => String(ch.chapter) === chapterId
  );

  // Which chapters are expanded in the sidebar outline. The active chapter
  // starts (and stays) expanded; others toggle on demand.
  const [expanded, setExpanded] = useState(() => new Set());
  const [activeSection, setActiveSection] = useState(null);
  const contentRef = useRef(null);

  useEffect(() => {
    if (chapter) {
      setExpanded((prev) => new Set(prev).add(chapter.chapter));
    }
  }, [chapter]);

  // On chapter change: either jump to a requested section (deep link from
  // the outline of another chapter) or start at the top.
  useEffect(() => {
    const target = location.state?.scrollTo;
    if (target) {
      // The MDX content may not have painted yet — retry briefly.
      let tries = 0;
      const attempt = () => {
        if (scrollToSection(target) || tries++ > 20) return;
        setTimeout(attempt, 100);
      };
      attempt();
    } else {
      window.scrollTo(0, 0);
    }
    setActiveSection(null);
  }, [bookId, chapterId, location.state]);

  // Scroll spy: highlight the section currently in view.
  useEffect(() => {
    const container = contentRef.current;
    if (!container) return;
    const headings = container.querySelectorAll("h4[id]");
    if (!headings.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "0px 0px -70% 0px" }
    );
    headings.forEach((h) => observer.observe(h));
    return () => observer.disconnect();
  }, [chapterId]);

  if (!book) return <p className="text-center mt-20">Book not found</p>;
  if (!chapter) return <p className="text-center mt-20">Chapter not found</p>;

  const idx = book.chapters.indexOf(chapter);
  const prev = book.chapters[idx - 1];
  const next = book.chapters[idx + 1];

  const toggle = (chNum) =>
    setExpanded((prevSet) => {
      const nextSet = new Set(prevSet);
      if (nextSet.has(chNum)) nextSet.delete(chNum);
      else nextSet.add(chNum);
      return nextSet;
    });

  return (
    <div className="container mx-auto mt-5 sm:mt-10 max-w-7xl">
      <div className="block sm:flex gap-0 sm:gap-10 md:ml-10">
        {/* Sidebar: expandable table of contents */}
        <div className="w-full sm:w-1/4 text-left px-4 sm:px-0">
          <div className="sm:sticky sm:top-5 sm:max-h-screen sm:overflow-y-auto sm:pb-10 sm:pr-1">
            <Link
              to={`/books/${book.id}`}
              className="flex items-start gap-2 font-mulish font-bold text-base-content hover:text-primary transition-colors"
            >
              <FiBookOpen className="mt-1 shrink-0" />
              <span>{book.title}</span>
            </Link>
            <div className="mt-3">
              <BookSearch bookId={book.id} compact />
            </div>
            <div className="hidden sm:flex flex-col gap-1 mt-4">
              {book.chapters.map((ch) => {
                const active = ch.chapter === chapter.chapter;
                const isOpen = expanded.has(ch.chapter);
                const sections = ch.sections || [];
                return (
                  <div key={ch.chapter}>
                    <div
                      className={`flex items-start gap-1 rounded-lg transition-colors ${
                        active
                          ? "bg-base-200 border-l-4 border-base-content"
                          : "hover:bg-base-200"
                      }`}
                    >
                      <button
                        onClick={() => toggle(ch.chapter)}
                        aria-label={
                          isOpen ? "Collapse sections" : "Expand sections"
                        }
                        className="p-2 pt-2.5 text-base-content/60 hover:text-base-content shrink-0"
                      >
                        {isOpen ? (
                          <FiChevronDown size={14} />
                        ) : (
                          <FiChevronRight size={14} />
                        )}
                      </button>
                      <Link
                        to={`/books/${book.id}/${ch.chapter}`}
                        className={`flex gap-2 py-2 pr-3 text-sm flex-1 ${
                          active
                            ? "font-bold text-base-content"
                            : "text-base-content/70"
                        }`}
                      >
                        <span className="font-mono text-xs mt-0.5 shrink-0 opacity-60">
                          {ch.chapter}
                        </span>
                        {ch.title}
                      </Link>
                    </div>

                    {isOpen && sections.length > 0 && (
                      <div className="ml-7 border-l border-base-300 flex flex-col">
                        {sections.map((section) => {
                          const isActiveSection =
                            active && activeSection === headingId(section);
                          return active ? (
                            <button
                              key={section}
                              onClick={() => scrollToSection(section)}
                              className={`text-left text-xs py-1.5 pl-3 pr-2 border-l-2 -ml-px transition-colors ${
                                isActiveSection
                                  ? "border-primary text-primary font-semibold"
                                  : "border-transparent text-base-content/60 hover:text-base-content hover:border-base-content/40"
                              }`}
                            >
                              {section}
                            </button>
                          ) : (
                            <Link
                              key={section}
                              to={`/books/${book.id}/${ch.chapter}`}
                              state={{ scrollTo: section }}
                              className="text-left text-xs py-1.5 pl-3 pr-2 border-l-2 border-transparent -ml-px text-base-content/60 hover:text-base-content hover:border-base-content/40 transition-colors"
                            >
                              {section}
                            </Link>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Chapter content */}
        <div
          className="w-full sm:w-3/4 text-left mt-8 sm:mt-0 md:mx-10 px-4 mdx-content"
          ref={contentRef}
        >
          <p className="font-mono text-sm text-base-content/50 uppercase tracking-widest">
            Chapter {chapter.chapter} of {book.chapters.length}
          </p>
          <h1 className="font-mulish font-extrabold text-3xl sm:text-4xl text-base-content mt-2 mb-3">
            {chapter.title}
          </h1>
          <p className="text-base-content/60 mb-8">{chapter.description}</p>

          <MDXProvider components={mdxComponents}>
            <chapter.Component />
          </MDXProvider>

          {/* Prev / next navigation */}
          <div className="flex justify-between gap-4 mt-14 mb-20">
            {prev ? (
              <Link
                to={`/books/${book.id}/${prev.chapter}`}
                className="flex-1 group p-4 rounded-xl border border-base-300 hover:border-primary transition-colors"
              >
                <span className="flex items-center gap-1 text-xs text-base-content/50">
                  <FiArrowLeft /> Previous
                </span>
                <span className="block mt-1 font-mulish font-bold text-sm text-base-content group-hover:text-primary">
                  {prev.title}
                </span>
              </Link>
            ) : (
              <span className="flex-1" />
            )}
            {next ? (
              <Link
                to={`/books/${book.id}/${next.chapter}`}
                className="flex-1 group p-4 rounded-xl border border-base-300 hover:border-primary transition-colors text-right"
              >
                <span className="flex items-center justify-end gap-1 text-xs text-base-content/50">
                  Next <FiArrowRight />
                </span>
                <span className="block mt-1 font-mulish font-bold text-sm text-base-content group-hover:text-primary">
                  {next.title}
                </span>
              </Link>
            ) : (
              <span className="flex-1" />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookChapter;
