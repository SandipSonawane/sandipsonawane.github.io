import React from "react";

const ImageCenter = ({
  image,
  alt = "",
  referenceLink = "",
  referenceTitle = "",
}) => {
  return (
    <>
      <div className="flex flex-col justify-center items-center my-2 rounded-xl border border-base-300 p-4">
        <img
          src={image}
          className="rounded-xl cursor-pointer mb-2"
          alt="image"
        />
        <div className="text-center text-md text-base-content/70 pb-0 font-medium">
          {alt} <> </>
          {referenceLink && (
            <a href={referenceLink} className="text-xs text-base-content/50">
              Source : <> </>{" "}
              <span className="underline">{referenceTitle}</span>
            </a>
          )}
        </div>
      </div>
    </>
  );
};

export default ImageCenter;
