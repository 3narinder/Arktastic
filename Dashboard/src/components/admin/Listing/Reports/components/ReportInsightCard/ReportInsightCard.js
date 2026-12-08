import React from "react";
import { AiOutlineEye } from "react-icons/ai";
import { BsBagCheck } from "react-icons/bs";

const ReportInsightCard = ({ advance }) => {
  return (
    <div className="px-4 py-4 h-auto rounded-md mb-6 text-sm bg-white shadow-sm">
      <div className="">
        <div className="h-36 text-center w-auto mx-auto mb-4">
          <img className="h-36 mx-auto w-auto" src={advance?.image} />
        </div>
        <div className="mb-4 text-sm leading-5 font-semibold tracking-wide justify-center text-zinc-600">
          {" "}
          {advance?._id}
        </div>
      </div>

      <div className="flex items-center justify-between mx-1 mb-4">
        <div className="flex items-center">
          <AiOutlineEye className="mr-1 text-base text-red-500" />
          <div className=" text-sm  text-zinc-600">Views: {advance?.count}</div>
        </div>

        <div className="flex items-center">
          <BsBagCheck className="mr-1 text-primary" />

          <div className="text-sm  text-zinc-600">Sold: {advance?.sold}</div>
        </div>
      </div>

      <div className="py-1 text-sm text-center bg-teal-400 text-white rounded-md">
        Conversion rate: {advance?.percentage.toFixed(2)} %
      </div>
    </div>
  );
};

export default ReportInsightCard;
