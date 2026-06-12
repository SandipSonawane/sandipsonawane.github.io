import React from "react";
import { Link } from "react-router-dom";
import { FiBookOpen, FiTag } from "react-icons/fi";
import books from "../books";
import BookCover from "../components/books/BookCover";

const Books = () => {
  return (
    <div className="container mx-auto max-w-5xl px-6">
      <p className="font-general-medium text-left text-base-content text-3xl sm:text-4xl font-bold mt-12 mb-2 font-mulish">
        Books
      </p>
      <p className="text-base-content/60 mb-10">
        Longer-form writing — concepts built up chapter by chapter, with math
        and interactive demos.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pb-20">
        {books.map((book) => (
          <Link
            key={book.id}
            to={`/books/${book.id}`}
            className="group flex gap-5 p-5 rounded-xl border border-base-300 bg-base-100 hover:shadow-lg transition-shadow duration-200"
          >
            <BookCover book={book} compact className="w-36 h-52 shrink-0" />
            <div className="flex flex-col min-w-0">
              <h2 className="font-mulish font-bold text-lg text-base-content group-hover:text-primary transition-colors">
                {book.title}
              </h2>
              <p className="mt-2 text-sm text-base-content/70 line-clamp-4">
                {book.subtitle}
              </p>
              <div className="mt-auto pt-4 flex items-center gap-5 text-xs text-base-content/60">
                <span className="flex items-center gap-1.5">
                  <FiBookOpen />
                  {book.chapters.length} chapter
                  {book.chapters.length === 1 ? "" : "s"}
                </span>
                <span className="hidden sm:flex items-center gap-1.5">
                  <FiTag />
                  {book.tags}
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Books;
