import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { BsTelephone } from "react-icons/bs";

import { viewMerchant } from "../../../../../redux/merchant/merchantActions";
import Loader from "../../../../Layout/Loader";
const MerchantView = ({ mid }) => {
  // hooks
  const dispatch = useDispatch();
  const merchantState = useSelector((state) => state.merchantState);
  const { merchant, loading, selectedMerchant } = merchantState;

  useEffect(() => {
    // if(merchant?._id != mid){
    // dispatch(viewMerchant(mid))
    // }else{
    //   dispatch(viewMerchant(selectedMerchant?._id))
    // }
    dispatch(viewMerchant(mid));
  }, [mid]);

  console.log(merchant);
  return (
    <div className="merchant-create p-5">
      {loading ? (
        <Loader />
      ) : (
        <div className="mb-3">
          <div className="flex justify-between items-center border-b border-solid border-gray-100 pt-4 pb-5">
            <div className="flex items-center">
              <span
                className={`rounded-full text-sm  w-4 h-5 p-6 flex items-center justify-center mr-3 ${
                  merchant?.storeType === "luxury"
                    ? "bg-yellow-100 text-yellow-700"
                    : "bg-blue-100 text-blue-700"
                }`}
              >
                {merchant?.name.charAt(0)}
              </span>
              <span>
                <h1 className="lg:text-xl text-sm font-semibold hover:underline">
                  {merchant?.name}
                </h1>
                <p className="text-zinc-400 text-xs">
                  {merchant?.storeType?.toUpperCase() || "N/A"}
                </p>
              </span>
            </div>
            <Link to={`/merchant/update/${merchant?._id}`}>
              <button className="btn--primary">Edit Merchant</button>
            </Link>
          </div>

          <div className="flex lg:flex-row flex-col py-8">
            <div className="w-full">
              <div className="mb-4">
                <p className="text-zinc-500 text-xs ml-0.5">Main Contact</p>
                <h2 className="text-zinc-600 text-sm">
                  {merchant?.mainContact}
                </h2>
              </div>
              {/* <div className="mb-4">
                <p className="text-zinc-500 text-xs ml-0.5">Aternative Contact</p>
                <h2 className="text-zinc-600 text-sm">{merchant?.internalContacts}</h2>
              </div> */}
            </div>

            <div className="w-full">
              <div className="mb-4">
                <p className="text-zinc-500 text-xs">Company Email</p>
                <h2 className="text-zinc-600 text-sm py-0.5">
                  {merchant?.companyEmail}
                </h2>
              </div>
              <div className="mb-4 text-sm">
                <p className="text-zinc-500 text-xs">Brands</p>
                <h2 className="text-zinc-600 text-sm py-0.5">
                  {merchant?.brands.length || "0"}
                </h2>
              </div>
            </div>
            {/* <div className="w-full">
              <div className="mb-4">
                <p className="text-zinc-500 text-xs mb-1.5">Delivery Agents</p>
                {merchant?.deliveryAgent.map((delivery) => (
                  <h2 key={delivery} className="text-zinc-600 text-sm py-0.5">
                    {delivery}
                  </h2>
                ))}
              </div>
            </div> */}
          </div>
        </div>
      )}
    </div>
  );
};

export default MerchantView;
