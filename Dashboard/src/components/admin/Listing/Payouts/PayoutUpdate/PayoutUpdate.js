import React, { useEffect, useState } from "react";
import Loader from "./../../../../Layout/Loader";
import { useDispatch, useSelector } from "react-redux";
import { orderReadMerchant, updateOrder } from "../../../../../redux/orders/ordersActions";
import moment from "moment";

const PayoutUpdate = ({ id }) => {
  const dispatch = useDispatch();
  const orderList = useSelector((state) => state.orderList);
  const { error, loading, singleOrder, success } = orderList;

  const [isPaid, setisPaid] = useState(null);
  const [weight, setweight] = useState(null);
  const [importDuty, setimportDuty] = useState(null);
  const [rawTotal, setrawTotal] = useState(null);
  const [delivery, setdelivery] = useState(null);
  const [transactionId, settransactionId] = useState(null);

  useEffect(() => {
    if (!success) {
      dispatch(orderReadMerchant(id));
    }
    if (singleOrder) {
      setimportDuty(singleOrder.payoutAmounts.importDuty);
      setdelivery(singleOrder.payoutAmounts.delivery);
      setrawTotal(singleOrder.payoutAmounts.rawTotal);
    } else {
      dispatch(orderReadMerchant(id));
    }
  }, [singleOrder, dispatch]);

  const submitHandler = (e) => {
    e.preventDefault();
    let finalObj = {};
    isPaid && (finalObj.isPaid = true);
    transactionId && (finalObj.transactionId = transactionId);
    weight && (finalObj.weight = weight);

    //PAYOUT AMOUNT OBJECT
    let payoutAmounts = {
      importDuty: importDuty,
      delivery: delivery,
      rawTotal,
    };
    // importDuty && (payoutAmounts.importDuty = Number(importDuty) )
    // delivery && (payoutAmounts.delivery = Number(delivery) )
    // rawTotal && (payoutAmounts.rawTotal = Number(rawTotal) )
    //ADDING PAYOUT AMOUNT TO FINAL OBJ
    finalObj.payoutAmounts = payoutAmounts;
    console.log(finalObj);
    dispatch(updateOrder(id, finalObj));
  };
  console.log(singleOrder);
  return (
    <div>
      {loading ? (
        <div className="w-full h-full relative">
          <Loader />
        </div>
      ) : (
        <div className="-fluid payouts__update">
          <form onSubmit={submitHandler} className="">
            <div className="flex flex-col ">
              <div className="payout__update__product  col-lg-12">
                <h5 className="capitalize text-md mb-2">Products :</h5>
                <div className="flex flex-wrap">
                  {singleOrder?.products.map((product) => (
                    <>
                      <div className="flex items-center mb-2 mr-3">
                        <div className="img-res">
                          <img
                            className="h-32 object-contain"
                            src={product.product?.images[0].url}
                            alt=""
                          />
                        </div>
                        <div className="ml-2">
                          <div className="flex items-center">
                            <h5 className="capitalize text-sm text-light mr-2">name :</h5>
                            <p className="text-sm text-zinc-700"> {product.product?.name}</p>
                          </div>
                          <div className="flex items-center">
                            <h5 className="capitalize text-sm text-light mr-2">quantity :</h5>
                            <p className="text-sm text-zinc-700"> {product.quantity}</p>
                          </div>

                          <div className="flex items-center">
                            <h5 className="capitalize text-sm text-light mr-2">price :</h5>
                            <p className="text-sm text-zinc-700"> {product?.price}</p>
                          </div>
                        </div>
                      </div>
                    </>
                  ))}
                </div>
              </div>
              <div className="flex mt-4">
                <div className="lg:w-1/2 w-full px-1.5">
                  <div className="mb-3">
                    <label htmlFor="" className="my-label">
                      Merchant Company Name:
                    </label>
                    <input
                      type="text"
                      value={singleOrder && singleOrder.merchant?.companyName}
                      readOnly={true}
                      className="my-input"
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="" className="my-label">
                      Merchant Return Period:
                    </label>
                    <input
                      type="text"
                      value={singleOrder && singleOrder.merchant.returnPeriod}
                      readOnly={true}
                      className="my-input"
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="" className="my-label">
                      Merchant Contact:
                    </label>
                    <input
                      type="text"
                      value={singleOrder && singleOrder.merchant.mainContact}
                      readOnly={true}
                      className="my-input"
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="" className="my-label">
                      Merchant Currency Type:
                    </label>
                    <input
                      type="text"
                      value={singleOrder && (singleOrder.merchant.currencyType || "Not Available")}
                      readOnly={true}
                      className="my-input"
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="" className="my-label">
                      Delivery Agent:
                    </label>
                    <input
                      type="text"
                      value={singleOrder && (singleOrder.deliveryAgent || "Not Available")}
                      readOnly={true}
                      className="my-input"
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="" className="my-label">
                      Delivery Date:
                    </label>
                    <input
                      type="text"
                      value={
                        singleOrder?.deliveryDate
                          ? moment(singleOrder?.deliveryDate).format("ll")
                          : "Not Available"
                      }
                      readOnly={true}
                      className="my-input"
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="" className="my-label">
                      Return Eligibility Date:
                    </label>
                    <input
                      type="text"
                      value={
                        singleOrder?.returnEligibilityDate
                          ? moment(singleOrder?.returnEligibilityDate).format("ll")
                          : "Not Available"
                      }
                      readOnly={true}
                      className="my-input"
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="" className="my-label">
                      Weight (grams):
                    </label>
                    <input
                      type="number"
                      defaultValue={singleOrder && singleOrder.weight}
                      onChange={(e) => setweight(e.target.value)}
                      className="my-input"
                    />
                  </div>
                </div>
                <div className="lg:w-1/2 w-full px-1.5">
                  <div className="mb-3">
                    <label htmlFor="" className="my-label">
                      Payout Due Date:
                    </label>
                    {/* value={singleOrder && ((singleOrder.price - singleOrder.payoutAmounts.importDuty).toFixed(2))} */}

                    <input
                      type="text"
                      value={
                        singleOrder &&
                        moment(singleOrder.returnEligibilityDate || null)
                          .add(1, "day")
                          .format("ll")
                      }
                      readOnly={true}
                      className="my-input"
                    />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="" className="my-label">
                      Payout Amount:
                    </label>
                    {/* value={singleOrder && ((singleOrder.price - singleOrder.payoutAmounts.importDuty).toFixed(2))} */}

                    <input
                      type="number"
                      value={
                        singleOrder &&
                        (
                          singleOrder?.payoutAmounts?.rawTotal -
                          (singleOrder?.payoutAmounts?.importDuty +
                            singleOrder?.payoutAmounts?.delivery)
                        ).toFixed(2)
                      }
                      readOnly={true}
                      className="my-input"
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="" className="my-label">
                      Delivery Cost:
                    </label>
                    <input
                      type="number"
                      defaultValue={singleOrder && singleOrder?.payoutAmounts?.delivery}
                      onChange={(e) => setdelivery(e.target.value)}
                      className="my-input"
                      min="0"
                      step=".01"
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="" className="my-label">
                      Import Duty:
                    </label>
                    <input
                      type="number"
                      step=".01"
                      defaultValue={singleOrder && singleOrder.payoutAmounts.importDuty}
                      onChange={(e) => setimportDuty(e.target.value)}
                      className="my-input"
                    />
                  </div>

                  {singleOrder && singleOrder.trackingUrl && (
                    <div className="mb-3 ">
                      <label htmlFor="" className="my-label">
                        Payment is Paid:
                      </label>
                      <select
                        className="my-input"
                        defaultValue={singleOrder && singleOrder.isPaid}
                        onChange={(e) => setisPaid(e.target.value)}
                        name="ispaid"
                        id=""
                      >
                        <option value="" aria-readonly={true} disabled>
                          Select Option
                        </option>
                        <option value="true">PAID</option>
                        <option value="false" disabled>
                          NOT PAID
                        </option>
                      </select>
                    </div>
                  )}
                  {((singleOrder && singleOrder.isPaid) || isPaid) && (
                    <div className="mb-3 ">
                      <label htmlFor="" className="my-label">
                        Transaction ID:
                      </label>
                      <input
                        className="my-input"
                        defaultValue={singleOrder && singleOrder.transactionId}
                        readOnly={singleOrder.transactionId && true}
                        onChange={(e) => settransactionId(e.target.value)}
                        name="ispaid"
                        required
                        id=""
                      />
                    </div>
                  )}
                  <button
                    type="submit"
                    style={{ lineHeight: 2 }}
                    className="btn--primary flex items-center "
                  >
                    Update Order
                  </button>
                </div>
              </div>
            </div>
          </form>
          <div></div>
        </div>
      )}
    </div>
  );
};

export default PayoutUpdate;
