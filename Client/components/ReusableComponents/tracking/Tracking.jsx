import React from "react";
import { useSelector } from "react-redux";

const Tracking = ({ time, date, status, detail, check }) => {
  return (
    <div className="flex">
      <h5 className="flex w-20 flex-col mr-5 text-sm md:text-base font-medium">
        {date}
        <span className="font-light text-xs mt-2 text-gray-500">{time}</span>
      </h5>
      <div className="flex flex-col items-center mr-4">
        <div>
          <div className="flex items-center justify-center w-5 h-5 border rounded-full">
            <div className="flex items-center justify-center w-5 h-5 border rounded-full">
              {check ? (
                <div className="flex items-center bg-green-100 text-gray-600 justify-center w-5 h-5 border rounded-full">
                  <svg
                    className="w-6 text-gray-600 "
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <polyline
                      fill="none"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeMiterlimit="10"
                      points="6,12 10,16 18,8"
                    />
                  </svg>
                </div>
              ) : (
                <div className="flex items-center bg-green-100 text-gray-600 justify-center w-5 h-5 border rounded-full"></div>
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="w-8/12 pb-8">
        <p className="text-black mb-2  text-sm md:text-base capitalize md:font-normal font-medium">
          {status}
        </p>
        <p className="text-gray-600 text-xs capitalize">{detail}</p>
      </div>
    </div>
  );
};

export default Tracking;
