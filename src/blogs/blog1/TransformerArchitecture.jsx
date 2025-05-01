import React, { useState, useRef } from "react";
import TransformerArchitecturePng from "./transformerArchitecture.webp";
import {
  InputEmbeddingSvg,
  InputEmbeddingModal,
} from "./transformer_components/InputEmbedding";
import {
  PositionalEncodingSvg,
  PositionalEncodingModal,
} from "./transformer_components/PositionalEncoding";

import MdxHeadings from "../../components/blogs_components/customContent/MdxHeadings";

const TransformerArchitecture = () => {
  const svgDoc = (
    <svg
      width="444"
      height="621"
      viewBox="0 0 444 621"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      xmlnsXlink="http://www.w3.org/1999/xlink"
      style={{ position: "absolute", top: 0, left: 0 }}
      fillOpacity="0"
    >
      <g id="Group 1" filter="url(#filter0_d_1_10)">
        <g id="image 2" filter="url(#filter1_ddd_1_10)">
          <rect x="6" y="4" width="432" height="608.484" rx="4" fill="white" />
          <rect
            x="6"
            y="4"
            width="432"
            height="608.484"
            rx="4"
            fill="url(#pattern0_1_10)"
          />
        </g>
        {/* <circle
          id="positionalEmbeddingInputs"
          cx="115"
          cy="467"
          r="15"
          fill="#D9D9D9"
          fill-opacity="0.03"
          stroke="#4E49E5"
          stroke-width="2"
        /> */}
        <PositionalEncodingSvg />
        <circle
          id="positionalEmbeddingOutputs"
          cx="329"
          cy="469"
          r="15"
          fill="#D9D9D9"
          fill-opacity="0.03"
          stroke="#4E49E5"
          stroke-width="2"
        />
        <InputEmbeddingSvg />
        <g id="multiHeadAttention">
          <rect
            id="Shape_2"
            x="107.409"
            y="365.14"
            width="89.8792"
            height="37.0851"
            rx="3"
            fill="white"
            fill-opacity="0.03"
            stroke="#4E49E5"
            stroke-width="2"
            stroke-linecap="round"
          />
        </g>
      </g>
      <defs>
        <filter
          id="filter0_d_1_10"
          x="2"
          y="4"
          width="440"
          height="616.484"
          filterUnits="userSpaceOnUse"
          color-interpolation-filters="sRGB"
        >
          <feFlood flood-opacity="0" result="BackgroundImageFix" />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset dy="4" />
          <feGaussianBlur stdDeviation="2" />
          <feComposite in2="hardAlpha" operator="out" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"
          />
          <feBlend
            mode="normal"
            in2="BackgroundImageFix"
            result="effect1_dropShadow_1_10"
          />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="effect1_dropShadow_1_10"
            result="shape"
          />
        </filter>
        <filter
          id="filter1_ddd_1_10"
          x="0"
          y="0"
          width="444"
          height="620.484"
          filterUnits="userSpaceOnUse"
          color-interpolation-filters="sRGB"
        >
          <feFlood flood-opacity="0" result="BackgroundImageFix" />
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
            xlink:href="#image0_1_10"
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
        <div style={{ position: "relative", width: "444px", height: "615px" }}>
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

        <InputEmbeddingModal />
        <PositionalEncodingModal />
      </div>
    </>
  );
};

export default TransformerArchitecture;
