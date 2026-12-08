import React, { useEffect, useState } from "react";

import { listMerchants } from "../../../../../redux/merchant/merchantActions";
import { useDispatch, useSelector } from "react-redux";

import Loader from "../../../../Layout/Loader";
import { Link } from "react-router-dom";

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
          merchants.map((singleMerchant) => (
            <div key={singleMerchant._id} className="w-full lg:w-4/12 px-1">
              <div className="merchant-list__item">
                <div className="merchant-list__item--company">{singleMerchant.companyName}</div>
                <div className="merchant-list__item__body">
                  <div className="merchant-list__item--flex">
                    <div>
                      Name: <span>{singleMerchant.name}</span>
                    </div>
                  </div>
                  <div className="merchant-list__item--contact">
                    Contact: <span>{singleMerchant.mainContact}</span>
                  </div>
                  <div className="merchant-list__item--email">
                    Email: <span>{singleMerchant.companyEmail}</span>
                  </div>
                  {/* <div className="merchant-list__item--flex">
                    <h4>
                      Sale Amount: <span>$2600</span>
                    </h4>
                    <h4>
                      Total Sales: <span>45</span>
                    </h4>
                  </div> */}

                  <div className="mt-2">
                    <a href={`/merchant/view/${singleMerchant._id}`}>
                      <button
                        id="btn-toggle"
                        onClick={(e) => expandCard(e)}
                        className="btn--primary mr-2 mb-2"
                      >
                        Show more
                      </button>
                    </a>
                    <Link to={`/admin/orders/${singleMerchant.name}/${singleMerchant._id}`}>
                      <button
                        id="btn-toggle"
                        onClick={(e) => expandCard(e)}
                        className="btn--primary mr-2 mb-2"
                      >
                        orders
                      </button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div>No Merchants Found</div>
        )}
      </div>
    </div>
  );
};

export default MerchantList;
