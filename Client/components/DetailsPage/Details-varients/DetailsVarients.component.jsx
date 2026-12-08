import React from "react";
import Card from "../../ReusableComponents/single-card/card.components";
const DetailsVarients = ({ varients }) => {
  return (
    <>
      <hr />
      <div className="title">Other Varients</div>
      <div className="flex flex-col md:flex-row mt-2 row-cols-2">
        {varients?.map((product) => (
          <div key={product._id} className="w-full md:w-3/12 p-2">
            <Card singleProduct={product} />
          </div>
        ))}
      </div>
    </>
  );
};

export default DetailsVarients;
