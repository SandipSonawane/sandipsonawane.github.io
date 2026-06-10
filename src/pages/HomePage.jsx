import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLinkedin, faGithub } from "@fortawesome/free-brands-svg-icons";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import ProjectsGrid from "../components/projects/ProjectsGrid";
import { ProjectsProvider } from "../context/ProjectsContext";

const topics = [
  { label: "Foundation Models", color: "bg-violet-100 text-violet-700" },
  { label: "Healthcare AI", color: "bg-blue-100 text-blue-700" },
  { label: "Responsible AI", color: "bg-emerald-100 text-emerald-700" },
  { label: "LLMs & Transformers", color: "bg-orange-100 text-orange-700" },
  { label: "Statistics", color: "bg-pink-100 text-pink-700" },
  { label: "GenAI", color: "bg-amber-100 text-amber-700" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1, ease: "easeOut" },
  }),
};

const HomePage = () => {
  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-base-100 border-b border-base-300">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 70% 40%, rgba(99,102,241,0.07) 0%, transparent 60%), radial-gradient(circle at 20% 80%, rgba(16,185,129,0.05) 0%, transparent 50%)",
          }}
        />

        <div className="relative max-w-5xl mx-auto px-6 py-20 md:py-28 text-center md:text-left">
          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0}
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-base-content tracking-tight leading-tight font-mulish"
          >
            Hi, I'm <span className="text-primary">Sandip</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={1}
            className="mt-5 text-base sm:text-lg text-base-content/60 leading-relaxed max-w-2xl"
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
            custom={2}
            className="mt-7 flex flex-wrap justify-center md:justify-start gap-3"
          >
            <Link
              to="/about"
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-content text-sm font-semibold rounded-full shadow hover:opacity-90 transition-opacity duration-200"
            >
              About Me
              <FontAwesomeIcon icon={faArrowRight} className="text-xs" />
            </Link>
            <Link
              to="/blogs"
              className="inline-flex items-center gap-2 px-6 py-3 bg-base-200 text-base-content text-sm font-semibold rounded-full hover:bg-base-300 transition-colors duration-200"
            >
              Read My Blogs
            </Link>
            <a
              href="https://www.linkedin.com/in/sandip-sonawane-32b759ba/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-3 bg-base-200 text-base-content text-sm font-semibold rounded-full hover:bg-base-300 transition-colors duration-200"
            >
              <FontAwesomeIcon icon={faLinkedin} />
            </a>
            <a
              href="https://github.com/SandipSonawane"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-3 bg-base-200 text-base-content text-sm font-semibold rounded-full hover:bg-base-300 transition-colors duration-200"
            >
              <FontAwesomeIcon icon={faGithub} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* ── Topics I write about ─────────────────────────────── */}
      <section className="max-w-5xl mx-auto px-6 pt-12 pb-4">
        <p className="text-xs font-semibold uppercase tracking-widest text-base-content/50 mb-4">
          Topics I write about
        </p>
        <div className="flex flex-wrap gap-2">
          {topics.map((t) => (
            <span
              key={t.label}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold ${t.color}`}
            >
              {t.label}
            </span>
          ))}
        </div>
      </section>

      {/* ── Recent posts ─────────────────────────────────────── */}
      <section className="max-w-5xl mx-auto px-6 pt-10">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-3">
            <span className="w-1.5 h-7 bg-primary rounded-full" />
            <h2 className="text-2xl font-bold text-base-content">Recent Posts</h2>
          </div>
          <Link
            to="/blogs"
            className="text-sm text-primary font-semibold hover:underline hidden sm:inline-flex items-center gap-1"
          >
            View all
            <FontAwesomeIcon icon={faArrowRight} className="text-xs" />
          </Link>
        </div>
      </section>

      <ProjectsProvider>
        <div className="max-w-5xl mx-auto px-6">
          <ProjectsGrid location="homePage" />
        </div>
      </ProjectsProvider>

      <div className="flex justify-center pb-20 -mt-4">
        <Link
          to="/blogs"
          className="inline-flex items-center gap-2 px-8 py-3 bg-neutral text-neutral-content text-sm font-semibold rounded-full shadow hover:opacity-90 transition-opacity duration-200"
        >
          View All Posts
          <FontAwesomeIcon icon={faArrowRight} className="text-xs" />
        </Link>
      </div>
    </>
  );
};

export default HomePage;
