import React from "react";

const Card = ({ title, image, description, alt }) => {
  return (
    <div className="max-w-sm mt-8 overflow-hidden">
      <img className="w-full" src={image} alt={alt} />
      <div className="px-6 py-4">
        <div className="font-bold text-center text-xl mb-2 uppercase">
          {title}
        </div>
        <p className="text-gray-500 md:text-justify text-center text-base mt-4">
          {description}
        </p>
      </div>
    </div>
  );
};

export default Card;
