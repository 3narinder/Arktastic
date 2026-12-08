import _ from "lodash";
import { useEffect } from "react";

const CardTotalIncome = ({ totalDelivery, totalEarnings, merchant }) => {
  useEffect(() => {
    merchant && totalDelivery.render(document.getElementById("deliverychart"));
    merchant && totalEarnings.render(document.getElementById("earningchart"));
  }, [merchant]);
  return (
    <div className="bg-white rounded-md overflow-hidden h-auto shadow-lg mb-5 p-4 mx-2 card-top card-wide">
      <div>
        <div style={{ width: "100%", height: "100%" }} id="earningchart"></div>
      </div>
      <div>
        <div style={{ width: "100%", height: "100%" }} id="deliverychart"></div>
      </div>
    </div>
  );
};

export default CardTotalIncome;
