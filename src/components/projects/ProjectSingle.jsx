import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const ProjectSingle = ({ title, category, image, id }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, delay: 1 }}
      transition={{
        ease: "easeInOut",
        duration: 0.7,
        delay: 0.15,
      }}
    >
      <Link
        to={`/blogs/${id}`}
        aria-label="Single Project"
        onClick={() => window.scrollTo(0, 0)}
      >
        <div className="rounded-xl shadow-md hover:shadow-xl cursor-pointer mb-10 sm:mb-0 bg-white bg-secondary-light dark:bg-ternary-dark">
          <div>
            <img
              src={image}
              className="rounded-t-xl border-none h-36 md:h-40 w-full object-cover"
              alt="Single Project"
            />
          </div>
          <div className="text-center px-4 py-6">
            <p className="font-general-medium text-lg md:text-lg text-ternary-dark dark:text-ternary-light mb-2">
              {title}
            </p>
            {/* <span className="text-md text-ternary-dark dark:text-ternary-light">
              {category}
            </span> */}
            <div className="badge badge-primary badge-outline">{category}</div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default ProjectSingle;
