import React, { useEffect, useState } from "react";

export const THEMES = [
  { id: "light", label: "Light" },
  { id: "dark", label: "Dark" },
  { id: "cupcake", label: "Cupcake" },
  { id: "emerald", label: "Emerald" },
  { id: "corporate", label: "Corporate" },
  { id: "synthwave", label: "Synthwave" },
  { id: "dracula", label: "Dracula" },
  { id: "nord", label: "Nord" },
];

const STORAGE_KEY = "theme";

const ThemeSwitcher = () => {
  const [theme, setTheme] = useState(
    () => localStorage.getItem(STORAGE_KEY) || "light"
  );

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(STORAGE_KEY, theme);
  }, [theme]);

  return (
    <div className="dropdown dropdown-end">
      <div
        tabIndex={0}
        role="button"
        className="btn btn-sm btn-ghost gap-1 normal-case"
        aria-label="Select theme"
      >
        <svg
          className="h-4 w-4"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485"
          />
        </svg>
        <span className="hidden sm:inline">Theme</span>
        <svg
          className="h-3 w-3 opacity-60"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </div>
      <ul
        tabIndex={0}
        className="dropdown-content menu z-50 mt-2 w-44 rounded-box bg-base-100 p-2 shadow-lg border border-base-300"
      >
        {THEMES.map(({ id, label }) => (
          <li key={id}>
            <button
              type="button"
              className={theme === id ? "active" : ""}
              onClick={(e) => {
                setTheme(id);
                e.currentTarget.blur();
              }}
            >
              <span
                data-theme={id}
                className="flex h-4 w-4 items-center rounded-full border border-base-300 bg-base-100 overflow-hidden"
              >
                <span className="h-full w-1/2 bg-primary" />
                <span className="h-full w-1/2 bg-secondary" />
              </span>
              {label}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ThemeSwitcher;
