import MyCheckbox from "../../../reusable/reuseableComponents/MyCheckbox";

const PluginSetting = () => {
  return (
    <>
      <div className="py-8 border-b border-solid border-gray-100">
        <div className="flex pb-6 items-center">
          <div className="w-1/2">
            <h4>
              Seo Exports{" "}
              <span className="bg-zinc-100 ml-3 mr-3 py-1 px-2 rounded-2xl text-xs">Free</span>
            </h4>
            <p className="text-zinc-500 mt-2">
              You can export your products for google and facebook in their Ads format in csv
            </p>
          </div>
          <div className="w-1/2 mt-2">
            <MyCheckbox label="Enable" name="plugins" />
          </div>
        </div>
        <div className="flex pb-6 items-center">
          <div className="w-1/2">
            <h4>
              Monthly Reports{" "}
              <span className="bg-blue-500 ml-3 mr-3 py-1 px-2 rounded-2xl text-xs text-white">
                Paid
              </span>
            </h4>
            <p className="text-zinc-500 mt-2">
              Get report for products analytics from our analytics engine to improve your sales
            </p>
          </div>
          <div className="w-1/2 mt-2">
            <MyCheckbox label="Enable" name="plugins" />
          </div>
        </div>
        <div className="flex pb-6 items-center">
          <div className="w-1/2">
            <h4>
              Shopify Plugin
              <span className="bg-zinc-100 ml-3 mr-3 py-1 px-2 rounded-2xl text-xs">Free</span>
            </h4>
            <p className="text-zinc-500 mt-2">
              Import &amp; Sync your inventory with your shopify shop directly{" "}
              <a className="underline text-blue-500" href="#">
                learn more
              </a>
            </p>
          </div>
          <div className="w-1/2 mt-2">
            <MyCheckbox label="Enable" name="plugins" />
          </div>
        </div>
        <div className="flex pb-6 items-center">
          <div className="w-1/2">
            <h4>
              Woo-Commerce Plugin
              <span className="bg-zinc-100 ml-3 mr-3 py-1 px-2 rounded-2xl text-xs">Free</span>
            </h4>
            <p className="text-zinc-500 mt-2">
              Import &amp; Sync your inventory with your Woo-Commerce shop directly{" "}
              <a className="underline text-blue-500" href="#">
                learn more
              </a>
            </p>
          </div>
          <div className="w-1/2 mt-2">
            <MyCheckbox label="Enable" name="plugins" />
          </div>
        </div>
      </div>
    </>
  );
};

export default PluginSetting;
