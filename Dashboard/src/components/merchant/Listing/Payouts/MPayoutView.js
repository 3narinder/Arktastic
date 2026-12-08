import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import Loader from "../../../Layout/Loader";
import { orderReadMerchant } from "../../../../redux/orders/ordersActions";
import moment from "moment";
import { SimpleInputField } from "../../../reusable/InputField/InputField";

const MPayoutView = ({ mid }) => {
  const dispatch = useDispatch();
  const orderList = useSelector((state) => state.orderList);
  const { error, loading, singleOrder } = orderList;

  useEffect(() => {
    dispatch(orderReadMerchant(mid));
  }, [dispatch]);

  return (
    <>
      {loading ? (
        <div className="w-full h-full relative">
          <Loader />
        </div>
      ) : (
        <div className="pt-6 px-3">
          <div className="w-full">
            <h5 className="uppercase font-xs mb-2">Products</h5>
            <div className="lg:flex-row flex-col flex lg:items-center justify-between ">
              <>
                {singleOrder?.products.map((product) => (
                  <>
                    <div className="flex items-center mb-2 mr-4">
                      <div className="w-28 h-28">
                        <img
                          src={product.product?.images[0].url}
                          alt={product.product?.name}
                          className="w-full h-full"
                        />
                      </div>
                      <div className="ml-5">
                        <h5 className="font-semibold my-2"> {product.product?.name}</h5>
                        <p className="font-normal text-zinc-500 my-2">
                          Quantity {product.quantity}
                        </p>
                        <p className="font-normal text-zinc-600 my-2"> {product?.product?.price}</p>
                      </div>
                    </div>
                  </>
                ))}
              </>

              <div
                className={`mt-2 lg:mt-0 mr-3 ${
                  singleOrder?.isPaid ? " text-primary" : " text-red-600"
                }`}
              >
                {singleOrder?.isPaid ? "PAID" : "NOT PAID"}
              </div>
            </div>
            <hr />
            <div className="lg:flex-row flex-col flex lg:items-center justify-between mt-4">
              <div className="w-full lg:w-1/2 mr-2">
                <SimpleInputField
                  label="Company Name"
                  type="text"
                  defaultValue={singleOrder && singleOrder.merchant?.companyName}
                  readOnly={true}
                />
                <SimpleInputField
                  label="Return Period"
                  type="text"
                  defaultValue={singleOrder && singleOrder.merchant.returnPeriod}
                  readOnly={true}
                />

                <SimpleInputField
                  label="Delivery Agent"
                  type="text"
                  defaultValue={singleOrder && (singleOrder.deliveryAgent || "N/A")}
                  readOnly={true}
                />
                <SimpleInputField
                  label="Delivery Date"
                  type="text"
                  defaultValue={
                    singleOrder?.deliveryDate
                      ? moment(singleOrder?.deliveryDate).format("ll")
                      : "Not Delivered Yet"
                  }
                  readOnly={true}
                />
                <SimpleInputField
                  label="Return Eligibility Date"
                  type="text"
                  defaultValue={
                    singleOrder?.returnEligibilityDate
                      ? moment(singleOrder?.returnEligibilityDate).format("ll")
                      : "Not Delivered Yet"
                  }
                  readOnly={true}
                />
                <SimpleInputField
                  label="Payout Due Date"
                  type="text"
                  defaultValue={
                    singleOrder &&
                    moment(singleOrder.returnEligibilityDate || null)
                      .add(1, "day")
                      .format("ll")
                  }
                  readOnly={true}
                />
              </div>
              <div className="w-full lg:w-1/2 ml-2">
                <SimpleInputField
                  label="Weight (grams)"
                  type="text"
                  defaultdefaultValue={singleOrder && singleOrder.weight}
                  readOnly={true}
                />
                <SimpleInputField
                  label="Payout Amount"
                  type="text"
                  defaultValue={
                    singleOrder &&
                    (
                      singleOrder?.payoutAmounts?.rawTotal -
                      (singleOrder?.payoutAmounts?.importDuty +
                        singleOrder?.payoutAmounts?.delivery)
                    ).toFixed(2)
                  }
                  readOnly={true}
                />
                <SimpleInputField
                  label="Weight (grams)"
                  type="text"
                  defaultValue={singleOrder && singleOrder.weight}
                  readOnly={true}
                />
                <SimpleInputField
                  label="Delivery Cost"
                  type="text"
                  defaultValue={singleOrder && singleOrder?.payoutAmounts?.delivery}
                  readOnly={true}
                />
                <SimpleInputField
                  label="Import Duty"
                  type="text"
                  defaultValue={singleOrder && singleOrder.payoutAmounts.importDuty}
                  readOnly={true}
                />

                {singleOrder && singleOrder?.isPaid && (
                  <SimpleInputField
                    label="Transaction ID"
                    type="text"
                    defaultValue={singleOrder && singleOrder.transactionId}
                    readOnly={singleOrder.transactionId && true}
                    name="ispaid"
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default MPayoutView;
