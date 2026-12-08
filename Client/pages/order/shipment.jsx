import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/router";
import Link from "next/link";
import Image from "next/image";
import dayjs from "dayjs";
import { RiBillLine } from "react-icons/ri";
import { IoLocationSharp, IoNewspaperOutline } from "react-icons/io5";
import { getSingleOrder } from "../../redux/profile/profile.actions";
import Breadcrum from "../../components/ReusableComponents/breadcrum/Breadcrum.component";
import Spinner from "../../components/Layout/Spinner/Spinner";
import { BsCheck2Circle, BsClockFill, BsInfoCircle } from "react-icons/bs";
// import "animate.css";
import axios from "axios";
import { BACK_URI } from "../../config/keys";
import { FcFlashOn } from "react-icons/fc";

import MetaComponent from "../../components/ReusableComponents/metacomponent/MetaComponent";
import Tracking from "../../components/ReusableComponents/tracking/Tracking";

let trackingData = [
  {
    id: 0,
    status: "Order Placed",
    details: "Your order has been Placed with arktastic",
  },
  {
    id: 1,
    status: "Shipment Booked",
    details: "Your order has been Booked",
  },
  {
    id: 2,
    status: "Dispatched",
    details: "Your order has been Dispatched by AusPost",
  },
  {
    id: 3,
    status: "Delivered",
    details: "Your order has been Delivered",
  },
];

const shipment = () => {
  // Hooks
  const dispatch = useDispatch();
  const router = useRouter();

  let { orderid } = router.query;

  const auth = useSelector((state) => state.auth);
  const { customerInfo } = auth;

  const profileState = useSelector((state) => state.profileState);
  const { singleOrder } = profileState;

  const [breadcrumObj] = useState([
    {
      id: 1,
      name: "profile",
      link: "/profile?settings=orders",
    },
  ]);

  useEffect(() => {
    if (orderid && !singleOrder) {
      dispatch(getSingleOrder(orderid));
    }
    if (singleOrder && !singleOrder[0].order?.invoice) {
      genBill(singleOrder[0].order._id);
      dispatch(getSingleOrder(orderid));
    }
  }, [dispatch, orderid, singleOrder]);

  const genBill = async (id) => {
    const config = {
      headers: {
        Authorization: customerInfo.token,
      },
    };
    await axios.get(`${BACK_URI}/api/order/invoice/${id}`, config);
  };

  console.log(singleOrder);

  // myService.getUrl().then(function (url) {
  //   windowReference.location = url;
  // });
  const generateTrackingLink = async (orderProduct_id) => {
    var windowReference = window.open();
    const config = {
      headers: {
        Authorization: customerInfo.token,
      },
    };
    axios
      .post(`${BACK_URI}/api/delivery/status`, { orderProduct_id }, config)
      .then((response) => (windowReference.location = response.data));
  };

  return (
    <main className="mt min-h-screen">
      <MetaComponent title="Shipment" canonical="/order/shipment">
        {" "}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org/",
              "@type": "Product",
              name: "Arktastic",
              image: "<logo url>",
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: "4.9",
                bestRating: "5",
                worstRating: "3",
                ratingCount: "200",
                reviewCount: "200",
              },
            }),
          }}
        />
      </MetaComponent>

      <div className="px-4 md:px-20 pb-36">
        {!singleOrder ? (
          <Spinner />
        ) : (
          <>
            <div className="my-2 px-4 pb-4">
              <Breadcrum breadcrumObj={breadcrumObj} current="order" />
              <div className="flex items-center justify-between mt-4">
                <div className="flex items-center text-base">
                  <p className="md:text-sm text-xs uppercase">Order ID</p>
                  <h3 className=" ml-2 ">
                    #{singleOrder && singleOrder[0]?.invoiceID}
                  </h3>
                </div>
                <div className="flex items-center  text-base">
                  {/* <p className="text-base capitalize">Items Summary</p> */}
                </div>
              </div>
            </div>

            {/* covid notice */}
            {/* <div className="border border-solid mx-auto  bg-green-50 bg-opacity-40 rounded p-2 my-2 mb-5">
              <h5 className="md:text-base text-sm capitalize  text-green-600 font-normal">
                NOTE : Due To COVID-19 Restrictions Deliveries Might Take Longer
                Than Usual.
              </h5>
            </div> */}

            <div className="md:grid  md:grid-cols-5 gap-x-6 ">
              <div className="w-full   col-span-3  flex flex-col">
                {/* Order status */}
                <div className="pb-7 h-full pt-4 border bg-white">
                  <h1 className="mb-2 capitalize text-base px-6">
                    packages status
                  </h1>
                  <hr />
                  {singleOrder.map((orderproduct, i) => (
                    <div key={orderproduct._id} className=" mt-3">
                      <div className="px-4 md:px-6">
                        <div>
                          {orderproduct.products.map((item, index) => (
                            <div
                              key={item._id}
                              className={`grid md:grid-cols-6 pt-4 px-2 border-b pb-6 ${
                                orderproduct?.partialOrderDetails &&
                                orderproduct?.partialOrderDetails?.products.includes(
                                  item.product._id
                                )
                                  ? "bg-green-50"
                                  : "bg-white"
                              }`}
                            >
                              <div className="col-span-3 relative order-2 md:order-1 flex items-center">
                                <div className="w-20 ">
                                  <a
                                    href={`/details/${item.product.slug}`}
                                    className="underline md:text-base text-sm "
                                    target="_blank"
                                  >
                                    <Image
                                      src={
                                        item.product &&
                                        item.product?.images[0] &&
                                        item.product.images[0].url
                                      }
                                      height={70}
                                      width={70}
                                      priority
                                      objectFit="contain"
                                      alt={item.product.name}
                                      className="h-24 mx-auto "
                                    />
                                  </a>
                                </div>
                                <div className="w-full ml-2">
                                  <a
                                    href={`/details/${item.product.slug}`}
                                    className="cursor-pointer md:text-base text-sm"
                                    target="_blank"
                                  >
                                    <div className="grid  grid-cols-4">
                                      <h3 className="md:text-base text-sm cursor-pointer font-light col-span-3">
                                        {item.product.name}
                                      </h3>
                                      <div className="md:text-sm text-xs text-center">
                                        <p className="mx-auto">
                                          ${item?.price}
                                        </p>
                                      </div>
                                    </div>
                                  </a>
                                  <p className="md:text-sm text-xs text-zinc-500 mt-1">
                                    Size - {item.size}
                                  </p>
                                  <p className="md:text-sm text-xs text-zinc-500 mt-1">
                                    Qty - {item.quantity}
                                  </p>
                                </div>
                              </div>

                              <div className="col-span-3 md:mb-0 mb-5 order-1 md:order-2 flex flex-col items-end justify-center">
                                {/* PARTIAL PROCCESSING */}
                                {orderproduct.orderStatus ===
                                "Partialy Processed" ? (
                                  <div className="flex justify-between items-start mb-2 w-full">
                                    {orderproduct?.partialOrderDetails &&
                                    orderproduct?.partialOrderDetails?.products.includes(
                                      item.product._id
                                    ) ? (
                                      <>
                                        <div className="grid grid-cols-5 items-start mx-auto  w-full">
                                          <div className="mx-auto col-span-2">
                                            <span
                                              className={`px-3 w-auto inline-flex whitespace-nowrap text-xs leading-5 font-medium rounded-full bg-green-100 text-green-800`}
                                            >
                                              Item arriving soon
                                            </span>
                                          </div>

                                          <div
                                            className={`col-span-3 flex flex-col items-start `}
                                          >
                                            <div
                                              className={` flex flex-col items-start `}
                                            >
                                              <div
                                                className={
                                                  "ml-7 md:text-sm text-xs font-medium uppercase cursor-pointer text-blue-700"
                                                }
                                                onClick={() =>
                                                  window.open(
                                                    orderproduct
                                                      ?.partialOrderDetails
                                                      .trackingUrl,
                                                    "_blank"
                                                  )
                                                }
                                              >
                                                Track Parcel
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                      </>
                                    ) : (
                                      <div className="grid grid-cols-5 items-start mx-auto w-full">
                                        <div className="mx-auto col-span-2">
                                          {/* <span
                                            className={`px-3 w-auto inline-flex text-xs whitespace-nowrap md:text-sm text-xs leading-5 font-medium rounded-full ${
                                              orderproduct.orderStatus === "Order Placed"
                                                ? "bg-blue-100 text-blue-800"
                                                : orderproduct.orderStatus === "Delivered"
                                                ? "bg-green-100 text-green-800"
                                                : "bg-yellow-100 text-yellow-700"
                                            }`}
                                          >
                                            {" "}
                                            <div
                                              className={`h-2 w-2 ${
                                                orderproduct.orderStatus === "Order Placed"
                                                  ? "bg-blue-400"
                                                  : orderproduct.orderStatus === "Delivered"
                                                  ? "bg-green-400"
                                                  : "bg-yellow-400"
                                              } my-auto rounded-full mr-2`}
                                            ></div>
                                            {orderproduct.orderStatus}
                                          </span> */}
                                        </div>

                                        <div
                                          className={`col-span-5 flex flex-col items-start ml-4`}
                                        >
                                          <div
                                            className={`flex flex-col items-start `}
                                          >
                                            <p className=" mt-1  flex items-start ">
                                              <span className="md:text-sm text-xs capitalize flex items-center text-yellow-700 font-normal">
                                                Due to some delays, we are
                                                sending some products marked
                                                light green right now, other may
                                                take extra 2-4 working days,
                                                sorry for inconvenience.
                                              </span>
                                            </p>
                                          </div>
                                        </div>
                                      </div>
                                    )}
                                  </div>
                                ) : (
                                  index === 0 && (
                                    <div className="grid grid-cols-5 items-start mx-auto  w-full">
                                      <div className="mx-auto col-span-2">
                                        <span
                                          className={`px-3 w-auto inline-flex whitespace-nowrap md:text-sm text-xs leading-5 font-medium rounded-full ${
                                            orderproduct.orderStatus ===
                                            "Order Placed"
                                              ? "bg-blue-100 text-blue-800"
                                              : orderproduct.orderStatus ===
                                                "Delivered"
                                              ? "bg-green-100 text-green-800"
                                              : "bg-yellow-100 text-yellow-700"
                                          }`}
                                        >
                                          {" "}
                                          <div
                                            className={`h-2 w-2 ${
                                              orderproduct.orderStatus ===
                                              "Order Placed"
                                                ? "bg-blue-400"
                                                : orderproduct.orderStatus ===
                                                  "Delivered"
                                                ? "bg-green-400"
                                                : "bg-yellow-400"
                                            } my-auto rounded-full mr-2`}
                                          ></div>
                                          {orderproduct.orderStatus}
                                        </span>
                                      </div>

                                      <div
                                        className={`col-span-3 flex flex-col items-start `}
                                      >
                                        <div
                                          className={` flex flex-col items-start `}
                                        >
                                          {(orderproduct.orderStatus !==
                                            "Delivered" ||
                                            dayjs(
                                              orderproduct?.returnEligibilityDate
                                            ).diff(new Date(), "d") >= 0) && (
                                            <div
                                              className={`ml-7 md:text-sm text-xs font-medium uppercase cursor-pointer ${
                                                orderproduct?.trackingUrl
                                                  ? "text-blue-700"
                                                  : " text-zinc-300 pointer-events-none"
                                              } `}
                                              onClick={() =>
                                                generateTrackingLink(
                                                  orderproduct._id
                                                )
                                              }
                                            >
                                              track order
                                            </div>
                                          )}

                                          <p className=" mt-1  flex items-start ">
                                            <span className="md:text-sm text-xs capitalize flex items-center">
                                              {orderproduct.orderStatus ===
                                              "Delivered" ? (
                                                <div className="text-green-500 flex  font-medium items-center">
                                                  <BsCheck2Circle
                                                    size={15}
                                                    className="text-green-600 mx-2"
                                                  />
                                                  Delivered Succesfully
                                                </div>
                                              ) : (
                                                <div
                                                  className={`flex items-start ${
                                                    !orderproduct?.trackingUrl &&
                                                    "text-red-700 font-normal"
                                                  }`}
                                                >
                                                  <BsInfoCircle
                                                    size={18}
                                                    className={`mx-2`}
                                                  />
                                                  {!orderproduct?.trackingUrl
                                                    ? `
                                        you can start tracking your order once it's shipped from seller`
                                                    : `you can manage / track your parcel directly from track order`}
                                                </div>
                                              )}
                                            </span>
                                          </p>
                                        </div>
                                      </div>
                                    </div>
                                  )
                                )}

                                {orderproduct?.deliveryDate &&
                                  dayjs(
                                    orderproduct?.returnEligibilityDate
                                  ).diff(new Date(), "d") >= 0 && (
                                    <Link
                                      href={{
                                        pathname: "/returnreq",
                                        query: {
                                          id: orderproduct._id,
                                          back: orderproduct.order._id,
                                        },
                                      }}
                                    >
                                      <button className="btn py-1 w-40 flex items-center justify-center mt-4 border border-black    hover:bg-black hover:text-white focus:outline-none focus:ring-2 focus:ring-offset-2 px-8 md:text-sm text-xs mb-auto">
                                        Request Return
                                      </button>
                                    </Link>
                                  )}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                      {i < singleOrder.length - 1 && <hr className="my-2 " />}
                    </div>
                  ))}
                </div>

                {/* Tracking */}
                <div className="bg-white mt-8  py-6 px-5 md:px-9 text-sm shadow-sm md:w-10/12 w-11/12 mb-36">
                  <p className=" text-sm md:text-lg font-normal my-2 md:my-0 capitalize ">
                    Tracking Details
                  </p>

                  <section className="bg-inherit pt-4 pb-8">
                    <div className="mb-4">
                      <div>
                        <div className="lg:py-6 lg:pr-16 md:flex md:items-center md:justify-between">
                          {singleOrder.map((orderproduct, i) => (
                            <div className="">
                              {/* <div className="flex">
                                <h5 className="flex w-16 flex-col mr-5 text-sm md:text-base font-medium">
                                  12 Feb
                                  <span className="font-light text-xs mt-2 text-gray-500">
                                    4:30 AM
                                  </span>
                                </h5>
                                <div className="flex flex-col items-center mr-4">
                                  <div>
                                    <div className="flex items-center justify-center w-5 h-5 border rounded-full">
                                      <div className="flex items-center bg-green-100 text-gray-600 justify-center w-5 h-5 border rounded-full">
                                        <svg
                                          className="w-6 text-gray-600 "
                                          stroke="currentColor"
                                          viewBox="0 0 24 24"
                                        >
                                          <polyline
                                            fill="none"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeMiterlimit="10"
                                            points="6,12 10,16 18,8"
                                          />
                                        </svg>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                                <div className="w-8/12 pb-8">
                                  <p className="text-black mb-2  text-sm md:text-base capitalize md:font-normal font-medium">
                                    Order placed
                                  </p>
                                  <p className="text-gray-600 text-xs capitalize">
                                    order placed with Arktastic
                                  </p>
                                </div>
                              </div> */}

                              {trackingData?.map((a, i) => (
                                <Tracking
                                  status={a.status}
                                  detail={a.details}
                                  date={
                                    i == 0
                                      ? dayjs(orderproduct?.createdAt).format(
                                          "DD-MM-YYYY"
                                        )
                                      : orderproduct?.messageLogs.find((el) =>
                                          el?.extras.includes(a.status)
                                        )
                                      ? dayjs(
                                          orderproduct?.messageLogs.find((el) =>
                                            el?.extras.includes(a.status)
                                          )?.createdAt
                                        ).format("DD-MM-YYYY")
                                      : ""
                                  }
                                  time={
                                    i == 0
                                      ? dayjs(orderproduct?.createdAt).format(
                                          "hh:mm"
                                        )
                                      : orderproduct?.messageLogs.find((el) =>
                                          el?.extras.includes(a.status)
                                        )
                                      ? dayjs(
                                          orderproduct?.messageLogs.find((el) =>
                                            el?.extras.includes(a.status)
                                          )?.createdAt
                                        ).format("hh:mm")
                                      : ""
                                  }
                                  check={
                                    i <=
                                    trackingData.findIndex(
                                      (a) =>
                                        orderproduct?.orderStatus === a.status
                                    )
                                  }
                                />
                              ))}

                              {/* <div className="flex">
                                <h5 className="flex w-16 flex-col mr-5 text-sm md:text-base font-medium">
                                  12 Feb
                                  <span className="font-light text-xs mt-2 text-gray-500">
                                    4:30 AM
                                  </span>
                                </h5>
                                <div className="flex flex-col items-center mr-4">
                                  <div>
                                    <div className="flex items-center justify-center w-5 h-5 border rounded-full">
                                      {orderproduct?.orderStatus ===
                                      "Dispatched" ? (
                                        <div className="flex items-center bg-green-100 text-gray-600 justify-center w-5 h-5 border rounded-full">
                                          <svg
                                            className="w-6 text-gray-600 "
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                          >
                                            <polyline
                                              fill="none"
                                              strokeWidth="2"
                                              strokeLinecap="round"
                                              strokeLinejoin="round"
                                              strokeMiterlimit="10"
                                              points="6,12 10,16 18,8"
                                            />
                                          </svg>
                                        </div>
                                      ) : (
                                        <div className="flex items-center bg-green-100 text-gray-600 justify-center w-5 h-5 border rounded-full"></div>
                                      )}
                                    </div>
                                  </div>
                                </div>
                                <div className="w-8/12 pb-8">
                                  <p className="text-black mb-2  text-sm md:text-base capitalize md:font-normal font-medium">
                                    Dispatched
                                  </p>
                                  <p className="text-gray-600 text-xs capitalize">
                                    Your order has Dispatched.
                                  </p>
                                </div>
                              </div>

                              <div className="flex">
                                <h5 className="flex w-16 flex-col mr-5 text-sm md:text-base font-medium">
                                  12 Feb
                                  <span className="font-light text-xs mt-2 text-gray-500">
                                    4:30 AM
                                  </span>
                                </h5>
                                <div className="flex flex-col items-center mr-4">
                                  <div>
                                    <div className="flex items-center justify-center w-5 h-5 border rounded-full">
                                      {orderproduct?.orderStatus ===
                                      "Delivered" ? (
                                        <div className="flex items-center bg-green-100 text-gray-600 justify-center w-5 h-5 border rounded-full">
                                          <svg
                                            className="w-6 text-gray-600 "
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                          >
                                            <polyline
                                              fill="none"
                                              strokeWidth="2"
                                              strokeLinecap="round"
                                              strokeLinejoin="round"
                                              strokeMiterlimit="10"
                                              points="6,12 10,16 18,8"
                                            />
                                          </svg>
                                        </div>
                                      ) : (
                                        <div className="flex items-center bg-green-100 text-gray-600 justify-center w-5 h-5 border rounded-full"></div>
                                      )}
                                    </div>
                                  </div>
                                </div>
                                <div className="w-8/12 pb-8">
                                  <p className="text-black mb-2  text-sm md:text-base capitalize md:font-normal font-medium">
                                    Delivered
                                  </p>
                                  <p className="text-gray-600 text-xs capitalize">
                                    Your order has been Delivered.
                                  </p>
                                </div>
                              </div> */}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </section>
                </div>
              </div>

              {/* Payment detail*/}
              <div
                className="w-full bg-zinc-50  col-span-2 mx-auto order pt-2 px-4 child-mb-2"
                style={{ maxHeight: "100vh" }}
              >
                <div className=" p-4">
                  <div className="flex text-base justify-between items-center mb-4">
                    <h2 className="font-medium">Payment status</h2>
                    {singleOrder && singleOrder[0].order?.paymentReceived ? (
                      <h5 className=" text-green-600 font-normal flex items-center">
                        Completed
                        <BsCheck2Circle className="ml-2 text-green-700" />
                      </h5>
                    ) : (
                      <h5 className="text-yellow-500 font-normal flex items-center">
                        Pending
                        <BsClockFill className="ml-2 text-yellow-500 md:text-base text-sm" />
                      </h5>
                    )}
                  </div>

                  <div className="child-mb-2">
                    <div className="flex text-base justify-between items-center">
                      <p className="text-zinc-500 md:text-base text-sm md:text-base">
                        Order Placed
                      </p>
                      <h3 className="text-base ">
                        {dayjs(singleOrder && singleOrder[0].createdAt).format(
                          "DD-MM-YYYY"
                        )}
                      </h3>
                    </div>
                    <div className="flex text-base justify-between items-center">
                      <p className="text-zinc-500 md:text-base text-sm md:text-base">
                        Sub total
                      </p>
                      <h3 className="text-base ">
                        ${singleOrder[0].order.subTotalAmount.toFixed(2)}
                      </h3>
                    </div>
                    <div className="flex text-base justify-between items-center">
                      <p className="text-zinc-500 md:text-base text-sm md:text-base">
                        Shipping Price
                      </p>
                      <h3 className="text-base ">
                        ${singleOrder[0].order.deliveryCharges}
                      </h3>
                    </div>

                    <div className="flex text-base justify-between items-center">
                      <p className="text-zinc-500 md:text-base text-sm md:text-base">
                        Taxes (included in subtotal)
                      </p>
                      <h3 className="text-base ">
                        $
                        {(
                          0.1 * Number(singleOrder[0].order.totalAmount)
                        ).toFixed(2)}
                      </h3>
                    </div>
                    <div className="flex text-base justify-between items-center">
                      <p className="text-zinc-500 md:text-base text-sm md:text-base">
                        Payment fee
                      </p>
                      <h3 className="text-base ">$0.00</h3>
                    </div>
                    {singleOrder[0].order?.discounted ? (
                      <div className="flex text-base justify-between items-center">
                        <p className="text-zinc-500">Discount</p>
                        <h3 className="text-base text-blue-500">
                          -${singleOrder[0].order.discounted}
                        </h3>
                      </div>
                    ) : null}
                  </div>
                </div>
                {singleOrder[0].order.shipmentTime && (
                  <div className="px-4 pt-0 mb-4">
                    <div className="flex text-base justify-between items-center mb-1">
                      <h2 className="font-medium">Estimate Dispatch Time</h2>
                      {singleOrder[0].order.shipmentTime && (
                        <div className="font-semibold">
                          {singleOrder[0].order.shipmentTime}
                        </div>
                      )}
                    </div>
                    <p className="text-sm text-zinc-500">
                      Note: Once your order is dispatched you will be notified
                      via email & your package will be sent via medium you chose
                      while ordering.
                    </p>
                  </div>
                )}

                <div className="p-4 mt-3  border-t border-b text-base">
                  <div className="flex justify-between items-center">
                    <p className="font-medium">Total</p>
                    <h3>${singleOrder[0].order.totalAmount.toFixed(2)}</h3>
                  </div>
                </div>
                <div className="child-mb-1 mt-4 text-lg px-4 pt-4 capitalize">
                  <h1 className="font-medium text-base">order details</h1>
                  <p className="text-zinc-900 mt-4 md:text-base text-sm">
                    shipping address
                  </p>
                  <h3 className="text-zinc-500 md:text-base text-sm capitalize">
                    {singleOrder[0].deliverAddress.street +
                      " " +
                      singleOrder[0].deliverAddress.state +
                      " " +
                      singleOrder[0].deliverAddress.zipcode}
                    <br />
                    {singleOrder[0].deliverAddress.country}
                  </h3>
                  <div>
                    <p className="text-zinc-900 md:text-base text-sm mb-1 mt-4">
                      Payment
                    </p>
                    <h5 className="md:text-base text-sm text-zinc-500">
                      Online Transaction
                    </h5>
                  </div>
                </div>
                <div className="flex mt-10 items-center flex-wrap p-4 justify-between">
                  {singleOrder && singleOrder[0].order?.invoice && (
                    <a
                      target="_blank"
                      className="btn text-white bg-black hover:bg-zinc-800 py-3 px-4 flex relative items-center md:mb-0"
                      href={singleOrder && singleOrder[0].order?.invoice}
                    >
                      <IoNewspaperOutline size={13} className="mr-2" />
                      Download Invoice
                    </a>
                  )}
                  <a className="btn--outline" href="/explore/contactus">
                    Cancellation
                  </a>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </main>
  );
};

export default shipment;
