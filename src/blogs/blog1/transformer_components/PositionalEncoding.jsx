import React, { useState } from "react";
import ImageCenter from "../../../components/blogs_components/customContent/ImageCenter";
import MdxHeadings from "../../../components/blogs_components/customContent/MdxHeadings";

export const PositionalEncodingSvg = () => {
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  const handleClick = () => {
    const modalCheckbox = document.getElementById("PositionalEncodingModal");
    if (modalCheckbox) {
      setTimeout(() => {
        modalCheckbox.checked = true;
      }, 300);
    }
  };
  return (
    <>
      <g
        id="inputEmbedding"
        onClick={handleClick}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <circle
          id="positionalEmbeddingInputs"
          cx="112"
          cy="467"
          r="15.5"
          stroke="#4E49E5"
          stroke-width="2"
          fillOpacity={isHovered ? "0.2" : "0.03"}
          strokeLinecap="round"
          fill={isHovered ? "red" : "white"}
          className="hover:cursor-pointer transition-all duration-300 ease-in-out"
        />
      </g>
    </>
  );
};

export const PositionalEncodingModal = () => {
  return (
    <>
      <input
        type="checkbox"
        id="PositionalEncodingModal"
        className="modal-toggle"
      />
      <div className="modal" role="dialog">
        <div className="modal-box w-full md:w-2/5 max-w-none bg-blue-50">
          <MdxHeadings text="Positional Encoding" level={5} />
          <p className="py-2">
            Positional encoding adds positional information to the input
            embeddings. It helps the model understand the order of words in a
            sequence. The formula for positional encoding is:
            <br />
            PE(pos, 2i) = sin(pos / 10000^(2i/d_model))
          </p>

          <MdxHeadings text="Input Embedding" level={5} />

          {/* <div className="flex justify-center">
            <ImageCenter
              image={inputEmbedding}
              alt=""
              referenceLink=""
              referenceTitle=""
            />
          </div> */}
        </div>
        <label className="modal-backdrop" htmlFor="PositionalEncodingModal">
          Close
        </label>
      </div>
    </>
  );
};
