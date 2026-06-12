import React from "react";
import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";

const RelatedBlogs = ({ relatedBlogs }) => {
  return (
    <div className="mt-10 mb-10 md:mb-24 pt-10 sm:pt-14 sm:mt-20 border-t border-base-300 px-4">
      <p className="font-mulish text-base-content text-2xl sm:text-3xl font-bold mb-8 text-left">
        {relatedBlogs.title}
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {relatedBlogs.Blogs.map((blg) => (
          <Link
            to={`/blogs/${blg.id}`}
            aria-label={blg.title}
            key={blg.id}
            onClick={() => window.scrollTo(0, 0)}
            className="group flex flex-col rounded-2xl border border-base-300 bg-base-100 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg"
          >
            <p className="font-mulish font-bold text-base-content leading-snug transition-colors group-hover:text-primary">
              {blg.title}
            </p>
            <span className="mt-auto inline-flex items-center gap-1 pt-4 text-xs font-semibold text-primary">
              Read post
              <FiArrowRight className="transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default RelatedBlogs;
