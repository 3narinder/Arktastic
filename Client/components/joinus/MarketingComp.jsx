import React from "react";

const MarketingComp = ({ src, alt, description, reverse, title }) => {
  return (
    <div className="flex flex-wrap md:items-center justify-between">
      <div className="md:w-1/2 w-full md:flex md:items-center md:justify-center">
        <div
          className={`md:w-3/4 md:h-3/4 w-full h-full px-6  
        `}
        >
          <img className={`w-full h-auto`} src={src} alt={alt} />
        </div>
      </div>

      <div
        className={`${
          reverse ? "md:order-last order-last" : "md:order-first"
        } w-full md:w-1/2 md:py-6 px-16 md:text-left text-center`}
      >
        <h1 className="text-2xl md:text-2xl font-bold tracking-wider text-zinc-800 mb-6 uppercase">
          {title}
        </h1>
        <p className="text-gray-500 text-base mt:mb-8 mb-4 tracking-wide leading-loose">
          {description}
        </p>

        {/* <button className="bg-red-400 md:mt-4 mt-0 capitalize hover:bg-red-600 text-white font-bold py-2 px-4 rounded-2xl">
          click Here
        </button> */}
      </div>
    </div>
  );
};

export default MarketingComp;
