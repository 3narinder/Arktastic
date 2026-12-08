import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { listMerchants } from "../../../../redux/merchant/merchantActions";

const PayoutsActions = ({ setMerchant }) => {
  const dispatch = useDispatch();
  const merchantState = useSelector((state) => state.merchantState);
  const { merchants } = merchantState;

  useEffect(() => {
    if (merchants.length < 1) {
      dispatch(listMerchants());
    }
  }, []);
  return (
    <>
      <div className=" flex items-center mb-3">
        {/* <div className="mr-2 ml-2">
                    <select
                        className="my-input"
                        // value={subcategory}
                        // onChange={(e) => setsubcategoryHandler(e.target.value)}
                        name="subcategory"
                        id=""
                    >
                        <option value="" aria-readonly={true} disabled selected>
                            all
                        </option>

                        <option value="true" >paid</option>
                        <option value="false" >unpaid</option>

                    </select>
                </div> */}
        <div className="my-3 ml-1 text-center arrow">
          <select
            className=""
            // value={merchant}
            onChange={(e) => setMerchant(e.target.value)}
            name="merchant"
            id=""
          >
            <option value="" aria-readonly={true} disabled selected>
              merchant
            </option>
            <option value="">ALL</option>
            {merchants?.map((merchantSingle) => (
              <option value={merchantSingle._id}>{merchantSingle.name}</option>
            ))}
          </select>
        </div>
        <hr />
      </div>
    </>
  );
};

export default PayoutsActions;
