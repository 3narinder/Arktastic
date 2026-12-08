import { useEffect, useState } from "react";
import { createSelectorHook, useDispatch, useSelector } from "react-redux";
import { updateMerchant, viewMerchant } from "../../../../../redux/merchant/merchantActions";
import { Formik, Field, Form, ErrorMessage } from "formik";
import { v4 as uuidv4 } from "uuid";
import Loader from "../../../../Layout/Loader";

const MerchantUpdate = ({ mid }) => {
  const dispatch = useDispatch();
  const merchantState = useSelector((state) => state.merchantState);
  const { merchant, loading, success } = merchantState;

  const initialWeight = {
    _id: uuidv4(),
    minWeight: 0,
    maxWeight: 1,
    nativePrice: 0,
    audPrice: 0,
  };

  const [weightBrackets, setweightBrackets] = useState([]);
  const [expectedDeliveryStart, setexpectedDeliveryStart] = useState(null);
  const [expectedDeliveryEnd, setexpectedDeliveryEnd] = useState(null);

  useEffect(() => {
    if (mid && !merchant) {
      dispatch(viewMerchant(mid));
    } else {
      // setexpectedDelivery(merchant.expectedDelivery)
      // console.log(expectedDelivery)
      if (merchant?.weightBrackets?.length >= 1) {
        setweightBrackets(merchant.weightBrackets);
      }
      if (merchant && merchant?.expectedDelivery) {
        let arr = merchant?.expectedDelivery?.split("/");
        setexpectedDeliveryStart(arr[0]);
        setexpectedDeliveryEnd(arr[1]);
      }
    }
  }, [mid, merchant, success, dispatch]);

  // console.log(weightBrackets)

  const handleSubmit = (values) => {
    //removeing  id
    let removeIds = [...weightBrackets];
    const finalweightBrackets = removeIds.map((weight) => {
      delete weight._id;
      return weight;
    });
    let finalObj = {
      ...values,
      weightBrackets: finalweightBrackets,
    };
    finalObj.payoutCalculationType === "BRANDBASED" && (finalObj.cutPercentage = 0);
    // Setting expectedDelivery if there is any change in state
    if (expectedDeliveryStart && expectedDeliveryEnd) {
      finalObj.expectedDelivery = `${expectedDeliveryStart}/${expectedDeliveryEnd}`;
    }
    dispatch(updateMerchant(mid, finalObj));
  };
  const handleAddFields = () => {
    const length = weightBrackets?.length - 1;
    if (weightBrackets?.length < 1) {
      setweightBrackets([initialWeight]);
      return;
    }

    setweightBrackets([
      ...weightBrackets,
      {
        _id: uuidv4(),
        minWeight: weightBrackets[length].minWeight + 1,
        maxWeight: weightBrackets[length].maxWeight + 1,
        nativePrice: 0,
        audPrice: 0,
      },
    ]);
  };

  const handleRemoveFields = () => {
    if (weightBrackets.length == 1) return false;
    // console.log(...weightBrackets)
    // console.log(...weightBrackets)
    const removeLast = [...weightBrackets];
    removeLast.splice(weightBrackets.length - 1, 1);
    setweightBrackets(removeLast);
  };

  const handleChangeBrackets = (id, e) => {
    const { name, value } = e.target;
    const newWeightArray = weightBrackets.map((weight) => {
      if (weight._id == id) {
        weight[name] = Number(value);
      }
      return weight;
    });
    setweightBrackets(newWeightArray);
    // console.log(weightBrackets)
  };
  return (
    <>
      <div>
        {loading ? (
          <Loader />
        ) : (
          <div className="default-style p-0 md:p-5">
            <Formik
              // enableReinitialize={true}
              initialValues={{
                name: merchant?.name,
                companyEmail: merchant?.companyEmail,
                internalContacts: merchant?.internalContacts,
                mainContact: merchant?.mainContact,
                payoutPeriod: merchant?.payoutPeriod,
                returnPeriod: merchant?.returnPeriod,
                cutPercentage: merchant?.cutPercentage,
                payoutCalculationType: merchant?.payoutCalculationType,
                currencyType: merchant?.currencyType,
                // startDate:startDate,
              }}
              onSubmit={handleSubmit}
            >
              <Form className="flex flex-col lg:flex-row" autoComplete="off">
                <div className="lg:w-1/2 w-full px-1.5">
                  <div className="mb-3">
                    <label htmlFor="" className="my-label">
                      Company Name:
                    </label>
                    <Field
                      type="text"
                      className="my-input"
                      placeholder="Enter coupon name"
                      name="name"
                    />
                    {/* <ErrorMessage
                                                component="h4"
                                                className="text-red-400"
                                                name="companyEmail"
                                            /> */}
                  </div>
                  <div className="mb-3">
                    <label htmlFor="" className="my-label">
                      Company Email:
                    </label>
                    <Field
                      type="text"
                      className="my-input"
                      // value={collectionType}
                      // onChange={(e) => setcollectionType(e.target.value)}
                      name="companyEmail"
                      id=""
                    ></Field>
                    <ErrorMessage
                      component="h4"
                      className="text-red-400 text-xs"
                      name="couponType"
                    />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="" className="my-label">
                      Main Contact:
                    </label>
                    <Field
                      type="text"
                      className="my-input"
                      // value={collectionType}
                      // onChange={(e) => setcollectionType(e.target.value)}
                      name="mainContact"
                      id=""
                    ></Field>
                    <ErrorMessage
                      component="h4"
                      className="text-red-400 text-xs"
                      name="couponType"
                    />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="" className="my-label">
                      Internal Contact:
                    </label>
                    <Field
                      type="text"
                      className="my-input"
                      // value={collectionType}
                      // onChange={(e) => setcollectionType(e.target.value)}
                      name="internalContacts"
                      id=""
                    ></Field>
                    <ErrorMessage
                      component="h4"
                      className="text-red-400 text-xs"
                      name="couponType"
                    />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="" className="my-label">
                      Currency Type :
                    </label>
                    <Field type="text" className="my-input" name="currencyType" placeholder="" />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="" className="my-label">
                      Payout Period :
                    </label>
                    <Field
                      type="text"
                      className="my-input"
                      name="payoutPeriod"
                      placeholder=""
                      min="0"
                    />
                  </div>

                  {merchant?.payoutCalculationType === "MERCHANTBASED" && (
                    <div className="mt-2">
                      <label htmlFor="" className="my-label">
                        Merchant cut Percentage :
                      </label>
                      <Field
                        type="number"
                        className="my-input"
                        placeholder="Ex. 10,20,50"
                        step=".01"
                        min="0"
                        name="cutPercentage"
                      />
                    </div>
                  )}
                </div>
                <div className="lg:w-1/2 w-full px-1.5">
                  <div className="weightbracket  mt-3">
                    <div className="weightbracket__heading flex mb-3 items-center justify-between">
                      <div>
                        <h3 className="text-md text-zinc-500 ml-3">weight brackets :</h3>
                      </div>
                      <div className="flex">
                        <p className="btn--secondary mr-4" onClick={handleAddFields}>
                          Add New Field
                        </p>
                        <p className="btn--secondary" onClick={handleRemoveFields}>
                          Remove Field
                        </p>
                      </div>
                    </div>
                    <div className="py-4 mt-2">
                      <table>
                        <thead>
                          <tr>
                            <th>
                              <h5 className="lowercase text-zinc-600 font-normal text-sm">
                                minimum
                              </h5>
                            </th>
                            <th>
                              <h5 className="lowercase text-zinc-600 font-normal text-sm">
                                maximum
                              </h5>
                            </th>
                            <th>
                              <h5 className="lowercase text-zinc-600 font-normal text-sm">
                                native Price
                              </h5>
                            </th>
                            <th>
                              <h5 className="lowercase text-zinc-600 font-normal text-sm">
                                aud Price
                              </h5>
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {weightBrackets.length >= 1 &&
                            weightBrackets?.map((weight, index) => (
                              <tr>
                                <td>
                                  <input
                                    type="number"
                                    name="minWeight"
                                    className="my-input"
                                    required
                                    defaultValue={weight?.minWeight}
                                    onChange={(e) => handleChangeBrackets(weight._id, e)}
                                  />
                                </td>
                                <td>
                                  <input
                                    type="number"
                                    name="maxWeight"
                                    className="my-input"
                                    required
                                    defaultValue={weight?.maxWeight}
                                    onChange={(e) => handleChangeBrackets(weight._id, e)}
                                  />
                                </td>
                                <td>
                                  <input
                                    name="nativePrice"
                                    className="my-input"
                                    required
                                    defaultValue={weight?.nativePrice}
                                    type="number"
                                    min="0"
                                    onChange={(e) => handleChangeBrackets(weight._id, e)}
                                  />
                                </td>
                                <td>
                                  <input
                                    name="audPrice"
                                    className="my-input"
                                    required
                                    defaultValue={weight?.audPrice}
                                    type="number"
                                    min="0"
                                    onChange={(e) => handleChangeBrackets(weight._id, e)}
                                  />
                                </td>
                              </tr>
                            ))}
                        </tbody>
                      </table>
                      {/* <span className="text-red-400">{formErrors["sizeRows"]}</span> */}
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    <div className="col">
                      <label htmlFor="" className="my-label">
                        Merchant payout Calculation Type :
                      </label>
                      <Field
                        as="select"
                        className="my-input"
                        // value={payoutCalculationType}
                        // onChange={(e) => setcollectionType(e.target.value)}
                        name="payoutCalculationType"
                        id=""
                      >
                        <option value="" aria-readonly={true} disabled>
                          Select Type
                        </option>
                        <option value="MERCHANTBASED">MERCHANT BASED</option>
                        <option value="BRANDBASED">BRAND BASED</option>
                        <option value="COMPOSITE">COMPOSITE</option>
                      </Field>
                    </div>
                  </div>

                  <div className="flex align-items-center mt-3">
                    <div className="">
                      <label htmlFor="" className="my-label">
                        Expected Delivery (In days):
                      </label>
                      <select
                        as="select"
                        className="my-input"
                        value={expectedDeliveryStart}
                        onChange={(e) => setexpectedDeliveryStart(e.target.value)}
                        name="payoutCalculationType"
                        id=""
                      >
                        <option value="" aria-readonly={true} selected disabled>
                          Select Days
                        </option>
                        {new Array(31).fill().map((key, index) => (
                          <option value={index + 1}>{index + 1}</option>
                        ))}
                      </select>
                    </div>
                    <h4 className="text-upper mx-2 my-auto">to</h4>
                    <div className="ml-1 mt-5">
                      {/* <label htmlFor="" className="my-label">
                      Expected Delivery (TO):
                      </label> */}
                      <select
                        as="select"
                        className="my-input"
                        value={expectedDeliveryEnd}
                        onChange={(e) => setexpectedDeliveryEnd(e.target.value)}
                        name="payoutCalculationType"
                        id=""
                      >
                        <option value="" aria-readonly={true} selected disabled>
                          Select Days
                        </option>
                        {new Array(31).fill().map((key, index) => (
                          <option value={index + 1}>{index + 1}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="col mt-3">
                    <div>
                      <button style={{ lineHeight: 2 }} className="btn--primary" type="submit">
                        Update Merchant
                      </button>
                    </div>
                  </div>
                </div>
              </Form>
            </Formik>
          </div>
        )}
      </div>
    </>
  );
};

export default MerchantUpdate;
