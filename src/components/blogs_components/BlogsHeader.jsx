import React from "react";
import { useContext } from "react";
import { FiClock, FiTag } from "react-icons/fi";
import BlogContext from "../../context/BlogContext";

const BlogsHeader = ({ header }) => {
  // const { blog } = useContext(BlogContext);

  return (
    <div className="md:ml-10 px-4">
      <p className="font-general-medium text-left text-base-content text-3xl sm:text-4xl font-bold text-primary-dark dark:text-primary-light mt-12 sm:mt-12 mb-2 font-mulish">
        {header.title}
      </p>
      <p className="font-general-regular text-left text-base-content text-md sm:text-md text-ternary-dark dark:text-ternary-light mb-5 ml-1">
        {header.subtitle}
      </p>
      <div className="flex">
        <div className="flex items-center mr-10">
          <FiClock className="text-lg text-ternary-dark dark:text-ternary-light" />
          <span className="font-general-regular text-base-content ml-2 leading-none text-primary-dark dark:text-primary-light">
            {header.publishDate}
          </span>
        </div>
        <div className="hidden sm:flex items-center">
          <FiTag className="text-lg text-ternary-dark dark:text-ternary-light" />
          <span className="font-general-regular text-base-content ml-2 leading-none text-primary-dark dark:text-primary-light">
            {header.tags}
          </span>
        </div>
      </div>
    </div>
  );
};

export default BlogsHeader;
