import { motion } from "framer-motion";
import { Link } from "react-router-dom";

// Available badge colors (using DaisyUI color names)
const availableColors = [
  "primary",
  "secondary",
  "accent",
  "info",
  "success",
  "warning",
  "error",
];

// Global mapping that stores which category gets which color
const categoryColorMapping = {};

// Helper function that assigns a color to a category if not already mapped.
// It uses the availableColors array in a cyclic fashion.
const getCategoryColor = (category) => {
  if (!categoryColorMapping[category]) {
    const currentMappingCount = Object.keys(categoryColorMapping).length;
    categoryColorMapping[category] =
      availableColors[currentMappingCount % availableColors.length];
  }
  return categoryColorMapping[category];
};

const ProjectSingle = ({ title, category, image, id }) => {
  // Get the dynamic badge color for this category.
  const badgeColor = getCategoryColor(category);
  const badgeClass = `badge badge-${badgeColor} badge-outline text-xs`;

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
        <div className="rounded-xl shadow-md hover:shadow-xl cursor-pointer mb-10 sm:mb-0 bg-base-100 bg-secondary-light dark:bg-ternary-dark border-[1.5px] border-base-content/30">
          <div>
            <img
              src={image}
              className="rounded-t-xl border-b-[1.5px] border-base-content/30 h-36 md:h-40 w-full object-cover"
              alt="Single Project"
            />
          </div>
          <div className="text-center px-2 py-4">
            <p className="font-general-medium text-md md:text-md text-ternary-dark dark:text-ternary-light mb-2">
              {title}
            </p>
            <div className={badgeClass}>{category}</div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default ProjectSingle;
