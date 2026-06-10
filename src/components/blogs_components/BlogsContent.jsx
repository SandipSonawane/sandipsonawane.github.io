import React, { useState, useLayoutEffect, useEffect } from "react";

const BlogsContent = ({ contentRef }) => {
  const [headings, setHeadings] = useState([]);
  const [activeId, setActiveId] = useState(null);

  useEffect(() => {
    function initHeadings() {
      const container = contentRef.current;
      if (!container) {
        // Retry after a short delay if the container isn't mounted yet.
        setTimeout(initHeadings, 100);
        return;
      }
      // Query all heading elements (not just ones with an id)
      const headingElements = container.querySelectorAll("h1, h2, h3, h4");

      // Generate an id if one doesn't exist.
      const headingList = Array.from(headingElements).map((heading) => {
        let id = heading.getAttribute("id");
        if (!id) {
          id = `heading-${heading.textContent
            .replace(/\s+/g, "-")
            .toLowerCase()}`;
          heading.setAttribute("id", id);
        }
        return { id, text: heading.textContent };
      });
      setHeadings(headingList);

      const observer = new IntersectionObserver(
        (entries) => {
          const visibleEntries = entries
            .filter((entry) => entry.isIntersecting)
            .sort(
              (a, b) => a.boundingClientRect.top - b.boundingClientRect.top
            );
          if (visibleEntries.length > 0) {
            const currentId = visibleEntries[0].target.getAttribute("id");
            if (currentId) {
              setActiveId(currentId);
            }
          }
        },
        { rootMargin: "0px", threshold: 1.0 }
      );

      headingElements.forEach((heading) => observer.observe(heading));

      // Cleanup on unmount.
      return () => {
        headingElements.forEach((heading) => observer.unobserve(heading));
      };
    }

    initHeadings();
    

  }, [contentRef]);

  return (
    <div className="w-full sm:w-1/5 text-left ml-0">
      <div className="mb-0 hidden sm:block sticky top-5">
        <p className="font-general-regular text-base-content text-xl font-semibold text-ternary-dark dark:text-ternary-light mb-3">
          Outline
        </p>
        {headings.map((heading) => (
          <div key={heading.id}>
            <hr className="w-[85%] ml-0 border-base-300" />
            {/* <h3
              className={`font-general-regular text-base-content text-md text-ternary-dark dark:text-ternary-light m-2 hover:cursor-pointer ${
                activeId === heading.id ? "font-bold underline text-base-content" : ""
              }`}
              onClick={() => {
                const targetElement = document.getElementById(heading.id);
                if (targetElement) {
                  targetElement.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                  });
                }
              }}
            >
              {heading.text}
            </h3> */}

            {activeId === heading.id ? (
              <blockquote className="w-[85%] mb-0 p-2 border-l-4 bg-base-200 text-base-content border-base-content quote">
                <p
                  className={`font-normal text-base-content text-md text-ternary-dark dark:text-ternary-light ml-1 hover:cursor-pointer`}
                  onClick={() => {
                    const targetElement = document.getElementById(heading.id);
                    if (targetElement) {
                      targetElement.scrollIntoView({
                        behavior: "smooth",
                        block: "start",
                      });
                    }
                  }}
                >
                  {heading.text}
                </p>
              </blockquote>
            ) : (
              //   <h3
              //     className={`font-general-regular text-base-content text-md text-ternary-dark dark:text-ternary-light m-2 hover:cursor-pointer`}
              //     onClick={() => {
              //       const targetElement = document.getElementById(heading.id);
              //       if (targetElement) {
              //         targetElement.scrollIntoView({
              //           behavior: "smooth",
              //           block: "start",
              //         });
              //       }
              //     }}
              //   >
              //     {heading.text}
              //   </h3>

              <blockquote className="w-[85%] mb-0 p-2 border-l-4 bg-base-100 text-base-content border-base-300 quote">
                <p
                  className={`font-normal text-base-content text-md text-ternary-dark dark:text-ternary-light ml-1 hover:cursor-pointer`}
                  onClick={() => {
                    const targetElement = document.getElementById(heading.id);
                    if (targetElement) {
                      targetElement.scrollIntoView({
                        behavior: "smooth",
                        block: "start",
                      });
                    }
                  }}
                >
                  {heading.text}
                </p>
              </blockquote>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default BlogsContent;
