import React from "react";

const CustomHeading = ({ text }) => {
  return (
    <h2
      id={`heading-${text}`}
      className="text-black text-primary-dark dark:text-primary-light text-xl font-bold mb-4 mt-4"
    >
      {text}
    </h2>
  );
};

export default CustomHeading;
