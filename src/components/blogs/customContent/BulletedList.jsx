import React from 'react';

const BulletedList = ({ listItems }) => {
  return (
    <ul className="list-disc pl-4 mb-4 text-black font-general-regular text-md text-ternary-dark dark:text-ternary-light ml-8">
      {listItems.map((item, index) => (
        <li key={index}>
          <strong>{item.bullet}</strong> {item.details}
        </li>
      ))}
    </ul>
  );
};

export default BulletedList;