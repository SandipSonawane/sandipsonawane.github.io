import React from "react";

const NumberedList = ({ listItems }) => {
  // Check if listItems is an array of arrays
  if (Array.isArray(listItems) && listItems.every(Array.isArray)) {
    return (
      <ol className=" list-decimal pl-2 mb-4 text-base-content font-general-regular text-md text-ternary-dark dark:text-ternary-light ml-6">
        {listItems.map((item, index) => (
          <li key={index} className="my-2">
            <strong className="font-mulish">{item[0]}:</strong> {item[1]}
          </li>
        ))}
      </ol>
    );
  }

  // If listItems is in the original format
  return (
    <ol className="list-decimal pl-2 mb-4 text-base-content font-general-regular text-md text-ternary-dark dark:text-ternary-light ml-6">
      {listItems.map((item, index) => (
        <li key={index} className="my-2">
          <strong className="font-mulish">{item.bullet}:</strong> {item.details}
        </li>
      ))}
    </ol>
  );
};

export default NumberedList;
