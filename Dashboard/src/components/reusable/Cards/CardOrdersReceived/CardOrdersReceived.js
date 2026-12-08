import { useEffect, useState } from "react";

const CardOrdersReceived = ({ orderChart, merchant }) => {
  useEffect(() => {
    merchant && orderChart.render(document.getElementById("chart"));
  }, [merchant]);

  return (
    <div className="bg-white rounded-md overflow-hidden h-auto shadow-lg mb-5 p-4 mx-2 card-chart">
      <div style={{ width: "100%", height: "100%" }} id="chart"></div>
    </div>
  );
};

export default CardOrdersReceived;
