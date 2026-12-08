import React, { useState } from "react";

const CardSalesWidget = () => {
  // const [options, setOptions] = useState({
  //   chart: {
  //     id: "revenue",
  //     toolbar: {
  //       show: false,
  //     },
  //     sparkline: {
  //       enabled: true,
  //     },
  //   },
  //   grid: {
  //     show: false,
  //   },
  //   colors: ["#EA5455"],
  //   dataLabels: {
  //     enabled: false,
  //   },
  //   stroke: {
  //     curve: "smooth",
  //     width: 2.5,
  //   },
  //   fill: {
  //     type: "gradient",
  //     gradient: {
  //       shadeIntensity: 0.9,
  //       opacityFrom: 0.7,
  //       opacityTo: 0.5,
  //       stops: [0, 80, 100],
  //     },
  //   },

  //   xaxis: {
  //     labels: {
  //       show: false,
  //     },
  //     axisBorder: {
  //       show: false,
  //     },
  //   },
  //   yaxis: {
  //     labels: {
  //       show: false,
  //     },
  //   },
  //   tooltip: {
  //     x: { show: false },
  //   },
  // });
  // const series = [
  //   {
  //     name: "sales",
  //     data: [10, 15, 7, 12, 3, 16],
  //   },
  // ];
  return (
    <div className="bg-white rounded-md overflow-hidden h-auto shadow-lg mb-5 p-4 mx-2 card-sales">
      {/* <h3>Sales</h3>
      <div className="card-sales__container">
        <div className="card-sales--title">
          <div className="card-sales--icon">
            <span>
              <Icon.TrendingUp />
            </span>
          </div>
          <span>
            55% <div>Quarterly Sales</div>
          </span>
        </div>
        <div className="card-sales--chart">
        </div>
      </div> */}
    </div>
  );
};

export default CardSalesWidget;
