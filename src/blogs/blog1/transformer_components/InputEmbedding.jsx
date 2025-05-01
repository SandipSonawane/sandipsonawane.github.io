import React, { useState } from "react";
import ImageCenter from "../../../components/blogs_components/customContent/ImageCenter";
import MdxHeadings from "../../../components/blogs_components/customContent/MdxHeadings";

import inputEmbedding from "./inputEmbedding.png";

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
      setTimeout(() => {
        modalCheckbox.checked = true;
      }, 300);
    }
  };

  return (
    <g
      id="inputEmbedding"
      onClick={handleClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <rect
        id="Shape"
        x="100.409"
        y="491.13"
        width="96.8792"
        height="37.0851"
        rx="3"
        fillOpacity={isHovered ? "0.2" : "0.03"}
        // stroke="#4E49E5"
        strokeWidth="2"
        strokeLinecap="round"
        fill={isHovered ? "red" : "white"}
        className="hover:cursor-pointer transition-all duration-300 ease-in-out"
      />
    </g>
  );
};

export const InputEmbeddingModal = () => {
  return (
    <>
      <input type="checkbox" id="my_modal_3" className="modal-toggle" />
      <div className="modal" role="dialog">
        <div className="modal-box w-full md:w-2/5 max-w-none bg-blue-50">
          <MdxHeadings text="Tokenization" level={5} />
          <p className="py-2">
            Tokenization breaks text into tokens. "I love coding!" becomes ["I",
            "love", "coding", "!"]. Each token is then assigned a unique ID from
            the model's vocabulary (e.g., GPT-2 has 50,257 tokens). These IDs
            are used to find the token's vector in the embedding layer.
          </p>

          <MdxHeadings text="Input Embedding" level={5} />

          <p className="py-2">
            Following tokenization, each token is transformed into a vector with
            n dimensions (n=768 for GPT-2). The values within these vectors are
            initially random but are adjusted during the training process.
            Consequently, the input embedding layer of GPT-2 contains roughly 39
            million parameters (50,257 tokens x 768 dimensions).
          </p>

          <p className="py-2">
            Ultimately, embeddings capture meaning. Tokens with similar meanings
            have similar vector representations. For example, in the sentence "I
            love coding!", the tokens ["I", "love", "coding", "!"] are
            transformed into vectors. The vector for "I" will be mathematically
            closer to "love" than to "coding" or "!".
          </p>

          <div className="flex justify-center">
            <ImageCenter
              image={inputEmbedding}
              alt=""
              referenceLink=""
              referenceTitle=""
            />
          </div>
        </div>
        <label className="modal-backdrop" htmlFor="my_modal_3">
          Close
        </label>
      </div>
    </>
  );
};
