import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FiArrowRight, FiCalendar } from "react-icons/fi";

// Text-first blog card — no cover image required.
const ProjectSingle = ({ title, subtitle, category, publishDate, id, index = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: (index % 3) * 0.08, ease: "easeOut" }}
      className="h-full"
    >
      <Link
        to={`/blogs/${id}`}
        aria-label={title}
        onClick={() => window.scrollTo(0, 0)}
        className="group flex h-full flex-col rounded-2xl border border-base-300 bg-base-100 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5"
      >
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
            {category}
          </span>
        </div>

        <h3 className="mt-4 font-mulish text-lg font-bold leading-snug text-base-content transition-colors duration-200 group-hover:text-primary">
          {title}
        </h3>

        {subtitle && (
          <p className="mt-2 text-sm leading-relaxed text-base-content/60 line-clamp-3">
            {subtitle}
          </p>
        )}

        <div className="mt-auto flex items-center justify-between pt-5 text-xs text-base-content/50">
          <span className="inline-flex items-center gap-1.5">
            <FiCalendar />
            {publishDate}
          </span>
          <span className="inline-flex -translate-x-1 items-center gap-1 font-semibold text-primary opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100">
            Read post
            <FiArrowRight />
          </span>
        </div>
      </Link>
    </motion.div>
  );
};

export default ProjectSingle;
