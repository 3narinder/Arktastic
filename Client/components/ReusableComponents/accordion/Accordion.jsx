import { BiChevronDown, BiChevronUp } from "react-icons/bi";

import React, { useState } from "react";

const Accordion = ({ title, children, colors }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleAccordion = () => {
    setIsOpen(!isOpen);
  };

  console.log(colors);
  return (
    <div className="border border-gray-300 rounded-lg overflow-hidden mb-4">
      <div
        className={`px-4 py-3 cursor-pointer flex justify-between items-center transition-colors duration-300 ${
          Array.isArray(colors) ? (isOpen ? colors[0] : colors[1]) : "bg-white"
        }`}
        onClick={toggleAccordion}
      >
        <div className="flex">
          <div class="w-2 h-2 rounded-full bg-zinc-400 mt-2 mr-4"></div>
          <h3 className="text-lg font-medium">{title}</h3>
        </div>

        {isOpen ? <BiChevronUp /> : <BiChevronDown />}
      </div>
      <div
        className={`transition-all duration-300 ${
          isOpen ? "md:max-h-96 h-auto" : "max-h-0 overflow-hidden"
        }`}
      >
        {children}
      </div>
    </div>
  );
};

export default Accordion;
