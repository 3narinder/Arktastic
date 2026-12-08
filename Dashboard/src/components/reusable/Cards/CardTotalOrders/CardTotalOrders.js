import { useEffect } from "react";

const CardTotalOrders = ({ data, merchant }) => {
  useEffect(() => {
    merchant && data.render(document.getElementById("textchart"));
  }, [merchant]);
  return (
    <div className="bg-white rounded-md overflow-hidden h-auto shadow-lg mb-5 p-4 mx-2 card-top card-center">
      <div style={{ width: "100%", height: "100%"}} className="card-center" id="textchart"></div>
    </div>
  );
};

export default CardTotalOrders;
