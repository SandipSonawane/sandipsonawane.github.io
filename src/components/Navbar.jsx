import React, { useState } from "react";
import myLogo from "../assets/img/logo_Sandip.png";
import { NavLink } from "react-router-dom";
import ThemeSwitcher from "./ThemeSwitcher";

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    isActive
      ? "text-neutral-content bg-neutral rounded-md px-3 py-2"
      : "text-base-content bg-base-300 hover:bg-neutral hover:text-neutral-content rounded-md px-3 py-2";

  return (
    <>
      <nav className="bg-base-100 border-b border-base-300">
        <div className="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8">
          <div className="flex h-20 items-center justify-between">
            <div className="flex flex-1 items-center justify-between md:justify-start">
              <NavLink className="flex flex-shrink-0 items-center mr-4" to="/">
                <img
                  className="h-10 w-auto rounded-full mr-4"
                  src={myLogo}
                  alt="Logo"
                />
                <span className="hidden md:block text-base-content text-2xl font-bold ml-2 font-mulish">
                  Sandip | TechScribe
                </span>
              </NavLink>
              {/* Hamburger menu for mobile */}
              <div className="flex md:hidden items-center gap-2">
                <ThemeSwitcher />
                <button
                  type="button"
                  className="inline-flex items-center justify-center p-2 rounded-md text-base-content hover:bg-base-300 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-base-content border border-base-300"
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                  <span className="sr-only">
                    {mobileMenuOpen ? "Close main menu" : "Open main menu"}
                  </span>
                  {mobileMenuOpen ? (
                    <svg
                      className="block h-6 w-6"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  ) : (
                    <svg
                      className="block h-6 w-6"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M4 5h16M4 12h16M4 19h16"
                      />
                    </svg>
                  )}
                </button>
              </div>
              {/* Desktop nav links */}
              <div className="hidden md:flex md:ml-auto md:items-center space-x-2">
                <NavLink to="/" className={linkClass}>
                  Home
                </NavLink>
                <NavLink to="/blogs" className={linkClass}>
                  Blogs
                </NavLink>
                <NavLink to="/books" className={linkClass}>
                  Books
                </NavLink>
                {/* <NavLink to="/add-job" className={linkClass}>
                  Contact
                </NavLink> */}
                <NavLink to="/about" className={linkClass}>
                  About Me
                </NavLink>
                <ThemeSwitcher />
              </div>
            </div>
          </div>
        </div>
        {/* Mobile nav links */}
        {mobileMenuOpen && (
          <div className="md:hidden flex flex-col gap-2 px-2 pt-2 pb-3">
            <NavLink
              to="/"
              className={linkClass}
              onClick={() => setMobileMenuOpen(false)}
            >
              Home
            </NavLink>
            <NavLink
              to="/blogs"
              className={linkClass}
              onClick={() => setMobileMenuOpen(false)}
            >
              Blogs
            </NavLink>
            <NavLink
              to="/books"
              className={linkClass}
              onClick={() => setMobileMenuOpen(false)}
            >
              Books
            </NavLink>
            <NavLink
              to="/add-job"
              className={linkClass}
              onClick={() => setMobileMenuOpen(false)}
            >
              Contact
            </NavLink>
            <NavLink
              to="/about"
              className={linkClass}
              onClick={() => setMobileMenuOpen(false)}
            >
              About Me
            </NavLink>
          </div>
        )}
      </nav>
    </>
  );
};

export default Navbar;
