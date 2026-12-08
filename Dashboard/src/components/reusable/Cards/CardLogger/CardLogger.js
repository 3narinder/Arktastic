import { useEffect, useState } from "react";

const CardLogger = ({ loggerChart, merchant }) => {
  useEffect(() => {
    merchant && loggerChart.render(document.getElementById("loggerchart"));
  }, [merchant]);
  return (
    <div className="bg-white rounded-md overflow-hidden h-auto shadow-lg mb-5 p-4 mx-2 card-chart">
      <div style={{ width: "100%", height: "100%" }} id="loggerchart"></div>
    </div>
  );
};

export default CardLogger;
