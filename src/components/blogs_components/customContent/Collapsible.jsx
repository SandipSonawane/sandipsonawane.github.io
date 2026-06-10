import React, { useState } from "react";

const Collapsible = ({ title, content, initialOpen = false }) => {
  // const [isOpen, setIsOpen] = useState(false);

  // const toggleOpen = () => {
  //   setIsOpen(!isOpen);
  // };

  return (
    // <div
    //   className={`collapse ${isOpen ? "collapse-open" : "collapse-plus"} border-base-300 bg-base-200 border`}
    // >
    //   <div className="collapse-title text-md font-medium text-base-content" onClick={toggleOpen}>
    //     Click to
    //   </div>
    //   <div className="collapse-content">
    //     <p>Content that is revealed when the title is clicked.</p>
    //   </div>
    // </div>

    <div className="bg-base-200 collapse collapse-plus my-2 mx-auto">
      <input type="checkbox" className="peer" defaultChecked={initialOpen} />
      <div className="collapse-title bg-base-300 text-base-content font-bold ">
        {title}
      </div>
      <div className="collapse-content bg-base-300 text-base-content">
        {content}
      </div>
    </div>
  );
};

export default Collapsible;
