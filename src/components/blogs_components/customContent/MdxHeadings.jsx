import React from "react";

const headingSizeMap = {
  1: "text-5xl mt-8 mb-6",
  2: "text-4xl mt-7 mb-5",
  3: "text-3xl mt-6 mb-4",
  4: "text-2xl mt-6 mb-3 font-bold",
  5: "text-lg mt-4 mb-2",
  6: "text-base mt-3 mb-1",
};

const CustomHeading = ({ text = "", level = 4 }) => {
  const Tag = `h${level}`;
  const sizeClass = headingSizeMap[level] || "text-base";
  return (
    <>
      <Tag
        id={`heading-${text}`}
        className={`font-mulish text-base-content text-primary-dark dark:text-primary-light font-bold ${sizeClass}`}
      >
        {text}
      </Tag>
    </>
  );
};

export default CustomHeading;
