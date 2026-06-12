import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLinkedin, faGithub } from "@fortawesome/free-brands-svg-icons";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { FiBookOpen, FiArrowRight } from "react-icons/fi";
import blogs from "../blogs";
import books from "../books";
import ProjectSingle from "../components/projects/ProjectSingle";
import BookCover from "../components/books/BookCover";

const topics = [
  { label: "Foundation Models", dot: "bg-primary" },
  { label: "Healthcare AI", dot: "bg-secondary" },
  { label: "Responsible AI", dot: "bg-accent" },
  { label: "LLMs & Transformers", dot: "bg-info" },
  { label: "Statistics", dot: "bg-success" },
  { label: "GenAI", dot: "bg-warning" },
];

const byNewest = (a, b) =>
  new Date(b.meta.publishDate) - new Date(a.meta.publishDate);

const recentBlogs = [...blogs].sort(byNewest).slice(0, 3);
const totalChapters = books.reduce((sum, b) => sum + b.chapters.length, 0);

const stats = [
  { value: `${blogs.length}`, label: "Articles" },
  { value: `${books.length}`, label: "Books" },
  { value: `${totalChapters}`, label: "Chapters" },
  { value: "6+", label: "Years in ML" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1, ease: "easeOut" },
  }),
};

const SectionHeader = ({ eyebrow, title, to, linkLabel }) => (
  <div className="flex items-end justify-between gap-4 mb-8">
    <div>
      <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-1.5">
        {eyebrow}
      </p>
      <h2 className="font-mulish text-2xl sm:text-3xl font-bold text-base-content">
        {title}
      </h2>
    </div>
    {to && (
      <Link
        to={to}
        className="hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:gap-2.5 transition-all"
      >
        {linkLabel}
        <FiArrowRight />
      </Link>
    )}
  </div>
);

const HomePage = () => {
  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-base-100 border-b border-base-300">
        {/* theme-aware glow + grid backdrop */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 75% 25%, oklch(var(--p) / 0.10) 0%, transparent 55%), radial-gradient(circle at 15% 85%, oklch(var(--s) / 0.08) 0%, transparent 50%)",
          }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              "linear-gradient(oklch(var(--bc) / 0.05) 1px, transparent 1px), linear-gradient(90deg, oklch(var(--bc) / 0.05) 1px, transparent 1px)",
            backgroundSize: "44px 44px",
            maskImage:
              "radial-gradient(ellipse 80% 70% at 50% 30%, black 30%, transparent 75%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 80% 70% at 50% 30%, black 30%, transparent 75%)",
          }}
        />

        <div className="relative max-w-5xl mx-auto px-6 py-20 md:py-28 text-center md:text-left">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0}
            className="inline-flex items-center gap-2 rounded-full border border-base-300 bg-base-100/80 px-4 py-1.5 text-xs font-semibold text-base-content/70"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
            </span>
            Data Scientist · Healthcare AI
          </motion.div>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={1}
            className="mt-6 text-4xl sm:text-5xl md:text-6xl font-extrabold text-base-content tracking-tight leading-tight font-mulish"
          >
            Hi, I'm{" "}
            <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Sandip
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={2}
            className="mt-5 text-base sm:text-lg text-base-content/60 leading-relaxed max-w-2xl mx-auto md:mx-0"
          >
            I build large-scale predictive and generative AI systems in
            regulated healthcare — from transformer-based foundation models to
            enterprise GenAI platforms. Here I write about machine learning,
            statistics, and the hard problems behind responsible AI.
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={3}
            className="mt-8 flex flex-wrap justify-center md:justify-start gap-3"
          >
            <Link
              to="/blogs"
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-content text-sm font-semibold rounded-full shadow-lg shadow-primary/20 hover:opacity-90 hover:shadow-primary/30 transition-all duration-200"
            >
              Read My Blogs
              <FontAwesomeIcon icon={faArrowRight} className="text-xs" />
            </Link>
            <Link
              to="/books"
              className="inline-flex items-center gap-2 px-6 py-3 bg-base-200 border border-base-300 text-base-content text-sm font-semibold rounded-full hover:border-primary/40 hover:bg-base-300 transition-colors duration-200"
            >
              <FiBookOpen />
              Explore Books
            </Link>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 px-6 py-3 bg-base-200 border border-base-300 text-base-content text-sm font-semibold rounded-full hover:border-primary/40 hover:bg-base-300 transition-colors duration-200"
            >
              About Me
            </Link>
            <a
              href="https://www.linkedin.com/in/sandip-sonawane-32b759ba/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="inline-flex items-center gap-2 px-4 py-3 bg-base-200 border border-base-300 text-base-content text-sm font-semibold rounded-full hover:border-primary/40 hover:bg-base-300 transition-colors duration-200"
            >
              <FontAwesomeIcon icon={faLinkedin} />
            </a>
            <a
              href="https://github.com/SandipSonawane"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="inline-flex items-center gap-2 px-4 py-3 bg-base-200 border border-base-300 text-base-content text-sm font-semibold rounded-full hover:border-primary/40 hover:bg-base-300 transition-colors duration-200"
            >
              <FontAwesomeIcon icon={faGithub} />
            </a>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={4}
            className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-px max-w-xl mx-auto md:mx-0 rounded-2xl border border-base-300 bg-base-300 overflow-hidden"
          >
            {stats.map((s) => (
              <div
                key={s.label}
                className="bg-base-100 px-4 py-4 text-center md:text-left"
              >
                <p className="font-mulish text-2xl font-extrabold text-base-content">
                  {s.value}
                </p>
                <p className="text-xs text-base-content/50 mt-0.5">{s.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Topics I write about ─────────────────────────────── */}
      <section className="max-w-5xl mx-auto px-6 pt-14">
        <p className="text-xs font-semibold uppercase tracking-widest text-base-content/50 mb-4">
          Topics I write about
        </p>
        <div className="flex flex-wrap gap-2">
          {topics.map((t) => (
            <span
              key={t.label}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold text-base-content/80 bg-base-100 border border-base-300"
            >
              <span className={`h-1.5 w-1.5 rounded-full ${t.dot}`} />
              {t.label}
            </span>
          ))}
        </div>
      </section>

      {/* ── Recent posts ─────────────────────────────────────── */}
      <section className="max-w-5xl mx-auto px-6 pt-14 pb-16">
        <SectionHeader
          eyebrow="From the blog"
          title="Recent Posts"
          to="/blogs"
          linkLabel="View all posts"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {recentBlogs.map((blog, i) => (
            <ProjectSingle
              title={blog.meta.title}
              subtitle={blog.meta.subtitle}
              category={blog.meta.tags}
              publishDate={blog.meta.publishDate}
              id={blog.meta.id}
              index={i}
              key={blog.meta.id}
            />
          ))}
        </div>
        <div className="mt-8 text-center sm:hidden">
          <Link
            to="/blogs"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary"
          >
            View all posts
            <FiArrowRight />
          </Link>
        </div>
      </section>

      {/* ── Books ────────────────────────────────────────────── */}
      <section className="bg-base-100 border-y border-base-300">
        <div className="max-w-5xl mx-auto px-6 py-16">
          <SectionHeader
            eyebrow="Long-form writing"
            title="Books"
            to="/books"
            linkLabel="View all books"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {books.map((book, i) => (
              <motion.div
                key={book.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: i * 0.08, ease: "easeOut" }}
                className="h-full"
              >
                <Link
                  to={`/books/${book.id}`}
                  onClick={() => window.scrollTo(0, 0)}
                  className="group flex h-full flex-col rounded-2xl border border-base-300 bg-base-200/50 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5"
                >
                  <BookCover
                    book={book}
                    compact
                    className="w-32 h-44 shrink-0 transition-transform duration-300 group-hover:scale-[1.03] group-hover:-rotate-1"
                  />
                  <h3 className="mt-5 font-mulish font-bold text-lg leading-snug text-base-content transition-colors duration-200 group-hover:text-primary">
                    {book.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-base-content/60 line-clamp-3">
                    {book.subtitle}
                  </p>
                  <div className="mt-auto flex items-center justify-between pt-5 text-xs text-base-content/50">
                    <span className="inline-flex items-center gap-1.5">
                      <FiBookOpen />
                      {book.chapters.length} chapter
                      {book.chapters.length === 1 ? "" : "s"}
                    </span>
                    <span className="inline-flex -translate-x-1 items-center gap-1 font-semibold text-primary opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100">
                      Start reading
                      <FiArrowRight />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
          <div className="mt-8 text-center sm:hidden">
            <Link
              to="/books"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary"
            >
              View all books
              <FiArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Connect CTA ──────────────────────────────────────── */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-secondary px-8 py-12 text-center text-primary-content shadow-xl">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(circle at 80% 20%, rgba(255,255,255,0.18) 0%, transparent 50%)",
            }}
          />
          <h2 className="relative font-mulish text-2xl sm:text-3xl font-bold">
            Let's connect
          </h2>
          <p className="relative mt-3 max-w-xl mx-auto text-sm sm:text-base opacity-90">
            Curious about my work in healthcare AI, or want to talk shop about
            LLMs and responsible machine learning? Reach out.
          </p>
          <div className="relative mt-7 flex flex-wrap justify-center gap-3">
            <Link
              to="/about"
              className="inline-flex items-center gap-2 px-6 py-3 bg-base-100 text-base-content text-sm font-semibold rounded-full shadow hover:opacity-90 transition-opacity duration-200"
            >
              More about me
              <FontAwesomeIcon icon={faArrowRight} className="text-xs" />
            </Link>
            <a
              href="https://www.linkedin.com/in/sandip-sonawane-32b759ba/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 border border-primary-content/40 text-primary-content text-sm font-semibold rounded-full hover:bg-primary-content/10 transition-colors duration-200"
            >
              <FontAwesomeIcon icon={faLinkedin} />
              LinkedIn
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default HomePage;
