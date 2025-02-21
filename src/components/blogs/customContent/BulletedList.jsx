import React from "react";

const BulletedList = ({ listItems }) => {
  if (Array.isArray(listItems) && listItems.every(Array.isArray)) {
    return (
      <ul className="list-disc pl-2 mb-4 text-black font-general-regular text-md text-ternary-dark dark:text-ternary-light ml-8">
        {listItems.map((item, index) => (
          <li key={index}>
            <strong>{item[0]}:</strong> {item[1]}
          </li>
        ))}
      </ul>
    );
  }

  return (
    <ul className="list-disc pl-2 mb-4 text-black font-general-regular text-md text-ternary-dark dark:text-ternary-light ml-8">
      {listItems.map((item, index) => (
        <li key={index}>
          <strong>{item.bullet}:</strong> {item.details}
        </li>
      ))}
    </ul>
  );
};

export default BulletedList;
