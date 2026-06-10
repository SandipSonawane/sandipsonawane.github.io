import React, { useState } from "react";

import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import ImgInfoCards from "./ImgInfoCards";
import ScrollamaMLSide from "./ScrollamaMLSide";
import ScrollamaMRSide from "./ScrollamaMRSide";
import ScrollamaOverlay from "./ScrollamaOverlay";
import {
  atomDark,
  vscDarkPlus,
  base16AteliersulphurpoolLight,
  vs,
} from "react-syntax-highlighter/dist/esm/styles/prism";
import { MdDarkMode, MdLightMode } from "react-icons/md";

const CustomContentHandler = ({ details }) => {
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
    <div className="relative">
      {details.customSection.map((customSection, index) => (
        <React.Fragment key={index}>
          {customSection.type === "infoCardsWithImages" && (
            <ImgInfoCards cardInfo={customSection.cardInfo} />
          )}

          {customSection.type === "code" && (
            <>
              <button
                onClick={toggleTheme}
                className="absolute top-3 right-3 z-10"
              >
                {theme === "vscDarkPlus" ? (
                  <MdDarkMode style={{ color: "white" }} />
                ) : (
                  <MdLightMode />
                )}
              </button>
              <SyntaxHighlighter
                language={customSection.language}
                style={currentStyle}
              >
                {customSection.code}
              </SyntaxHighlighter>
            </>
          )}

          {customSection.type === "quote" && (
            <blockquote className="mb-4 p-4 italic border-l-4 bg-base-200 text-base-content border-orange-700 quote">
              <p className="mb-2">{customSection.quote}</p>
            </blockquote>
          )}

          {customSection.type === "numerical_list" && (
            <ol className="list-decimal pl-4 mb-4 text-base-content font-general-regular text-md text-ternary-dark dark:text-ternary-light ml-8">
              {customSection.numerical_list.map((item, index) => (
                <li key={index}>
                  <strong>{item.bullet}</strong> {item.details}
                </li>
              ))}
            </ol>
          )}

          {customSection.type === "bulleted_list" && (
            <ul className="list-disc pl-4 mb-4 text-base-content font-general-regular text-md text-ternary-dark dark:text-ternary-light ml-8">
              {customSection.bulleted_list.map((item, index) => (
                <li key={index}>
                  <strong>{item.bullet}</strong> {item.details}
                </li>
              ))}
            </ul>
          )}

          {customSection.type === "scrolly" &&
            customSection.position === "left" && (
              <ScrollamaMLSide
                messages={customSection.messages}
                default_svg={customSection.default_svg}
                scrolly_events={customSection.scrolly_events}
              />
            )}

          {customSection.type === "scrolly" &&
            customSection.position === "center" && (
              <ScrollamaOverlay
                messages={customSection.messages}
                default_svg={customSection.default_svg}
                scrolly_events={customSection.scrolly_events}
              />
            )}

          {customSection.type === "scrolly" &&
            customSection.position === "right" && (
              <ScrollamaMRSide
                messages={customSection.messages}
                default_svg={customSection.default_svg}
                scrolly_events={customSection.scrolly_events}
              />
            )}

          {customSection.type === "custom_component" && (
            <customSection.component
              data={[
                21, 51, 51, 53, 50, 50, 50, 50, 35, 78, 87, 27, 12, 15, 75, 72,
              ]}
            />
          )}
        </React.Fragment>
      ))}
    </div>
  );
};

export default CustomContentHandler;
