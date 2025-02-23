import React, { useState } from "react";

export const InputEmbeddingSvg = () => {
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  const handleClick = () => {
    const modalCheckbox = document.getElementById("my_modal_3");
    if (modalCheckbox) {
      modalCheckbox.checked = true;
    }
  };

  return (
    <g
      id="inputEmbedding"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
    >
      <rect
        id="Shape"
        x="107.409"
        y="491.13"
        width="89.8792"
        height="37.0851"
        rx="3"
        fillOpacity={isHovered ? "0.2" : "0.03"}
        stroke="#4E49E5"
        strokeWidth="2"
        strokeLinecap="round"
        fill={isHovered ? "blue" : "white"}
      />
    </g>
  );
};

export const InputEmbeddingModal = () => {
  return (
    <>
      <input type="checkbox" id="my_modal_3" className="modal-toggle" />
      <div className="modal" role="dialog">
        <div className="modal-box w-full md:w-3/5 max-w-none">
          <h3 className="text-lg font-bold">Input Embedding</h3>
          <p className="py-4">
            The input embedding layer converts the input tokens into dense
            vectors. Each token is represented as a vector in a continuous
            space, allowing the model to capture semantic relationships between
            words.
          </p>
        </div>
        <label className="modal-backdrop" htmlFor="my_modal_3">
          Close
        </label>
      </div>
    </>
  );
};

