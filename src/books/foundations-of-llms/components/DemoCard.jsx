import React from "react";

// Shared wrapper that gives every interactive demo in the book the same
// card styling and an "Interactive" badge.
const DemoCard = ({ title, children, caption }) => (
  <div className="my-8 rounded-xl border border-base-300 bg-base-100 overflow-hidden">
    <div className="flex items-center justify-between px-4 py-2 bg-base-200 border-b border-base-300">
      <span className="text-sm font-bold font-mulish text-base-content">
        {title}
      </span>
      <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full bg-primary text-primary-content">
        Interactive
      </span>
    </div>
    <div className="p-4">{children}</div>
    {caption && (
      <div className="px-4 pb-3 text-center text-sm text-base-content/60">
        {caption}
      </div>
    )}
  </div>
);

export default DemoCard;
