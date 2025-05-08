import React from "react";

const Quote = ({ text, borderColor }) => {
  const borderC = borderColor ? borderColor : "border-black ";

  return (
    <blockquote
      className={`my-4 p-4 italic border-l-4 bg-gray-100 text-black ${borderC} quote`}
    >
      <p className="mb-2">{text}</p>
      
    </blockquote>

  );
};

export default Quote;
