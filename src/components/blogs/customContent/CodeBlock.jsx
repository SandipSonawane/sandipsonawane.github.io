import React, { useState } from "react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import {
  vscDarkPlus,
  base16AteliersulphurpoolLight,
} from "react-syntax-highlighter/dist/esm/styles/prism";
import { MdDarkMode, MdLightMode } from "react-icons/md";

const CodeBlock = ({ language, code }) => {
  const [theme, setTheme] = useState("vscDarkPlus");

  const toggleTheme = () => {
    setTheme((currentTheme) =>
      currentTheme === "vscDarkPlus"
        ? "base16AteliersulphurpoolLight"
        : "vscDarkPlus"
    );
  };

  const currentStyle =
    theme === "vscDarkPlus" ? vscDarkPlus : base16AteliersulphurpoolLight;

  return (
    <>
      <button onClick={toggleTheme} className="absolute top-3 right-3 z-10">
        {theme === "vscDarkPlus" ? (
          <MdDarkMode style={{ color: "white" }} />
        ) : (
          <MdLightMode />
        )}
      </button>
      <SyntaxHighlighter language={language} style={currentStyle}>
        {code}
      </SyntaxHighlighter>
    </>
  );
};

export default CodeBlock;