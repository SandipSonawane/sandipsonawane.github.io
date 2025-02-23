import React, { useState } from "react";
import inputEmbedding from "./inputEmbedding.png";
import ImageCenter from "../../../components/blogs_components/customContent/ImageCenter";
import MdxHeadings from "../../../components/blogs_components/customContent/MdxHeadings";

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
    <g id="inputEmbedding" onClick={handleClick}>
      <rect
        id="Shape"
        x="107.409"
        y="491.13"
        width="89.8792"
        height="37.0851"
        rx="3"
        fillOpacity={isHovered ? "0.8" : "0.03"}
        stroke="#4E49E5"
        strokeWidth="2"
        strokeLinecap="round"
        fill={isHovered ? "blue" : "white"}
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
        <div className="modal-box w-full md:w-2/5 max-w-none">
          <MdxHeadings text="Tokenization" level={5} />
          <p className="py-4">
            Tokenization is the process of breaking down text into smaller units
            called tokens. Consider the sentence "I love coding!" - this would
            be broken down into tokens like ["I", "love", "coding", "!"]. Each
            token is then mapped to a unique ID from the model's vocabulary.
            These IDs are used to look up corresponding vectors in the embedding
            layer.
          </p>

          <MdxHeadings text="Input Embedding" level={5} />

          <p className="py-4">
            After tokenization, each token must be converted into a numerical
            format that computers can process. This is done through embeddings -
            a technique that transforms text into vectors (lists of numbers).
            Initially, random values are assigned to these vectors, but they are
            refined during training. At the end, the beauty of embeddings lies
            in how they capture meaning: semantically similar tokens will have
            similar vector representations. For instance, take the sentence
            "Write a story." The tokenizer breaks this into ["I", "love",
            "coding", "!"]. Each of these tokens is then transformed into a
            distinct vector. These vectors preserve meaningful relationships -
            the vector for "I" would be mathematically closer to "love" than to
            "coding" or "!".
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
