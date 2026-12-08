import { useEffect, useState } from "react";
import moment from "moment";

import { useDispatch, useSelector } from "react-redux";
import { useLocation, useParams } from "react-router";
import { getSingleOrder } from "../../../../redux/orders/ordersActions";
import Loader from "../../../Layout/Loader";
// import { BsShopWindow } from "react-icons/bi";
import { FcShop } from "react-icons/fc";
import { BiPhone, BiCheck, BiUser } from "react-icons/bi";
import { GoLocation } from "react-icons/go";

// FcShop;
import { Link } from "react-router-dom";
import MessageLogsComponent from "../../../reusable/OrderDetailsComponent/MessageLogsComponent";
import { FiMail } from "react-icons/fi";
import { AiOutlineUser } from "react-icons/ai";
const OrderProductsRead = ({ orderid }) => {
  const location = useLocation();
  const dispatch = useDispatch();
  const params = useParams();

  const [Order, setOrder] = useState(null);
  const [isNOCopied, setisNOCopied] = useState(false);
  const [isPickNOCopied, setisPickNOCopied] = useState(false);
  const [isAddressCopied, setisAddressCopied] = useState(false);
  const [isEmailCopied, setisEmailCopied] = useState(false);

  const orderList = useSelector((state) => state.orderList);
  const { loading, order, error } = orderList;

  // useEffect(() => {
  //   if (location.state) {
  //     setOrder(location.state);
  //   } else {
  //     if (!order) {
  //       dispatch(getSingleOrder(orderid));
  //     } else {
  //       setOrder(order);
  //     }
  //   }
  // }, [order, dispatch, orderid]);

  useEffect(() => {
    if (order?._id !== orderid) {
      dispatch(getSingleOrder(orderid));
    } else {
      setOrder(order);
    }
  }, [order, dispatch, orderid]);

  const statusColor = (data) => {
    if (data === "Delivered" || data === "CLOSED" || data === "OPEN") {
      return "status-green";
    } else if (data === "Accepted") {
      return "status-blue";
    } else if (
      data === "Order Placed" ||
      data === "Ready To Process" ||
      data === "CLOSE"
    ) {
      return "status-red";
    } else {
      return "status-yellow";
    }
  };

  console.log(order?.orderBy?.user);

  return (
    <div className="p-8 bg-zinc-50">
      {!Order ? (
        <div className="relative h-screen w-full bg-white">
          <Loader />
        </div>
      ) : (
        <>
          <div className="flex items-start justify-between mb-14 border-b border-gray-100 border-solid ">
            <div className="flex items-center">
              <span className="rounded-full text-sm bg-blue-100 w-4 h-4 p-5 flex items-center justify-center text-blue-600 mr-3">
                {Order?.orderBy?.user?.firstName?.charAt(0) +
                  Order?.orderBy?.user?.lastName?.charAt(0)}
              </span>
              <Link
                to={`/customer/${Order?.orderBy?.address?.customer}`}
                target="_blank"
              >
                <span>
                  <h1 className="lg:text-xl text-sm  cursor-pointer font-semibold hover:underline">
                    {Order?.orderBy?.user?.firstName +
                      " " +
                      Order?.orderBy?.user?.lastName}
                    {Order?.userProvider === "guest" && (
                      <span className="ml-4 bg-orange-400 text-white rounded-full px-2 text-xs">
                        Guest
                      </span>
                    )}
                  </h1>
                  <p className="text-zinc-400 text-xs">#{Order?.invoiceID}</p>
                </span>
              </Link>
            </div>

            <div className="flex flex-col items-start text-sm ml-5">
              <h1 className="font-medium">Customer Total orders</h1>
              <p className="text-black font-normal ml-auto">
                {Order?.orderBy?.purchaseCount}
              </p>
              {Order?.reviewMailFlag && (
                <span className=" opacity-70  text-green-700 font-medium bottom-2 left-0 flex items-center ml-auto whitespace-nowrap text-xs">
                  <BiCheck size={20} /> Review Mail Sent
                </span>
              )}
            </div>
          </div>

          <div className=" flex items-center mb-2 px-1 overflow-hidden ">
            <h4 className="text-sm mr-2 font-semibold">Order Placed On:</h4>
            <h5 className="text-sm text-zinc-600 ">
              {moment(order?.createdAt).format("MMMM Do YYYY")}
            </h5>
            <h4 className="text-sm mr-2 font-semibold ml-2"> At </h4>
            <h4 className="text-sm">{moment(order?.createdAt).format("LT")}</h4>
          </div>

          {Order.reviewMailFlag && (
            <div className=" -mt-8 mb-2 text-right ">
              <h1 className="status-green">Review Mail Sent</h1>
            </div>
          )}
          <div className="flex flex-wrap justify-between md:w-10/12 items-end mb-16">
            {/* COLS */}
            {Order.coupon && (
              <div className="my-1 px-1 overflow-hidden">
                {/* <AiOutlinePercentage
                  size={18}
                  className="rounded-full text-sm bg-green-100 w-10 h-10 p-2 flex items-center justify-center text-green-600 mr-3"
                /> */}
                <div>
                  <h4 className="font-normal text-sm mb-1">
                    Coupon Information
                  </h4>
                  <h5 className="text-sm">
                    <span className="text-xs font-normal mr-1">Name:</span>{" "}
                    {Order.coupon.name}
                  </h5>
                  <h4>
                    <span className="text-xs font-normal mr-1">Offer:</span>
                    {` ${
                      Order?.coupon?.discountPercentage
                        ? Order?.coupon?.discountPercentage + " %"
                        : Order?.coupon?.discountAmount + " $"
                    }`}
                  </h4>
                </div>
              </div>
            )}

            <div className="my-1 px-1 overflow-hidden h-full">
              <h4 className="font-normal text-sm mb-4">SubTotalAmount</h4>
              <h5 className="text-base text-zinc-600">
                {Order?.subTotalAmount}$
              </h5>
            </div>

            <div className="my-1 px-1 overflow-hidden h-full">
              <h4 className="font-normal text-sm mb-4">Total discount</h4>
              <h5 className="text-base text-zinc-600">{Order?.discounted}$</h5>
            </div>
            <div className="my-1 px-1 overflow-hidden h-full">
              <h4 className="font-normal text-sm mb-4">Delivery Charges</h4>
              <h5 className="text-base text-zinc-600">
                {Order?.deliveryCharges}$
              </h5>
            </div>
            <div className="my-1 px-1 overflow-hidden h-full">
              <h4 className="font-normal text-sm mb-4">Order Total</h4>
              <h5 className="text-base font-medium text-zinc-600">
                {Order?.totalAmount}$
              </h5>
            </div>
          </div>

          {/* Merchant Information */}
          {Order?.orderProducts?.map((orderproduct) => (
            <>
              <div className="flex items-start md:items-center justify-between mt-6 md:w-8/12">
                {/* <span className="rounded-full text-sm bg-zinc-100 w-4 h-4 p-4 flex items-center justify-center  mr-3"> */}
                <div className="flex items-start md:items-center flex-col md:flex-row ">
                  <div className="flex items-center">
                    <FcShop size={37} className="rounded-full text-sm mr-3" />
                    {/* </span> */}

                    <h5 className=" text-base font-normal hover:underline">
                      {orderproduct.merchant.name}
                    </h5>
                  </div>
                  <h5
                    className={`${statusColor(
                      orderproduct.orderStatus
                    )} whitespace-nowrap mt-4 ml-0 md:mt-0 md:ml-5`}
                  >
                    {orderproduct.orderStatus}
                  </h5>
                </div>
                <Link to={`/admin/order/${orderproduct._id}`} target="_blank">
                  <h5 className="text-green-600 underline capitalize cursor-pointer whitespace-nowrap">
                    view order
                  </h5>
                </Link>
              </div>

              <div className="flex flex-col lg:flex-row">
                <div className="w-full lg:w-2/3 border-solid border-r border-gray-100">
                  <div className="flex flex-wrap -mx-1 overflow-hidden sm:-mx-1  lg:-mx-1 xl:-mx-2">
                    {/* COLS */}
                    <div className="my-1 px-1 w-full overflow-hidden sm:my-1 sm:px-1  lg:my-1 lg:px-1 lg:w-1/2 xl:my-2 xl:px-2 xl:w-1/2">
                      <div className="my-4">
                        <h5>Total items</h5>
                        <p className="text-zinc-500">
                          {orderproduct?.products.length} items
                        </p>
                        <ul className="mt-1">
                          {orderproduct?.products.map((prod) => (
                            <div className="flex items-center gap-2">
                              <Link
                                to={`/edit/${prod.product._id}?mid=${orderproduct?.merchant._id}`}
                                target="_blank"
                              >
                                <li className="text-zinc-500 text-xs hover:underline">
                                  {prod.product.name}
                                </li>
                              </Link>

                              <Link
                                to={`/merchant/product/customer/${
                                  prod.product?._id
                                }?name=${prod.product.name}&image=${
                                  prod.product?.images &&
                                  prod.product?.images[0] &&
                                  prod.product?.images[0].url
                                }`}
                                target="_blank"
                              >
                                <AiOutlineUser className="text-blue-400 text-sm mb-1 cursor-pointer" />
                              </Link>
                            </div>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="my-1 px-1 w-full overflow-hidden sm:my-1 sm:px-1  lg:my-1 lg:px-1 lg:w-1/2 xl:my-2 xl:px-2 xl:w-1/2">
                      <div className="my-4">
                        <h5>Parcel details</h5>
                        <div className="text-zinc-500">
                          <p>
                            <span className="mr-2">
                              Weight: {orderproduct?.weight}
                            </span>
                            <span>Height: {orderproduct?.height}</span>
                          </p>
                          <p>
                            <span className="mr-2">
                              Length: {orderproduct?.length}
                            </span>
                            <span>Width: {orderproduct?.width}</span>
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* ----------------- PRODUCTS DETAILS ------------------ */}
                  <div className="border-t border-gray-100 border-solid pt-4 pb-6 pr-4">
                    <h4 className="font-medium text-md mb-6">
                      Product Details
                    </h4>
                    <div className="grid md:grid-cols-2 gap-5">
                      {orderproduct?.products.map((prod) => (
                        <div className="flex items-center justify-between">
                          <div className="w-auto flex items-center justify-between">
                            <div className="ml-2 mr-6 mb-2">
                              <img
                                className="max-h-20 max-w-24  object-contain  "
                                src={
                                  prod?.product.images[0] &&
                                  prod.product.images[0].url
                                }
                                alt={prod?.product.name}
                              />
                            </div>
                            <div className="w-auto">
                              <h2 className="text-sm md:text-base">
                                {prod?.product.name}
                              </h2>
                              <p className="text-sm text-zinc-500 mt-2 ">
                                Price{" "}
                                {Number(prod?.discount) > 0 ? (
                                  <>
                                    <span className="line-through">
                                      ${prod?.price}
                                    </span>{" "}
                                    <span className="text-red-400">
                                      $
                                      {Number(
                                        prod?.price - prod?.discount
                                      ).toFixed(2)}
                                    </span>
                                  </>
                                ) : (
                                  prod?.price
                                )}
                              </p>

                              {orderproduct?.merchant?.name ===
                                "Arktastic Watches" && (
                                <div className="flex items-center">
                                  <p className="text-sm text-zinc-500">
                                    Raw Price
                                  </p>
                                  <p className="text-zinc-600">
                                    &nbsp;{prod?.rawPrice}€
                                  </p>
                                </div>
                              )}
                              <p className="text-zinc-500 text-sm mt-2">
                                Quantity {prod?.quantity}
                              </p>

                              <p className="text-zinc-500 text-sm mt-2">
                                gtin: {prod?.product?.gtin}
                              </p>
                            </div>
                          </div>

                          <p className="w-auto text-xs font-light text-zinc-500">
                            {prod?.product.color || "N/A"}
                          </p>
                          <p className="w-auto text-xs tracking-wide text-zinc-500 ml-6 font-semibold">
                            {prod?.product.brand}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* MAIN COLUMN TWO */}
                {/*  -------------ADDRESSES------------ */}

                <div className="w-full lg:w-1/3 px-4">
                  {/*  -------------Shipping Address------------ */}
                  <h3 className="mb-3 text-sm uppercase">Shipping Address</h3>
                  <div className="flex items-center bg-white">
                    <BiUser className="mr-2" />
                    <Link
                      to={`/customer/${Order?.orderBy?.address?.customer}`}
                      target="_blank"
                    >
                      <span className="text-sm underline cursor-pointer capitalize text-zinc-500">
                        {orderproduct?.deliverAddress.addressUser}
                      </span>
                    </Link>
                  </div>

                  {/* address */}
                  <div
                    onClick={() => {
                      navigator.clipboard.writeText(
                        orderproduct?.deliverAddress?.street +
                          orderproduct?.deliverAddress?.suburb +
                          orderproduct?.deliverAddress?.state +
                          orderproduct?.deliverAddress?.zipcode
                      );
                      setisAddressCopied(true);
                      setTimeout(() => {
                        setisAddressCopied(false);
                      }, 1000);
                    }}
                  >
                    <div className="flex mt-3 cursor-pointer">
                      <span className="mr-2 mt-0.5">
                        <GoLocation />
                      </span>
                      <span className="text-sm w-5/6 text-zinc-500">
                        {orderproduct?.deliverAddress &&
                          orderproduct?.deliverAddress?.street +
                            " , " +
                            orderproduct?.deliverAddress?.suburb +
                            " , " +
                            orderproduct?.deliverAddress?.state +
                            " , " +
                            orderproduct?.deliverAddress?.zipcode}
                      </span>
                    </div>
                    {isAddressCopied && (
                      <span className="flex item-end capitalize ">
                        <BiCheck size={20} className="mt-1" />{" "}
                        <span>copied</span>
                      </span>
                    )}
                  </div>

                  <div>
                    <div
                      onClick={() => {
                        navigator.clipboard.writeText(
                          orderproduct?.deliverAddress?.phoneNumber
                            ?.countryCode +
                            orderproduct?.deliverAddress.phoneNumber?.number
                        );
                        setisNOCopied(true);
                        setTimeout(() => {
                          setisNOCopied(false);
                        }, 1000);
                      }}
                      className="flex mt-3 items-end cursor-pointer"
                    >
                      <BiPhone className="mr-2" />
                      <span className="text-sm  text-zinc-500 mr-1">
                        {orderproduct?.deliverAddress?.phoneNumber?.countryCode}
                      </span>
                      <span className="text-sm  text-zinc-500">
                        {orderproduct?.deliverAddress.phoneNumber?.number}
                      </span>
                    </div>

                    {isNOCopied && (
                      <span className="flex item-end capitalize mt-1">
                        <BiCheck size={20} className="mt-1" />{" "}
                        <span>copied</span>
                      </span>
                    )}
                  </div>

                  {/* email */}

                  <div className="">
                    <div className="flex mt-3 items-center cursor-pointer gap-2">
                      <FiMail />

                      <p
                        className="text-sm text-zinc-500  cursor-pointer"
                        onClick={() => {
                          navigator.clipboard.writeText(
                            order?.orderBy?.user?.email
                          );
                          setisEmailCopied(true);
                          setTimeout(() => {
                            setisEmailCopied(false);
                          }, 1000);
                        }}
                      >
                        {order?.orderBy?.user?.email}
                      </p>
                    </div>
                    {isEmailCopied && (
                      <span className="mt-1 flex item-end capitalize ">
                        <BiCheck size={20} className="mt-1" />{" "}
                        <span>copied</span>
                      </span>
                    )}
                  </div>

                  {/* -----------------Pickup Address--------------- */}
                  <h3 className="mb-3 text-sm uppercase mt-8">
                    Pickup Address
                  </h3>
                  <div className="flex items-center">
                    <BiUser className="mr-2" />
                    <span className="text-sm  text-zinc-500">
                      {orderproduct?.merchant.name}
                    </span>
                  </div>
                  <div className="flex items-center mt-3">
                    <GoLocation className="mr-2" />
                    <span className="text-sm w-5/6 text-zinc-500">
                      {orderproduct?.pickupAddress &&
                        orderproduct?.pickupAddress?.street +
                          " , " +
                          orderproduct?.pickupAddress?.suburb +
                          " , " +
                          orderproduct?.pickupAddress?.state +
                          " , " +
                          orderproduct?.pickupAddress?.zipcode}
                    </span>
                  </div>

                  <div>
                    <div
                      onClick={() => {
                        navigator.clipboard.writeText(
                          orderproduct?.merchant?.mainContact
                        );
                        setisPickNOCopied(true);
                        setTimeout(() => {
                          setisPickNOCopied(false);
                        }, 1000);
                      }}
                      className="flex mt-3 items-center cursor-pointer"
                    >
                      <BiPhone className="mr-2" />

                      <span className="text-sm  text-zinc-500">
                        {orderproduct?.merchant?.mainContact}
                      </span>
                    </div>

                    {isPickNOCopied && (
                      <span className="flex item-end capitalize mt-1">
                        <BiCheck size={20} className="mt-1" />{" "}
                        <span>copied</span>
                      </span>
                    )}
                  </div>

                  {order?.shipmentTime && (
                    <div className="my-2">
                      <h3 className="mb-1 text-sm mt-8">Dispatch Time</h3>
                      <p className="text-sm">{order?.shipmentTime}</p>
                    </div>
                  )}
                  <h3 className="mb-3 text-sm uppercase mt-8">Total Amount</h3>
                  <p className="text-sm  font-medium">
                    ${orderproduct?.price} for {orderproduct?.products.length}{" "}
                    items
                  </p>
                </div>
              </div>

              <MessageLogsComponent
                messageLogs={orderproduct?.messageLogs}
                singleOrderId={orderproduct?._id}
              />
              <hr className="mt-4 border rounded" />
            </>
          ))}
        </>
      )}
    </div>
  );
};

export default OrderProductsRead;
