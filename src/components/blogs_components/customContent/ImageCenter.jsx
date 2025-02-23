import React from "react";

const ImageCenter = ({
  image,
  alt = "",
  referenceLink = "",
  referenceTitle = "",
}) => {
  return (
    <>
      <div className="flex flex-col justify-center items-center my-4 rounded-xl">
        <img
          src={image}
          className="rounded-xl cursor-pointer mb-2"
          alt="image"
        />
        <div className="text-center text-md text-gray-600 pb-0 font-medium">
          {alt}
          {referenceLink && (
            <a href={referenceLink} className="text-xs text-gray-400">
              Image Source: 
              {referenceTitle}
            </a>
          )}
        </div>
      </div>
    </>
  );
};

export default ImageCenter;
