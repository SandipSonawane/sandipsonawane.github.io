import React from "react";

// Shared card wrapper for blog8 figures — mirrors ImageCenter's framing so
// drawn figures sit in the post the same way images do.
const FigureFrame = ({ caption, children }) => (
  <div className="flex flex-col justify-center items-center my-6 rounded-xl border border-base-300 p-4 sm:p-6">
    <div className="w-full max-w-2xl">{children}</div>
    {caption && (
      <div className="text-center text-sm text-base-content/70 pt-4 font-medium max-w-xl">
        {caption}
      </div>
    )}
  </div>
);

export default FigureFrame;
