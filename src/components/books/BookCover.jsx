import React from "react";

// Stylized CSS book cover so books don't need cover-image assets.
// Gradients are picked deterministically from the book id so a book keeps
// the same cover everywhere it appears.
const COVER_GRADIENTS = [
  "from-indigo-600 via-violet-600 to-fuchsia-600",
  "from-sky-600 via-cyan-600 to-emerald-600",
  "from-amber-500 via-orange-600 to-rose-600",
  "from-rose-600 via-pink-600 to-purple-700",
  "from-emerald-600 via-teal-600 to-cyan-700",
];

const hashId = (str = "") => {
  let h = 0;
  for (const ch of String(str)) h = (h * 37 + ch.charCodeAt(0)) | 0;
  return Math.abs(h);
};

const BookCover = ({ book, className = "", compact = false }) => {
  const gradient = COVER_GRADIENTS[hashId(book.id) % COVER_GRADIENTS.length];

  return (
    <div
      className={`relative rounded-r-lg rounded-l-sm bg-gradient-to-br ${gradient} text-white shadow-lg overflow-hidden ${className}`}
    >
      {/* spine */}
      <div className="absolute left-0 top-0 bottom-0 w-2 bg-black/25" />
      {/* subtle sheen */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle at 80% 0%, rgba(255,255,255,0.18) 0%, transparent 45%)",
        }}
      />
      <div className={`flex flex-col h-full ${compact ? "p-3.5 pl-5" : "p-5 pl-7"}`}>
        <span className="text-[10px] font-bold uppercase tracking-widest opacity-70">
          {book.tags}
        </span>
        <span
          className={`mt-3 font-mulish font-extrabold leading-snug ${
            compact ? "text-sm" : "text-xl"
          }`}
        >
          {book.title}
        </span>
        <span className="mt-auto pt-6 text-xs font-semibold opacity-80">
          {book.author}
        </span>
      </div>
    </div>
  );
};

export default BookCover;
