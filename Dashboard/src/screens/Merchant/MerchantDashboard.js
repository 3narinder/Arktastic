import ChartsEmbedSDK from "@mongodb-js/charts-embed-dom";
import CardWelcome from "../../components/reusable/Cards/CardWelcome/CardWelcome";
import CardTotalProducts from "../../components/reusable/Cards/CardTotalProducts/CardTotalProducts";
import { useSelector } from "react-redux";
import CardOrdersReceived from "../../components/reusable/Cards/CardOrdersReceived/CardOrdersReceived";
import CardTrendyProducts from "../../components/reusable/Cards/CardTrendyProducts/CardTrendyProducts";
import _ from "lodash";
import { ENVIRONMENT } from "../../config/keys";
const Dashboard = () => {
  const userState = useSelector((state) => state.userState);
  const { userInfo, userData: merchant } = userState;
  // const { firstName, lastName } = userInfo;

  let username = userInfo?.firstName;

  const sdk = new ChartsEmbedSDK({
    baseUrl: "https://charts.mongodb.com/charts-development-zbsej",
  });

  let orderChart, topChart, totalProducts, totalOrders, newOrders;
  if (!_.isEmpty(merchant)) {
    orderChart = sdk.createChart({
      chartId:
        ENVIRONMENT === "live"
          ? "ce0b1c2d-7b6d-4c93-b711-a8c1a888093e"
          : "014c9245-072d-42e4-83b4-f73a38a4560c",
      theme: "white",
      showAttribution: false,
      filter: { merchant: { $oid: merchant._id }, paymentReceived: true },
    });
    topChart = sdk.createChart({
      chartId:
        ENVIRONMENT === "live"
          ? "c96e2bfd-8e18-4fa0-8f68-f0b0d293aa54"
          : "8fe81a7c-e892-46fd-9c23-581b8382724b",
      theme: "white",
      showAttribution: false,
      filter: { merchant: { $oid: merchant._id } },
    });
    totalProducts = sdk.createChart({
      chartId:
        ENVIRONMENT === "live"
          ? "cba89a2d-5eb3-46cf-ae2c-324f689891c9"
          : "76d8d40e-ac22-4741-b2f0-dac585a8e842",
      theme: "white",
      showAttribution: false,
      filter: { merchant: { $oid: merchant._id } },
    });
    totalOrders = sdk.createChart({
      chartId:
        ENVIRONMENT === "live"
          ? "f6bbbc65-cce6-455c-b9ea-0ea032435a24"
          : "df7f9026-c657-4f7f-a58d-0e0ef3930591",
      theme: "white",
      showAttribution: false,
      filter: { merchant: { $oid: merchant._id }, paymentReceived: true },
    });
    // newOrders = sdk.createChart({
    //   chartId: "5d53a7b0-03ae-4721-a96c-6002b9efdec8",
    //   theme: "white",
    //   showAttribution: false,
    //   filter: { merchant: { "$toObjectId": merchant._id } },
    // });
  }

  return (
    <main>
      <div className="match-height">
        <div className="flex flex-col lg:flex-row">
          <div className="w-full lg:w-3/12 px-1">
            <CardWelcome username={username} />
          </div>
          <div className="w-full lg:w-9/12 px-1">
            <CardTotalProducts
              totalProducts={totalProducts}
              totalOrders={totalOrders}
              merchant={merchant}
            />
            {/* </div>
        <div className="col-lg-2"> */}
            {/* <CardTotalOrders data={totalOrders} merchant={merchant} /> */}
          </div>
        </div>
        <div className="flex flex-col lg:flex-row">
          <div className="w-full lg:w-4/12 px-1">
            <CardOrdersReceived orderChart={orderChart} merchant={merchant} />
          </div>
          <div className="w-full lg:w-8/12 px-1">
            <CardTrendyProducts topChart={topChart} merchant={merchant} />
          </div>
        </div>
      </div>
    </main>
  );
};

export default Dashboard;
