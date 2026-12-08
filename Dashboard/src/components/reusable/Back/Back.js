import React from "react";
import { Link } from "react-router-dom";
import { IoIosArrowRoundBack } from "react-icons/io";
const Back = ({ to }) => {
  return (
    <div className="flex items-center pb-4 pt-2 border-b border-solid border-gray-100">
      <Link to={to}>
        <div className="flex bg-blue-100 rounded-full py-2 px-1.5 justify-center items-center ml-1">
          <span className="mr-1 text-xl">
            <IoIosArrowRoundBack />
          </span>
        </div>
      </Link>
    </div>
  );
};

export default Back;
