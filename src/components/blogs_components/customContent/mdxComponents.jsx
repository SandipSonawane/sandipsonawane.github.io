import React from "react";
import MdxHeadings from "./MdxHeadings";
import CodeBlock from "./CodeBlock";

// Maps plain markdown elements to the site's blog styling, so posts can be
// written in pure markdown instead of JSX. Passed to MDXProvider in Blog.jsx.

const bodyText =
  "text-base-content font-general-regular text-md text-ternary-dark dark:text-ternary-light";

// Flatten heading children (which may contain inline elements) to plain text
// so MdxHeadings can build its anchor id.
const textOf = (children) =>
  React.Children.toArray(children)
    .map((child) =>
      typeof child === "string" || typeof child === "number"
        ? String(child)
        : textOf(child.props?.children)
    )
    .join("");

const heading = (level) => {
  const Heading = ({ children }) => (
    <MdxHeadings text={textOf(children)} level={level} />
  );
  Heading.displayName = `MarkdownH${level}`;
  return Heading;
};

// Fenced code blocks arrive as <pre><code className="language-x">...</code></pre>.
const Pre = ({ children, ...rest }) => {
  const child = React.Children.toArray(children)[0];
  if (!child?.props) return <pre {...rest}>{children}</pre>;
  const { className = "", children: code } = child.props;
  const language = className.replace("language-", "") || "text";
  return (
    <div className="relative my-4">
      <CodeBlock language={language} code={String(code).trimEnd()} />
    </div>
  );
};

const mdxComponents = {
  h1: heading(1),
  h2: heading(2),
  h3: heading(3),
  h4: heading(4),
  h5: heading(5),
  h6: heading(6),
  p: (props) => <p className={`mb-4 ${bodyText}`} {...props} />,
  ul: (props) => (
    <ul className={`list-disc pl-2 ml-6 mb-4 ${bodyText}`} {...props} />
  ),
  ol: (props) => (
    <ol className={`list-decimal pl-2 ml-6 mb-4 ${bodyText}`} {...props} />
  ),
  li: (props) => <li className="my-2" {...props} />,
  strong: (props) => <strong className="font-mulish font-bold" {...props} />,
  a: (props) => (
    <a
      className="underline text-base-content hover:text-base-content/70"
      target="_blank"
      rel="noreferrer"
      {...props}
    />
  ),
  blockquote: (props) => (
    <blockquote
      className="my-4 p-4 italic border-l-4 bg-base-200 text-base-content border-base-content quote"
      {...props}
    />
  ),
  hr: () => <hr className="my-6 border-base-300" />,
  pre: Pre,
  code: (props) => (
    <code
      className="px-1.5 py-0.5 rounded bg-base-200 text-base-content text-sm"
      {...props}
    />
  ),
  table: (props) => (
    <div className="overflow-x-auto mb-5 mt-1">
      <table
        className="w-full border-collapse border border-base-300 text-sm text-left"
        {...props}
      />
    </div>
  ),
  th: (props) => (
    <th className="bg-base-300 px-4 py-2 border border-base-300 font-bold" {...props} />
  ),
  td: (props) => (
    <td className="px-4 py-2 border border-base-300" {...props} />
  ),
  tr: (props) => <tr className="even:bg-base-200" {...props} />,
  // Markdown images render centered in a card, with the alt text as caption
  // (same look as the ImageCenter component). Spans keep the markup valid
  // inside the surrounding <p>.
  img: ({ src, alt }) => (
    <span className="flex flex-col justify-center items-center my-4 rounded-xl border border-base-300 p-4">
      <img src={src} className="rounded-xl mb-2" alt={alt || "image"} />
      {alt && (
        <span className="text-center text-md text-base-content/70 font-medium">
          {alt}
        </span>
      )}
    </span>
  ),
};

export default mdxComponents;
