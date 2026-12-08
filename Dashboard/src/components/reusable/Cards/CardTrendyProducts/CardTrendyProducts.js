import { useEffect, useState } from "react";

const CardTrendyProducts = ({ topChart, merchant }) => {
  useEffect(() => {
    merchant && topChart.render(document.getElementById("topchart"));
  }, [merchant]);
  return (
    <div className="bg-white rounded-md overflow-hidden h-auto shadow-lg mb-5 p-4 mx-2 card-chart">
      <div style={{ width: "100%", height: "100%" }} id="topchart"></div>
    </div>
  );
};

export default CardTrendyProducts;
