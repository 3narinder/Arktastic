import React from "react";

const BlogPoster = ({ img }) => {
  return (
    <>
      <div className="mb-16 lg:mt0 md:mt-0 mt-4 w-full h-auto">
        <img className="w-full h-auto" src={img} alt="beauty-product" />
      </div>
    </>
  );
};

export default BlogPoster;
