import React from "react";
import { BsChevronLeft, BsChevronRight } from "react-icons/bs";

const BlogSlider = ({ title }) => {
  return (
    <>
      <div className="mb-16 ">
        <div className="mb-8 uppercase text-center font-bold text-xl tracking-wider">{title}</div>

        <div className="md:flex-row flex-col flex items-center justify-between text-base relative">
          <BsChevronLeft className="absolute text-gray-600 font-bold  -left-8 -translate-y-1/2" />

          <div className="h-auto mx-2 w-full lg:mb-6 mb-6">
            <img
              className="h-auto w-full"
              src="https://images.unsplash.com/photo-1525430182374-bf7e61d4f220?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=540&q=80"
            />

            <div className="uppercase text-center tracking-wide mt-4 ">k beauty</div>
          </div>

          <div className="h-auto mx-2 w-full lg:mb-6 mb-6">
            <img
              className="h-auto w-full"
              src="https://images.unsplash.com/photo-1525430182374-bf7e61d4f220?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=540&q=80"
            />

            <div className="uppercase text-center tracking-wide mt-4 ">watches</div>
          </div>

          <div className="h-auto mx-2 w-full lg:mb-6 mb-6">
            <img
              className="h-auto w-full"
              src="https://images.unsplash.com/photo-1525430182374-bf7e61d4f220?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=540&q=80"
            />

            <div className="uppercase text-center tracking-wide mt-4">sunglasses</div>
          </div>

          <div className="h-auto mx-2 w-full lg:mb-6 mb-0">
            <img
              className="h-auto w-full"
              src="https://images.unsplash.com/photo-1525430182374-bf7e61d4f220?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=540&q=80"
            />

            <div className="uppercase text-center tracking-wide mt-4">candles</div>
          </div>

          <BsChevronRight className="absolute text-gray-600 font-bold  -right-8 -translate-y-1/2" />
        </div>
      </div>
    </>
  );
};

export default BlogSlider;
