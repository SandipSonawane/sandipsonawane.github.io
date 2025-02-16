import React from "react";

const Image = ({ image, alt="" }) => {
  return (
    <>
      <div className="flex flex-col justify-center items-center my-4 rounded-xl">
        <img src={image} className="rounded-xl cursor-pointer mb-2" alt="image" />
        <div className="text-center text-md text-gray-600 pb-4 font-medium">{alt}</div>
      </div>
    </>
  );
};

export default Image;
