// filepath: /c:/Users/Sandi/Stats MS/My Projects/react-test-blog-website/my-react-blog-website/src/blogs/Blog1/TransformerArchitecture.jsx
import React, { useState, useRef } from "react";
import TransformerArchitecturePng from "./transformerArchitecture.webp";

const TransformerArchitecture = () => {
  const [isInputBoxHovered, setIsInputBoxHovered] = useState(false);
  const hoverTimeoutRef = useRef(null);

  const handleMouseEnterInputBox = () => {
    setIsInputBoxHovered(true);
    hoverTimeoutRef.current = setTimeout(() => {
      const modalCheckbox = document.getElementById("my_modal_3");
      if (modalCheckbox) {
        modalCheckbox.checked = true;
      }
    }, 1000);
  };

  const handleMouseLeaveInputBox = () => {
    setIsInputBoxHovered(false);
    // if (hoverTimeoutRef.current) {
    //   clearTimeout(hoverTimeoutRef.current);
    //   hoverTimeoutRef.current = null;
    // }
    // const modalCheckbox = document.getElementById("my_modal_3");
    // if (modalCheckbox) {
    //   modalCheckbox.checked = false;
    // }
  };

  const svgDoc = (
    <svg
      width="460"
      height="637"
      viewBox="0 0 460 637"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      xmlnsXlink="http://www.w3.org/1999/xlink"
      style={{ position: "absolute", top: 0, left: 0 }}
      fillOpacity="0"
    >
      <g id="Group 1">
        <g
          id="input-embedding-box"
          onMouseEnter={handleMouseEnterInputBox}
          onMouseLeave={handleMouseLeaveInputBox}
        >
          <rect
            id="Shape"
            x="91"
            y="498"
            width="136"
            height="112"
            rx="6"
            fill={isInputBoxHovered ? "blue" : "white"}
            fillOpacity="0.1"
            stroke="blue"
            strokeWidth="2"
          />
        </g>
      </g>
      <defs>
        <filter
          id="filter0_ddd_1_10"
          x="0"
          y="0"
          width="460"
          height="636.484"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset dy="2" />
          <feGaussianBlur stdDeviation="3" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"
          />
          <feBlend
            mode="normal"
            in2="BackgroundImageFix"
            result="effect1_dropShadow_1_10"
          />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset />
          <feGaussianBlur stdDeviation="1" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.08 0"
          />
          <feBlend
            mode="normal"
            in2="effect1_dropShadow_1_10"
            result="effect2_dropShadow_1_10"
          />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feMorphology
            radius="1"
            operator="dilate"
            in="SourceAlpha"
            result="effect3_dropShadow_1_10"
          />
          <feOffset />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.2 0"
          />
          <feBlend
            mode="normal"
            in2="effect2_dropShadow_1_10"
            result="effect3_dropShadow_1_10"
          />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="effect3_dropShadow_1_10"
            result="shape"
          />
        </filter>
        <pattern
          id="pattern0_1_10"
          patternContentUnits="objectBoundingBox"
          width="1"
          height="1"
        >
          <use
            xlinkHref="#image0_1_10"
            transform="scale(0.00137552 0.000976562)"
          />
        </pattern>
      </defs>
    </svg>
  );

  return (
    <>
      <h1 className="text-2xl font-bold mb-4 font-mulish">
        Transformer Architecture
      </h1>
      <div className="justify-center items-center flex flex-col">
        <div style={{ position: "relative", width: "460px", height: "637px" }}>
          <img
            src={TransformerArchitecturePng}
            alt="Transformer Architecture"
            style={{
              width: "100%",
              height: "100%",
              position: "absolute",
              top: 0,
              left: 0,
            }}
            className="border border-black rounded-2xl shadow-lg"
          />
          {svgDoc}
        </div>

        {/* The button to open modal */}
        {/* <label htmlFor="my_modal_3" className="btn">
          open modal
        </label> */}

        <input type="checkbox" id="my_modal_3" className="modal-toggle" />
        <div className="modal" role="dialog">
          <div className="modal-box w-full md:w-3/5 max-w-none">
            <h3 className="text-lg font-bold">Hello!</h3>
            <p className="py-4">This modal works with a hidden checkbox!</p>
          </div>
          <label className="modal-backdrop" htmlFor="my_modal_3">
            Close
          </label>
        </div>
      </div>
    </>
  );
};

export default TransformerArchitecture;
