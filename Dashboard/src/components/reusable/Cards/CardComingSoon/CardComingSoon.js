import { useEffect } from "react";

const CardComingSoon = ({ merchant, newOrders }) => {
  useEffect(() => {
    merchant && newOrders.render(document.getElementById("newchart"));
  }, [merchant]);
  return (
    <div className="bg-white rounded-md overflow-hidden h-auto shadow-lg mb-5 p-4 mx-2 card-chart">
      <div style={{ width: "100%", height: "100%" }} id="newchart"></div>
    </div>
  );
};

export default CardComingSoon;
