import React from "react";
import { Link, useParams } from "react-router-dom";
import { FiArrowRight, FiClock, FiTag } from "react-icons/fi";
import books from "../books";
import BookCover from "../components/books/BookCover";
import BookSearch from "../components/BookSearch";

const BookOverview = () => {
  const { bookId } = useParams();
  const book = books.find((b) => b.id === bookId);

  if (!book) return <p className="text-center mt-20">Book not found</p>;

  return (
    <div className="container mx-auto max-w-4xl px-6 pb-20">
      <div className="flex flex-col sm:flex-row gap-8 mt-12 items-center sm:items-start">
        <BookCover book={book} className="w-48 h-72 shrink-0" />
        <div>
          <p className="font-mulish font-extrabold text-3xl sm:text-4xl text-base-content leading-tight">
            {book.title}
          </p>
          <p className="mt-3 text-base-content/70">{book.subtitle}</p>
          <div className="flex flex-wrap items-center gap-5 mt-4 text-sm text-base-content/60">
            <span className="flex items-center gap-1.5">
              <FiClock /> {book.publishDate}
            </span>
            <span className="flex items-center gap-1.5">
              <FiTag /> {book.tags}
            </span>
          </div>
          {book.audience && (
            <p className="mt-4 text-sm italic text-base-content/60">
              {book.audience}
            </p>
          )}
          <Link
            to={`/books/${book.id}/1`}
            className="mt-6 inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-content text-sm font-semibold rounded-full shadow hover:opacity-90 transition-opacity"
          >
            Start reading
            <FiArrowRight />
          </Link>
        </div>
      </div>

      <p className="mt-10 text-base-content leading-relaxed">
        {book.description}
      </p>

      <div className="mt-10">
        <BookSearch bookId={book.id} />
      </div>

      <h2 className="font-mulish font-bold text-2xl text-base-content mt-12 mb-4">
        Contents
      </h2>
      <ol className="flex flex-col gap-2">
        {book.chapters.map((ch) => (
          <li key={ch.chapter}>
            <Link
              to={`/books/${book.id}/${ch.chapter}`}
              className="group flex gap-4 items-baseline p-4 rounded-xl border border-base-300 bg-base-100 hover:border-primary transition-colors"
            >
              <span className="font-mono text-sm text-base-content/50 shrink-0">
                {String(ch.chapter).padStart(2, "0")}
              </span>
              <span className="min-w-0">
                <span className="block font-mulish font-bold text-base-content group-hover:text-primary transition-colors">
                  {ch.title}
                </span>
                <span className="block text-sm text-base-content/60 mt-0.5">
                  {ch.description}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
};

export default BookOverview;
