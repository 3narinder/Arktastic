import ChartsEmbedSDK from "@mongodb-js/charts-embed-dom";
import CardWelcome from "../../components/reusable/Cards/CardWelcome/CardWelcome";
import CardTotalProducts from "../../components/reusable/Cards/CardTotalProducts/CardTotalProducts";
import { useSelector } from "react-redux";
import CardOrdersReceived from "../../components/reusable/Cards/CardOrdersReceived/CardOrdersReceived";
import CardTrendyProducts from "../../components/reusable/Cards/CardTrendyProducts/CardTrendyProducts";
import CardComingSoon from "../../components/reusable/Cards/CardComingSoon/CardComingSoon";
import _ from "lodash";
import { ENVIRONMENT } from "../../config/keys";
import PermissionWrapper from "../../config/PermissionWrapper";
import { useParams } from "react-router-dom";
import CardLogger from "../../components/reusable/Cards/CardLogger/CardLogger";
import CardTotalIncome from "../../components/reusable/Cards/CardTotalIncome/CardTotalIncome";
import BreadBar from "../../components/elements/Customized/BreadBar";

const SuperDashboard = () => {
  const userState = useSelector((state) => state.userState);
  const { userInfo } = userState;
  const { firstName, lastName } = userInfo;
  let username = firstName + " " + lastName;

  const sdk = new ChartsEmbedSDK({
    baseUrl: "https://charts.mongodb.com/charts-development-zbsej",
  });

  let orderChart,
    topChart,
    totalProducts,
    totalOrders,
    newOrders,
    totalUsers,
    totalDelivery,
    totalEarnings,
    managementLogger;

  orderChart = sdk.createChart({
    chartId:
      ENVIRONMENT === "live"
        ? "ce0b1c2d-7b6d-4c93-b711-a8c1a888093e"
        : "014c9245-072d-42e4-83b4-f73a38a4560c",
    theme: "white",
    showAttribution: false,
    filter: { paymentReceived: true },
  });
  topChart = sdk.createChart({
    chartId:
      ENVIRONMENT === "live"
        ? "c96e2bfd-8e18-4fa0-8f68-f0b0d293aa54"
        : "8fe81a7c-e892-46fd-9c23-581b8382724b",
    theme: "white",
    showAttribution: false,
  });
  totalProducts = sdk.createChart({
    chartId:
      ENVIRONMENT === "live"
        ? "cba89a2d-5eb3-46cf-ae2c-324f689891c9"
        : "76d8d40e-ac22-4741-b2f0-dac585a8e842",
    theme: "white",
    showAttribution: false,
  });
  totalOrders = sdk.createChart({
    chartId:
      ENVIRONMENT === "live"
        ? "f6bbbc65-cce6-455c-b9ea-0ea032435a24"
        : "df7f9026-c657-4f7f-a58d-0e0ef3930591",
    theme: "white",
    showAttribution: false,
    filter: { paymentReceived: true },
  });
  // newOrders = sdk.createChart({
  //   chartId: "5d53a7b0-03ae-4721-a96c-6002b9efdec8",
  //   theme: "white",
  //   showAttribution: false,
  // });
  totalUsers = sdk.createChart({
    chartId:
      ENVIRONMENT === "live"
        ? "689a9724-e77b-4a67-9283-898c89d079a3"
        : "8eb14708-b81a-4488-ba01-946edfdfce6b",
    theme: "white",
    showAttribution: false,
  });

  totalEarnings = sdk.createChart({
    chartId:
      ENVIRONMENT === "live"
        ? "d3c8976d-20ca-45b0-a398-2967b24ddd14"
        : "70ac6b9b-49c5-4d99-ac2a-9f92ccfd221a",
    showAttribution: false,
    theme: "white",
  });

  totalDelivery = sdk.createChart({
    chartId:
      ENVIRONMENT === "live"
        ? "9e007fdb-e16d-4f8c-abfa-af933e3f5f33"
        : "cd0f70e0-9cf8-4e70-bef6-8e4341d09feb",
    showAttribution: false,
    theme: "white",
  });

  managementLogger = sdk.createChart({
    chartId:
      ENVIRONMENT === "live"
        ? "4d304678-de50-4903-a5e8-ccb2954b1dbc"
        : "2ab238af-872f-4779-b3c5-d7c929cebeea",
    showAttribution: false,
    theme: "white",
  });

  return (
    <>
      <BreadBar
        title="ANALYTICS"
        links={[{ name: "Dashboard", url: "/admin" }, { name: "Analytics" }]}
      />

      <main className="">
        <div className="match-height pt-4">
          <div className="flex flex-col lg:flex-row">
            <div className="lg:w-3/12 w-full">
              <CardWelcome username={username} />
            </div>
            <div className="lg:w-9/12 w-full">
              <CardTotalProducts
                totalProducts={totalProducts}
                totalOrders={totalOrders}
                totalUsers={totalUsers}
                merchant={true}
              />
            </div>
          </div>
          <div className="flex flex-col lg:flex-row">
            <div className="lg:w-4/12 w-full">
              <CardOrdersReceived orderChart={orderChart} merchant={true} />
            </div>
            <div className="lg:w-8/12 w-full px-1">
              <CardTrendyProducts topChart={topChart} merchant={true} />
            </div>
          </div>
          <div className="flex flex-col lg:flex-row">
            <div className="lg:w-full w-full px-1">
              <CardLogger loggerChart={managementLogger} merchant={true} />
            </div>
          </div>
          <div className="flex flex-col lg:flex-row">
            <div className="lg:w-full w-full px-1">
              <CardTotalIncome
                totalDelivery={totalDelivery}
                totalEarnings={totalEarnings}
                merchant={true}
              />
            </div>
          </div>
          {/* <div className="flex flex-col lg:flex-row">
        <div className="col-lg-12">
          <CardComingSoon merchant={true} newOrders={newOrders} />
        </div>
      </div> */}
        </div>
      </main>
    </>
  );
};

export default SuperDashboard;
