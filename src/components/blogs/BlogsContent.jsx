// import React, { useState, useEffect, useRef } from "react";

// import CustomContentHandler from "./customContent/CustomContentHandler";

// const BlogsContent = ({ blog }) => {
//   const [activeId, setActiveId] = useState(null);
//   const headingRefs = useRef({});

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       (entries) => {
//         const visibleEntries = entries
//           .filter((entry) => entry.isIntersecting)
//           .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

//         if (visibleEntries.length > 0 && visibleEntries[0].target) {
//           const activeId = visibleEntries[0].target.getAttribute("id");
//           if (activeId) {
//             setActiveId(activeId);
//             // console.log(activeId + ' is active');
//           }
//         }
//       },
//       { rootMargin: "0px", threshold: 1.0 }
//     );

//     const refs = Object.values(headingRefs.current);
//     refs.forEach((ref) => {
//       if (ref) observer.observe(ref);
//     });

//     return () => {
//       refs.forEach((ref) => {
//         if (ref) observer.unobserve(ref);
//       });
//     };
//   }, []);

//   return (
//     <>
//       <div className="block sm:flex gap-0 sm:gap-10 mt-12 md:ml-10">
//         <div className="w-full sm:w-1/5 text-left ml-0">
//           <div className="mb-7 hidden sm:block sticky top-10">
//             <p className="font-general-regular text-black text-2xl font-semibold text-ternary-dark dark:text-ternary-light mb-2">
//               Content
//             </p>

//             {blog.details.map((detail) => {
//               return (
//                 <div key={detail.id}>
//                   {detail.heading && (
//                     <hr className="w-[70%] ml-0 border-gray-300" />
//                   )}
//                   <h3
//                     className={`font-general-regular text-black text-md text-ternary-dark dark:text-ternary-light m-2 hover:cursor-pointer ${
//                       activeId === `heading-${detail.heading}`
//                         ? "font-bold underline text-black"
//                         : ""
//                     }`}
//                     onClick={() => {
//                       const targetElement = document.getElementById(
//                         `heading-${detail.heading}`
//                       );
//                       if (targetElement) {
//                         targetElement.scrollIntoView({
//                           behavior: "smooth",
//                           block: "start",
//                         });
//                       }
//                     }}
//                   >
//                     {detail.heading}
//                   </h3>
//                 </div>
//               );
//             })}
//           </div>
//         </div>

//         <div className="w-full sm:w-2/3 text-left mt-10 sm:mt-0 md:mx-10 px-4">
//           {blog.details.map((details) => {
//             return (
//               <div key={details.id} className="relative">
//                 {details.heading && (
//                   <h3
//                     id={`heading-${details.heading}`}
//                     ref={(el) =>
//                       (headingRefs.current[`heading-${details.heading}`] = el)
//                     }
//                     className="text-black text-primary-dark dark:text-primary-light text-xl font-bold mb-4 mt-4"
//                   >
//                     {details.heading}
//                   </h3>
//                 )}

//                 {details.image && (
//                   <>
//                     <img
//                       src={details.image}
//                       alt={details.description}
//                       style={{ maxHeight: "60vh" }}
//                       className="w-auto block mx-auto rounded-md mb-4 shadow-lg"
//                     />
//                     <h3 className="text-center text-gray-500 text-primary-dark dark:text-primary-light text-md font-semi-bold mb-4 mt-0">
//                       {details.description}
//                     </h3>
//                   </>
//                 )}

//                 <p className="text-black mb-6 text-md leading-loose">
//                   {details.details}
//                 </p>

//                 {details.customSection && (
//                   <CustomContentHandler details={details} />
//                 )}
//               </div>
//             );
//           })}
//         </div>
//       </div>

//     </>
//   );
// };

import React, { useState, useLayoutEffect } from "react";

const BlogsContent = ({ contentRef }) => {
  const [headings, setHeadings] = useState([]);
  const [activeId, setActiveId] = useState(null);

  useLayoutEffect(() => {
    function initHeadings() {
      const container = contentRef.current;
      if (!container) {
        // Retry after a short delay if the container isn't mounted yet.
        setTimeout(initHeadings, 100);
        return;
      }
      console.log("container", container);
      // Query all heading elements (not just ones with an id)
      const headingElements = container.querySelectorAll("h1, h2, h3, h4");
      console.log("headingElements", headingElements);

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
      <div className="mb-7 hidden sm:block sticky top-10">
        <p className="font-general-regular text-black text-2xl font-semibold text-ternary-dark dark:text-ternary-light mb-2">
          Content
        </p>
        {headings.map((heading) => (
          <div key={heading.id}>
            <hr className="w-[70%] ml-0 border-gray-300" />
            <h3
              className={`font-general-regular text-black text-md text-ternary-dark dark:text-ternary-light m-2 hover:cursor-pointer ${
                activeId === heading.id ? "font-bold underline text-black" : ""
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
            </h3>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BlogsContent;
