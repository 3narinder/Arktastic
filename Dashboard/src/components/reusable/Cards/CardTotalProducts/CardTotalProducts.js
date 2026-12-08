import _ from "lodash";
import { useEffect } from "react";

const CardTotalOrders = ({ totalOrders, totalProducts, totalUsers, merchant }) => {
  useEffect(() => {
    merchant && totalOrders.render(document.getElementById("textchart1"));
    merchant && totalProducts.render(document.getElementById("textchart"));
    merchant && _.isEmpty(merchant) && totalUsers.render(document.getElementById("textchart2"));
  }, [merchant]);
  return (
    <div className="bg-white rounded-md overflow-hidden h-auto shadow-lg mb-5 p-4 mx-2 card-top card-wide">
      <div>
        <div style={{ width: "100%", height: "100%" }} id="textchart"></div>
      </div>
      <div>
        <div style={{ width: "100%", height: "100%" }} id="textchart1"></div>
      </div>
      {_.isEmpty(merchant) && (
        <div>
          <div style={{ width: "100%", height: "100%" }} id="textchart2"></div>
        </div>
      )}
    </div>
  );
};

export default CardTotalOrders;
