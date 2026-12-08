import { useEffect, useState } from "react";
import moment from "moment";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
// redux
import { useDispatch, useSelector } from "react-redux";

import {
  orderReadMerchant,
  orderAcceptMerchant,
  addShipmentMerchant,
  changeOrderStatus,
} from "../../../../../redux/orders/ordersActions";

// loader
import Loader from "../../../../Layout/Loader";
import axios from "axios";
import { BACK_URI } from "../../../../../config/keys";
import OrderDetailsComponent from "../../../../reusable/OrderDetailsComponent/OrderDetailsComponent";
import MyModal from "../../../../reusable/reuseableComponents/MyModal";
import { SimpleInputField } from "../../../../reusable/InputField/InputField";

const OrdersRead = ({ oId }) => {
  // Hooks
  const dispatch = useDispatch();

  // States
  const [cardTrigger, setcardTrigger] = useState(false);
  const [body, setbody] = useState({});

  const [statusList] = useState([
    "Shipment Booked",
    "Dispatched",
    "On its way",
    "Cancelled",
    "Delivered",
  ]);

  // inputs
  const [deliveryAgent, setdeliveryAgent] = useState("");
  const [startDate, setStartDate] = useState(null);
  const [weight, setweight] = useState("");
  const [height, setheight] = useState("");
  const [length, setlength] = useState("");
  const [width, setwidth] = useState("");
  const [isKoreanAddress, setisKoreanAddress] = useState(false);

  const [sendlePickupType, setsendlePickupType] = useState(null);

  const isWeekday = (date) => {
    const day = date.getDay();
    return day !== 0 && day !== 6;
  };

  // Selector

  const orderList = useSelector((state) => state.orderList);
  const { error, loading, singleOrder } = orderList;

  // console.log("singleOrder", singleOrder);
  const userState = useSelector((state) => state.userState);
  const { userData, userInfo } = userState;

  useEffect(() => {
    dispatch(orderReadMerchant(oId));
  }, [dispatch]);

  const acceptOrderHandler = (type) => {
    if (window.confirm("Are you sure this action cannot be undone"))
      if (type === "Dispatched") {
        dispatch(changeOrderStatus(oId, "Dispatched"));
      } else {
        dispatch(orderAcceptMerchant(singleOrder?._id, "Accepted"));
      }
  };

  const getTrackUrl = async () => {
    let body = {
      orderProduct_id: oId,
      weight: singleOrder?.weight,
      length: singleOrder?.length,
      height: singleOrder?.height,
      width: singleOrder?.width,
      deliveryAgent,
    };
    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };
    let { data } = await axios.post(`${BACK_URI}/delivery/status`, body, config);
    window.open(data);
  };

  const submitHandler = (e) => {
    e.preventDefault();
    let body = {
      orderProduct_id: oId,
      weight: Number(weight),
      length: Number(length),
      height: Number(height),
      width: Number(width),
      ...(deliveryAgent === "ARKTASTIC" && isKoreanAddress && { isKoreanAddress: true }),
      deliveryAgent,
    };
    deliveryAgent === "SENDLE" &&
      sendlePickupType === "true" &&
      (body["scheduledPickupDate"] = moment(startDate).format("YYYY-MM-DD"));

    dispatch(addShipmentMerchant(body));
  };

  const validateNumber = (e, type) => {
    const re = /^[0-9\b]+$/;
    if (e.target.value === "" || re.test(e.target.value)) {
      type(e.target.value);
    }
  };

  const changeStatusHandler = () => {};

  const handleEdit = () => {
    setcardTrigger(true);
  };

  const [selected, setSelected] = useState(singleOrder?.orderStatus);

  return (
    <section className="px-3.5 pb-80 relative min-h-screen  mt-20 lg:mt-0">
      {loading && <Loader />}
      {!loading && (
        <OrderDetailsComponent
          singleOrder={singleOrder}
          handleEdit={handleEdit}
          handleStatusChange={acceptOrderHandler}
          statusList={statusList}
          selected={selected}
          setSelected={setSelected}
          changeStatusHandler={changeStatusHandler}
        />
      )}
      <MyModal
        title={`Book an agent #${singleOrder?.invoiceID}`}
        isOpen={cardTrigger}
        setIsOpen={setcardTrigger}
      >
        <>
          <div className="transition-all max-h-96 max-w-2xl overflow-y-scroll">
            <form onSubmit={submitHandler}>
              <p className="text-xs text-red-400">
                This form might change according to delivery agent and requirements
              </p>
              {singleOrder && singleOrder?.merchant.companyName === "WNN SRL" && (
                <p>
                  please update your system with the new quantity of the item, automatic sync is not
                  yet enabled.
                </p>
              )}

              {error &&
                error?.messages &&
                error.messages?.receiver &&
                error?.messages?.receiver.map(
                  (re) =>
                    re?.address &&
                    re.address.map((add) => (
                      <ol>
                        <li className="text-xs text-red-400">{add.suburb}.</li>
                        <li className="text-xs text-red-400">{add.postcode}.</li>
                        <li className="text-xs text-red-400">{add.state_name}.</li>
                      </ol>
                    ))
                )}
              {error && error?.messages && error.messages?.weight ? (
                <li className="text-xs text-red-400">
                  <span>Weight: </span>
                  {error && error.messages?.weight}
                </li>
              ) : error && error.messages?.height ? (
                <li className="text-xs text-red-400">
                  <span>Height: </span>
                  {error && error.messages?.height}
                </li>
              ) : null}

              <div className="block mt-3">
                <div className="flex justify-between items-center pb-2">
                  <select
                    onChange={(e) => setdeliveryAgent(e.target.value)}
                    value={deliveryAgent}
                    name="agent"
                    id=""
                    className="btn--simple"
                  >
                    <optgroup label="Select delivery agent">
                      <option value="">Select delivery</option>
                      {userData.deliveryAgent.map((deliveryDude) => (
                        <option value={deliveryDude}>{deliveryDude}</option>
                      ))}
                    </optgroup>
                  </select>
                </div>
                {error &&
                  error?.messages &&
                  error.messages?.contents &&
                  error?.messages?.contents.map((error) => (
                    <ol>
                      <li className="text-xs text-red-400">{error.country_of_origin}.</li>
                      <li className="text-xs text-red-400">{error.description}.</li>
                      <li className="text-xs text-red-400">{error.value}.</li>
                    </ol>
                  ))}
                <hr />

                {deliveryAgent && (
                  <>
                    <div className="flex flex-wrap mt-4">
                      {singleOrder &&
                        singleOrder?.products.map((product) => (
                          <div key={product._id} className="w-1/2 mt-2 mb-4 flex ml-2">
                            <span className="text-zinc-600 text-xs whitespace-wrap uppercase mr-2">
                              {product?.product.name}
                            </span>

                            <span className="text-zinc-800 text-xs whitespace-nowrap uppercase">
                              - {product?.product.weight} grams
                            </span>
                          </div>
                        ))}
                    </div>
                    <hr />

                    <div className="mt-2">
                      <SimpleInputField
                        required
                        label="Combined Weight of items (Parcel with all product included)"
                        type="text"
                        value={weight}
                        onChange={(e) => validateNumber(e, setweight)}
                        placeholder="in grams"
                      />

                      <h4>Dimensions (Parcel with all product included)</h4>
                      <div className="flex">
                        <div className="w-1/3">
                          <SimpleInputField
                            required
                            label="Length"
                            type="text"
                            value={length}
                            onChange={(e) => validateNumber(e, setlength)}
                            placeholder="in cms"
                          />
                        </div>
                        <div className="w-1/3">
                          <SimpleInputField
                            required
                            label="Width"
                            type="text"
                            value={width}
                            onChange={(e) => validateNumber(e, setwidth)}
                            placeholder="in cms"
                          />
                        </div>
                        <div className="w-1/3">
                          <SimpleInputField
                            required
                            label="Height"
                            type="text"
                            value={height}
                            onChange={(e) => validateNumber(e, setheight)}
                            placeholder="in cms"
                          />
                        </div>
                      </div>
                    </div>
                  </>
                )}

                {!deliveryAgent ? null : deliveryAgent === "HEYWORLD" ? (
                  <>
                    <br />
                    <hr />
                    <div className="mt-3 pt-2 pb-4">
                      <h4 className="pr-3 uppercase">
                        If you are ready for make pickup please click
                        <span className="text-primary"> book pickup </span> button
                      </h4>
                    </div>
                  </>
                ) : deliveryAgent === "SENDLE" ? (
                  <>
                    <br />
                    <hr />
                    <div className="mt-3 ">
                      <div>
                        <label htmlFor="" className="my-label">
                          Shipment Method :
                        </label>
                        <select
                          className="btn--simple"
                          onChange={(e) => setsendlePickupType(e.target.value)}
                          name="sendlePickupType"
                          required
                        >
                          <option value="" aria-readonly={true} selected disabled>
                            Select Option
                          </option>
                          <option value="true">SCHEDULE A PICK UP</option>
                          <option value="false">DROP OFF</option>
                        </select>
                      </div>

                      {sendlePickupType == "true" && (
                        <>
                          <br />
                          <div>
                            <h4 className="text-xs uppercase ">Schedule Pickup</h4>

                            <DatePicker
                              className="my-input"
                              style={{ float: "right" }}
                              selected={startDate}
                              onChange={(date) => setStartDate(date)}
                              filterDate={isWeekday}
                              excludeDates={[new Date()]}
                              minDate={new Date()}
                              placeholderText="click to select date"
                            />
                          </div>
                        </>
                      )}
                    </div>
                  </>
                ) : (
                  <>
                    <br />
                    <hr />
                    <h4>Address confirmation</h4>
                    <label className="inline-flex items-center mt-3">
                      <input
                        type="checkbox"
                        className="form-checkbox h-5 w-5 text-red-600"
                        defaultValue={isKoreanAddress}
                        onChange={() => setisKoreanAddress(!isKoreanAddress)}
                      />
                      <span className="ml-2 text-zinc-700">Korean Address</span>
                    </label>
                    <div className="my-3">
                      <p className=" uppercase">
                        Arktastic Delivery - when parcel ready click
                        <span className="text-primary"> book pickup </span> button
                      </p>
                    </div>
                  </>
                )}

                {deliveryAgent && (
                  <>
                    <br />
                    <hr />

                    <div className="flex justify-end pt-4">
                      <button
                        onClick={() => setcardTrigger(false)}
                        className="btn--simple mr-2"
                        type="reset"
                      >
                        Do it later
                      </button>

                      <button type="submit" className="btn--primary">
                        Book pickup
                      </button>
                    </div>
                  </>
                )}
              </div>
            </form>
          </div>
        </>
      </MyModal>
    </section>
    // <section className="-fluid">
    //   <div className="flex flex-col lg:flex-row">
    //     <div className="col-md-12 mx-auto">
    //       {loading ? (
    //         <Loader />
    //       ) : (
    //         <div className="order row">
    //           <div className=" col-md-8">
    //             <div className="order__about">
    //               <div className="flex justify-between order__about__heading uppercase section-title">
    //                 <div className="col-md-12">
    //                   <div className="flex flex-column items-center justify-center">
    //                     <h3 className="text-bold mb-2">Order no : {singleOrder?.invoiceID}</h3>
    //                     <span
    //                       // className="processing ml-3 my-auto"
    //                       className={`${
    //                         singleOrder?.orderStatus === "Order Placed"
    //                           ? `waiting`
    //                           : singleOrder?.orderStatus === "Delivered"
    //                           ? "success"
    //                           : "processing"
    //                       } `}
    //                     >
    //                       {singleOrder?.orderStatus}
    //                     </span>
    //                     {/* <h5 className="text-light mb-2">Agent -{singleOrder?.deliveryAgent}</h5> */}
    //                   </div>
    //                 </div>
    //               </div>
    //               <div className="order__about__details mt-2">
    //                 {singleOrder?.products.map((product) => (
    //                   <div className="product flex justify-between mb-4 flex-wrap table-col">
    //                     <div className="flex mb-2">
    //                       <div className="img-wrapper img-res">
    //                         <img src={product.product?.images[0].url} alt=""  />
    //                       </div>
    //                       <div >
    //                         <h5 className="uppercase text-light">name</h5>
    //                         <p className="text-bold"> {product.product?.name}</p>
    //                       </div>
    //                     </div>
    //                     <div >
    //                       <h5 className="uppercase text-light">quantity</h5>
    //                       <p className="text-bold"> {product.quantity}</p>
    //                     </div>

    //                     {product?.sku && (
    //                       <div >
    //                         <h5 className="uppercase text-light">SKU</h5>
    //                         <p className="text-bold"> {product.sku}</p>
    //                       </div>
    //                     )}

    //                     <div >
    //                       <h5 className="uppercase text-light">price</h5>
    //                       <p className="text-bold"> {product?.product?.price}</p>
    //                     </div>

    //                     {product?.product?.color && (
    //                       <div >
    //                         <h5 className="uppercase text-light">color</h5>
    //                         <p className="text-bold">{product.product.color}</p>
    //                       </div>
    //                     )}
    //                   </div>
    //                 ))}

    //                 <div className=" flex justify-between mb-4 flex-wrap table-col">
    //                   <div className="flex  mb-2">
    //                     <FaUserAlt className="icon-style" />

    //                     <div >
    //                       <h5 className="uppercase text-light">firstname</h5>
    //                       <p className="text-bold">{singleOrder?.customer.user.firstName}</p>
    //                     </div>
    //                   </div>
    //                   <div >
    //                     <h5 className="uppercase text-light">lastname</h5>
    //                     <p className="text-bold"> {singleOrder?.customer.user.lastName}</p>
    //                   </div>

    //                   <div >
    //                     <h5 className="uppercase text-light">email</h5>
    //                     <p className="text-bold">{singleOrder?.customer.user.email}</p>
    //                   </div>

    //                   <div >
    //                     <h5 className="uppercase text-light">contact</h5>
    //                     <p className="text-bold">{singleOrder?.deliverAddress.phoneNumber?.number}</p>
    //                   </div>
    //                 </div>

    //                 {/* FaUserAlt FaUserFriends FaItchIo FaBoxOpen FaBox   */}
    //                 <div className=" flex justify-between mb-4 flex-wrap table-col">
    //                   <div className="flex  mb-2">
    //                     <FaBoxOpen className="icon-style" />

    //                     <div >
    //                       <h5 className="uppercase text-light">weight</h5>
    //                       <p className="text-bold"> {singleOrder?.weight}</p>
    //                     </div>
    //                   </div>
    //                   <div >
    //                     <h5 className="uppercase text-light">Height</h5>
    //                     <p className="text-bold"> {singleOrder?.height}</p>
    //                   </div>
    //                   <div >
    //                     <h5 className="uppercase text-light">Length</h5>
    //                     <p className="text-bold"> {singleOrder?.length}</p>
    //                   </div>

    //                   <div >
    //                     <h5 className="uppercase text-light">Width</h5>
    //                     <p className="text-bold"> {singleOrder?.width}</p>
    //                   </div>
    //                 </div>

    //                 <div className="flex items-center mb-4 flex-wrap">
    //                   {/* <FaItchIo/> */}
    //                   <FaStore className="icon-style" />
    //                   <div >
    //                     <h5 className="uppercase text-light">delivery Address</h5>
    //                     <p className="text-bold">
    //                       {singleOrder?.deliverAddress &&
    //                         singleOrder?.deliverAddress?.street +
    //                           " , " +
    //                           singleOrder?.deliverAddress?.suburb +
    //                           " , " +
    //                           singleOrder?.deliverAddress?.state +
    //                           " , " +
    //                           singleOrder?.deliverAddress?.zipcode}
    //                     </p>
    //                   </div>
    //                 </div>

    //                 <div className="flex items-center  flex-wrap">
    //                   <FaHandHolding className="icon-style hand-icon" />

    //                   <div >
    //                     <h5 className="uppercase text-light">Pickup Location</h5>
    //                     <p className="text-bold">
    //                       {" "}
    //                       {singleOrder?.pickupAddress &&
    //                         singleOrder?.pickupAddress?.street +
    //                           " , " +
    //                           singleOrder?.pickupAddress?.suburb +
    //                           " , " +
    //                           singleOrder?.pickupAddress?.state +
    //                           " , " +
    //                           singleOrder?.pickupAddress?.zipcode}
    //                     </p>
    //                   </div>
    //                 </div>
    //               </div>
    //             </div>
    //           </div>
    //           <div className="w-full lg:w-4/12 px-1">
    //             <div className="order__details">
    //               <div className={`tracking`}>
    //                 <div className="section-title flex items-center justify-between">
    //                   <h5>Process Order</h5>
    //                 </div>
    //                 <div className={`tracking__details uppercase`}>
    //                   {!singleOrder?.trackingUrl ? (
    //                     <>
    //                       {singleOrder && singleOrder?.orderStatus === "Order Placed" && (
    //                         <>
    //                           <div className="flex flex-column justify-center items-center">
    //                             <button
    //                               onClick={() => acceptOrderHandler(oId)}
    //                               className="btn btn--white mb-2 "
    //                             >
    //                               Accept Order
    //                             </button>
    //                             <p style={{ fontSize: ".8rem" }}>click here to accept your order</p>
    //                           </div>
    //                         </>
    //                       )}

    //                       {singleOrder && singleOrder?.orderStatus === "Accepted" && (
    //                         <>
    //                           <div className="flex flex-column justify-center items-center">
    //                             <button
    //                               onClick={() => setcardTrigger(true)}
    //                               className="btn btn--white mb-2"
    //                             >
    //                               Book a Collection
    //                             </button>
    //                           </div>
    //                         </>
    //                       )}

    //                       {singleOrder && singleOrder?.orderStatus === "Ready to Process" && (
    //                         <h5
    //                           className="text-capitalize"
    //                           style={{ fontSize: ".8rem", marginBottom: ".8rem" }}
    //                         >
    //                           Your Delivery request has been submitted, You will receive an email
    //                           once the admin processes it.
    //                         </h5>
    //                       )}
    //                     </>
    //                   ) : (
    //                     <>
    //                       <div className="mb-2">
    //                         <h5 className="text-light">Agent</h5>
    //                         <h4 className="text-bold">{singleOrder?.deliveryAgent}</h4>
    //                       </div>
    //                       <div className="mb-2">
    //                         <h5 className="text-light">Tracking Number</h5>
    //                         <h4 className="text-bold">{singleOrder?.trackingNumber}</h4>
    //                       </div>

    //                       <div className="mb-2">
    //                         <a href={singleOrder?.trackingUrl} target="_blank">
    //                           <button
    //                             className="btn--primary "
    //                             style={{ textTransform: "uppercase" }}
    //                           >
    //                             Tracking url
    //                           </button>
    //                         </a>
    //                       </div>

    //                       <div className="mb-2">
    //                         <a href={singleOrder?.deliveryLabelUrl} target="_blank">
    //                           <button
    //                             className="btn--primary"
    //                             style={{ textTransform: "uppercase" }}
    //                           >
    //                             Display Label
    //                           </button>
    //                         </a>
    //                       </div>
    //                       {singleOrder && singleOrder?.orderStatus === "Shipment Booked" && (
    //                         <>
    //                           <div className="flex flex-column justify-center items-center">
    //                             <button
    //                               onClick={() => changeStatusHandler()}
    //                               className="btn btn--white mb-2"
    //                             >
    //                               Order Dispatched
    //                             </button>
    //                             <p style={{ fontSize: ".8rem" }}>
    //                               click here to change your order status to dispatched
    //                             </p>
    //                           </div>
    //                         </>
    //                       )}

    //                       {singleOrder && singleOrder?.orderStatus === "Dispatched" && (
    //                         <>
    //                           <div className="flex flex-column justify-center items-center">
    //                             <p style={{ fontSize: ".8rem" }}>
    //                               Thank you dispatching your order
    //                             </p>
    //                           </div>
    //                         </>
    //                       )}
    //                     </>
    //                   )}
    //                 </div>
    //               </div>

    //               <div className="status">
    //                 <div className="section-title flex items-center justify-between">
    //                   <h5>Order Status</h5>
    //                 </div>
    //                 <div className="status__details row row-cols-2">
    //                   <div className="status__details__icons col-md-3 flex flex-column">
    //                     <div className="icon">
    //                       <FaHourglassHalf />
    //                     </div>
    //                     <div className="icon">
    //                       <FaTruckLoading />
    //                     </div>
    //                     <div className="icon">
    //                       <FaTruckMoving />
    //                     </div>
    //                     <div className="icon">
    //                       <FaCheck />
    //                     </div>
    //                   </div>
    //                   <div className="status__details__about col-md-9">
    //                     {
    //                       <>
    //                         <div >
    //                           <h5
    //                             className={`${
    //                               (status === "Order Placed" ||
    //                                 status === "Accepted" ||
    //                                 status === "Ready to Process") &&
    //                               "__700"
    //                             }`}
    //                           >
    //                             Order Confirmed
    //                           </h5>
    //                         </div>
    //                         <div >
    //                           <h5 className={`${status === "Shipment Booked" && "__700"}`}>
    //                             Order Ready to Ship
    //                           </h5>
    //                         </div>
    //                         <div >
    //                           <h5
    //                             className={`${
    //                               (status === "On its way" || status === "Dispatched") && "__700"
    //                             }`}
    //                           >
    //                             Order Dispatched
    //                           </h5>
    //                         </div>
    //                         <div >
    //                           <h5 className={`${status === "Delivered" && "__700"}`}>Order Arrived</h5>
    //                         </div>
    //                       </>
    //                     }
    //                   </div>
    //                 </div>
    //               </div>
    //             </div>
    //           </div>
    //         </div>
    //       )}

    //       <div className={`draw-card ${cardTrigger ? "opened" : ""} `}>
    //         <div className="draw-card-bg" onClick={() => setcardTrigger(false)}></div>
    //         <div className="draw-card-main">
    //           <form onSubmit={submitHandler}>
    //             <p style={{ fontSize: "8px" }}>
    //               this form might change according to delivery agent and requirements
    //             </p>
    //             {singleOrder && singleOrder?.merchant.companyName === "WNN SRL" && (
    //               <p>
    //                 please update your system with the new quantity of the item, automatic sync is
    //                 not yet enabled.
    //               </p>
    //             )}
    //             <div onClick={() => setcardTrigger(false)} className="draw-card--x">
    //               <X size={18} />
    //             </div>
    //             {error &&
    //               error?.messages &&
    //               error.messages?.receiver &&
    //               error?.messages?.receiver.map(
    //                 (re) =>
    //                   re?.address &&
    //                   re.address.map((add) => (
    //                     <ol>
    //                       <li className="text-xs text-red-400">{add.suburb}.</li>
    //                       <li className="text-xs text-red-400">{add.postcode}.</li>
    //                       <li className="text-xs text-red-400">{add.state_name}.</li>
    //                     </ol>
    //                   ))
    //               )}
    //             {error && error?.messages && error.messages?.weight ? (
    //               <li className="text-xs text-red-400">
    //                 <span>Weight: </span>
    //                 {error && error.messages?.weight}
    //               </li>
    //             ) : error && error.messages?.height ? (
    //               <li className="text-xs text-red-400">
    //                 <span>Height: </span>
    //                 {error && error.messages?.height}
    //               </li>
    //             ) : null}

    //             <div className="draw-card__container d-block mt-3">
    //               <div className="flex justify-between items-center pb-2">
    //                 <span>Delivery Agent:</span>
    //                 <select
    //                   onChange={(e) => setdeliveryAgent(e.target.value)}
    //                   value={deliveryAgent}
    //                   name="agent"
    //                   id=""
    //                   className="btn btn--light"
    //                 >
    //                   <optgroup label="Select delivery agent">
    //                     <option value="">Select delivery</option>
    //                     {userData.deliveryAgent.map((deliveryDude) => (
    //                       <option value={deliveryDude}>{deliveryDude}</option>
    //                     ))}
    //                   </optgroup>
    //                 </select>
    //               </div>
    //               {error &&
    //                 error?.messages &&
    //                 error.messages?.contents &&
    //                 error?.messages?.contents.map((error) => (
    //                   <ol>
    //                     <li className="text-xs text-red-400">{error.country_of_origin}.</li>
    //                     <li className="text-xs text-red-400">{error.description}.</li>
    //                     <li className="text-xs text-red-400">{error.value}.</li>
    //                   </ol>
    //                 ))}
    //               <hr />

    //               <div className="row mt-4">
    //                 {singleOrder &&
    //                   singleOrder?.products.map((product) => (
    //                     <div key={product._id} className="w-full lg:w-1/2 px-1">
    //                       <h5>{product?.product.name}</h5>
    //                       <div className="flex mt-2 items-center">
    //                         <h5>{product?.product.weight} grams</h5>
    //                       </div>
    //                     </div>
    //                   ))}
    //               </div>
    //               {deliveryAgent && (
    //                 <>
    //                   <hr />

    //                   <div className="mt-2">
    //                     <div className="mb-3">
    //                       <label className="my-label" htmlFor="">
    //                         Combined Weight of items (Parcel with all product included)
    //                       </label>
    //                       <input
    //                         required
    //                         type="text"
    //                         className="my-input"
    //                         value={weight}
    //                         onChange={(e) => validateNumber(e, setweight)}
    //                         placeholder="in grams"
    //                       />
    //                     </div>
    //                     <h4>Dimensions (Parcel with all product included)</h4>
    //                     <div className="flex flex-col lg:flex-row">
    //                       <div className="w-full lg:w-4/12 px-1">
    //                         <div className="mb-3">
    //                           <label className="my-label" htmlFor="">
    //                             Length
    //                           </label>
    //                           <input
    //                             required="true"
    //                             type="text"
    //                             className="my-input"
    //                             placeholder="in cms"
    //                             value={length}
    //                             onChange={(e) => validateNumber(e, setlength)}
    //                           />
    //                         </div>
    //                       </div>
    //                       <div className="w-full lg:w-4/12 px-1">
    //                         <div className="mb-3">
    //                           <label className="my-label" htmlFor="">
    //                             Width
    //                           </label>
    //                           <input
    //                             required="true"
    //                             type="text"
    //                             className="my-input"
    //                             placeholder="in cms"
    //                             value={width}
    //                             onChange={(e) => validateNumber(e, setwidth)}
    //                           />
    //                         </div>
    //                       </div>
    //                       <div className="w-full lg:w-4/12 px-1">
    //                         <div className="mb-3">
    //                           <label className="my-label" htmlFor="">
    //                             Height
    //                           </label>
    //                           <input
    //                             required="true"
    //                             type="text"
    //                             className="my-input"
    //                             placeholder="in cms"
    //                             value={height}
    //                             onChange={(e) => validateNumber(e, setheight)}
    //                           />
    //                         </div>
    //                       </div>
    //                     </div>
    //                   </div>
    //                 </>
    //               )}

    //               {!deliveryAgent ? null : deliveryAgent === "HEYWORLD" ? (
    //                 <>
    //                   <hr />
    //                   <div className="mt-3 pt-2 pb-4">
    //                     <h4
    //                       className="pr-3 uppercase"
    //                       style={{ float: "left", marginTop: "12px" }}
    //                     >
    //                       If you are ready for make pickup please click
    //                       <span className="text-primary"> book pickup </span> button
    //                     </h4>
    //                   </div>
    //                 </>
    //               ) : deliveryAgent === "SENDLE" ? (
    //                 <>
    //                   <hr />
    //                   <div className="mt-3 ">
    //                     <div className="mb-3 ">
    //                       <label htmlFor="" className="my-label">
    //                         Shipment Method :
    //                       </label>
    //                       <select
    //                         className="my-input"
    //                         onChange={(e) => setsendlePickupType(e.target.value)}
    //                         name=""
    //                         required
    //                         id=""
    //                       >
    //                         <option value="" aria-readonly={true} selected disabled>
    //                           Select Option
    //                         </option>
    //                         <option value="true">SCHEDULE A PICK UP</option>
    //                         <option value="false">DROP OFF</option>
    //                       </select>
    //                     </div>

    //                     {sendlePickupType == "true" && (
    //                       <>
    //                         <div >
    //                           <h4 className="pr-3 uppercase mt-2" style={{ float: "left" }}>
    //                             Schedule Pickup
    //                           </h4>

    //                           <DatePicker
    //                             className="my-input"
    //                             style={{ float: "right" }}
    //                             selected={startDate}
    //                             onChange={(date) => setStartDate(date)}
    //                             filterDate={isWeekday}
    //                             excludeDates={[new Date()]}
    //                             minDate={new Date()}
    //                             placeholderText="click to select date"
    //                           />
    //                         </div>
    //                       </>
    //                     )}
    //                     {/* {
    //                        error &&
    //                         (
    //                          <>
    //                          <p className="text-red-400">{error.error}</p>
    //                          <p className="text-red-400">{error.error_description}</p>
    //                         {error?.messages?.base.map((error) =>(
    //                               <ol>
    //                                 <li className="text-red-400">{error}</li>

    //                               </ol>
    //                             ))
    //                         }
    //                             </>
    //                         )
    //                     } */}
    //                   </div>
    //                 </>
    //               ) : (
    //                 <>
    //                   <hr />
    //                   <div className="mb-6">
    //                     <p className=" uppercase" style={{ float: "left", marginTop: "12px" }}>
    //                       Arktastic Delivery - when parcel ready click
    //                       <span className="text-primary"> book pickup </span> button
    //                     </p>
    //                   </div>
    //                 </>
    //               )}

    //               {deliveryAgent && (
    //                 <>
    //                   <hr />

    //                   <div className="flex justify-content-end">
    //                     <button
    //                       onClick={() => setcardTrigger(false)}
    //                       className="btn btn--font-outline mr-2"
    //                       type="reset"
    //                     >
    //                       Do it later
    //                     </button>

    //                     <button type="submit" className="btn--primary-outline">
    //                       Book pickup
    //                     </button>
    //                   </div>
    //                 </>
    //               )}
    //             </div>
    //           </form>
    //         </div>
    //       </div>
    //     </div>
    //   </div>
    // </section>
  );
};

export default OrdersRead;
