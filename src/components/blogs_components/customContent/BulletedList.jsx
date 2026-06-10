import React from "react";

const BulletedList = ({ listItems }) => {
  if (Array.isArray(listItems) && listItems.every(Array.isArray)) {
    return (
      <ul className="list-disc pl-2 ml-6 mb-4 text-base-content font-general-regular text-md text-ternary-dark dark:text-ternary-light">
        {listItems.map((item, index) => (
          <li key={index} className="my-2">
            <strong className="font-mulish">{item[0]}:</strong> {item[1]}
          </li>
        ))}
      </ul>
    );
  }

  return (
    <ul className="list-disc pl-2 ml-6 mb-4 text-base-content font-general-regular text-md text-ternary-dark dark:text-ternary-light ">
      {listItems.map((item, index) => (
        <li key={index} className="my-2">
          <strong className="font-mulish">{item.bullet}:</strong> {item.details}
        </li>
      ))}
    </ul>
  );
};

export default BulletedList;
