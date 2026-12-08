import React, { useEffect, useState } from "react";

import { listMerchants } from "../../../../../redux/merchant/merchantActions";
import { useDispatch, useSelector } from "react-redux";

import Loader from "../../../../Layout/Loader";
import { Link } from "react-router-dom";
import { Table } from "../../../../reusable/reuseableComponents/Table";
import TableData from "../../../../reusable/reuseableComponents/TableData";

const MerchantList = () => {
  const [isExpanded, setIsExpaned] = useState(false);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(listMerchants());
  }, []);

  const expandCard = (e) => {
    if (isExpanded) {
      setIsExpaned(false);
    } else {
      setIsExpaned(true);
    }
  };
  const merchantState = useSelector((state) => state.merchantState);
  const { merchants, loading } = merchantState;

  return (
    <div className="merchant-list">
      <div className="flex flex-col lg:flex-row">
        {loading ? (
          <Loader />
        ) : merchants ? (
          <Table titles={["merchant", "name", "contact", "email"]}>
            {merchants?.map((singleMerchant) => (
              <>
                <TableData data={singleMerchant} type="merchant">
                  <td className="px-6 py-6 text-xs whitespace-nowrap capitalize">
                    <span>{singleMerchant.companyName}</span>
                  </td>
                  <td className="px-6 py-6 text-xs text-zinc-500 whitespace-nowrap capitalize">
                    <span>{singleMerchant.name}</span>
                  </td>
                  <td className="px-6 py-6 text-xs text-zinc-500 whitespace-nowrap capitalize">
                    <span>{singleMerchant.mainContact}</span>
                  </td>
                  <td className="px-6 py-6 text-xs text-zinc-500 whitespace-nowrap capitalize">
                    <span>{singleMerchant.companyEmail}</span>
                  </td>

                  <div className="flex items-center mt-5 text-xs pr-6">
                    <a href={`/super/merchant/view/${singleMerchant._id}`}>
                      <button
                        id="btn-toggle"
                        onClick={(e) => expandCard(e)}
                        className=" mr-6 mb-2 bg-primary text-white hover:bg-red-300 px-2 py-1 rounded-lg "
                      >
                        Show more
                      </button>
                    </a>
                    <Link to={`/super/orders/${singleMerchant.name}/${singleMerchant._id}`}>
                      <button
                        id="btn-toggle"
                        onClick={(e) => expandCard(e)}
                        className=" mb-2  bg-primary text-white hover:bg-red-300 px-2 py-1 rounded-lg"
                      >
                        orders
                      </button>
                    </Link>
                  </div>
                </TableData>
              </>

              // <div key={singleMerchant._id} className="w-full lg:w-4/12 px-1">
              //   <div className="merchant-list__item">
              //     <div className="merchant-list__item--company">{singleMerchant.companyName}</div>
              //     <div className="merchant-list__item__body">
              //       <div className="merchant-list__item--flex">
              //         <div>
              //           Name: <span>{singleMerchant.name}</span>
              //         </div>
              //       </div>
              //       <div className="merchant-list__item--contact">
              //         Contact: <span>{singleMerchant.mainContact}</span>
              //       </div>
              //       <div className="merchant-list__item--email">
              //         Email: <span>{singleMerchant.companyEmail}</span>
              //       </div>
              //       {/* <div className="merchant-list__item--flex">
              //       <h4>
              //         Sale Amount: <span>$2600</span>
              //       </h4>
              //       <h4>
              //         Total Sales: <span>45</span>
              //       </h4>
              //     </div> */}

              //       <div className="mt-2">
              //         <a href={`/super/merchant/view/${singleMerchant._id}`}>
              //           <button
              //             id="btn-toggle"
              //             onClick={(e) => expandCard(e)}
              //             className="btn--primary mr-2 mb-2"
              //           >
              //             Show more
              //           </button>
              //         </a>
              //         <Link to={`/super/orders/${singleMerchant.name}/${singleMerchant._id}`}>
              //           <button
              //             id="btn-toggle"
              //             onClick={(e) => expandCard(e)}
              //             className="btn--primary mr-2 mb-2"
              //           >
              //             orders
              //           </button>
              //         </Link>
              //       </div>
              //     </div>
              //   </div>
              // </div>
            ))}
          </Table>
        ) : (
          <div>No Merchants Found</div>
        )}
      </div>
    </div>
  );
};

export default MerchantList;
