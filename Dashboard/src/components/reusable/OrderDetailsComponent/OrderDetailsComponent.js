/* eslint-disable react/jsx-no-target-blank */
import { lazy, useRef, useState } from "react";
import moment from "moment";

import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

// Icons
import { BiPhone, BiUser, BiMailSend, BiCheck } from "react-icons/bi";
import { GoLocation } from "react-icons/go";
import {
  orderProcessingMail,
  sendOrderDelayMail,
} from "../../../redux/Email/emailActions";
import MyModal from "../../reusable/reuseableComponents/MyModal";
import { SimpleInputField } from "../../reusable/InputField/InputField";
import MessageLogsComponent from "./MessageLogsComponent";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { updateOrder } from "../../../redux/orders/ordersActions";
import { FiMail } from "react-icons/fi";

const SelectOption = lazy(() => import("../../reuseablefields/SelectOption"));

const OrderDetailsComponent = ({
  singleOrder,
  handleEdit,
  handleStatusChange,
  statusList,
  selected,
  setSelected,
  processingStatus,
  handleProcessingStatusChange,
}) => {
  const userState = useSelector((state) => state.userState);
  const { userInfo } = userState;

  const dispatch = useDispatch();

  const [isOpen, setIsOpen] = useState(false);

  const [isCopied, setisCopied] = useState(false);
  const [isNOCopied, setisNOCopied] = useState(false);
  const [isPickNOCopied, setisPickNOCopied] = useState(false);
  const [isAddressCopied, setisAddressCopied] = useState(false);

  const [expectedDate, setexpectedDate] = useState();
  const [delayMailType, setdelayMailType] = useState("");
  const [productMailType, setproductMailType] = useState("");
  const [expectedDelivery, setexpectedDelivery] = useState("");
  const [mailProducts, setmailProducts] = useState([]);

  // partial proccess order
  const [ispartialOrderOpen, setIspartialOrderOpen] = useState(false);
  const [partialProducts, setpartialProducts] = useState([]);
  const [partialTrackingNumber, setpartialTrackingNumber] = useState("");
  const [partialTrackingUrl, setpartialTrackingUrl] = useState("");
  const [partialError, setpartialError] = useState("");

  const deliveryMode = useRef();
  //PARCEL-2
  const DeliverytimeStart = useRef();
  const DeliverytimeEnd = useRef();
  const parcelRestStart = useRef();
  const parcelRestEnd = useRef();

  //TIME SLOTHS
  // const timeSlots = ["9AM-12PM","12PM-3PM","3PM-6PM"]
  const get12Format = (time) => {
    var [h, m] = time.split(":");
    let res = `${(h % 12) + 12 * (h % 12 === 0)}:${m} ${h >= 12 ? "PM" : "AM"}`;
    return res;
  };
  const sendDelayMail = (e) => {
    e.preventDefault();
    if (delayMailType === "TIME") {
      let finalObj = {
        orderProductId: singleOrder._id,
        expectedDate,
        deliveryMode: deliveryMode.current.value,
      };
      if (window.confirm("are you sure?")) {
        dispatch(sendOrderDelayMail(finalObj));
      }
    } else {
      let { firstName, email } = singleOrder?.customer?.user;

      let finalObj = {
        type: productMailType,
        parcelOneProducts: mailProducts,
        customer: { firstName, email },
        orderProductId: singleOrder?._id,
        expectedDelivery,
        DeliverytimeStart: get12Format(DeliverytimeStart.current.value),
        DeliverytimeEnd: get12Format(DeliverytimeEnd.current.value),
      };

      if (singleOrder?.products?.length > 1) {
        finalObj.parcelTwoproducts = singleOrder?.products
          ?.filter(
            (prod) =>
              !mailProducts.some((product) => product._id === prod.product._id)
          )
          .map((prod) => prod.product);
        finalObj.parcelRestStart = parcelRestStart.current.value;
        finalObj.parcelRestEnd = parcelRestEnd.current.value;
      }
      if (window.confirm("are you sure?")) {
        dispatch(orderProcessingMail(finalObj, singleOrder?._id));
      }
    }
  };

  const handleProductProcessingMail = (product) => {
    if (mailProducts.length === 0) {
      setmailProducts([product]);
      return;
    }

    if (mailProducts.some((prod) => prod._id === product._id)) {
      setmailProducts([...mailProducts.filter((p) => p._id !== product._id)]);
    } else {
      setmailProducts([...mailProducts, product]);
    }
  };

  const managePartialProductsHandler = (prod) => {
    let i = partialProducts.indexOf(prod._id);
    if (i === -1) {
      setpartialProducts([...partialProducts, prod._id]);
    } else {
      partialProducts.splice(i, 1);
      setpartialProducts([...partialProducts]);
    }
  };

  const submitPartialOrder = () => {
    if (partialProducts.length === 0) {
      setpartialError("select any product");
    } else if (partialTrackingNumber.length < 2) {
      setpartialError("Tracking number must be greater than 3 characters.");
    } else if (partialTrackingUrl.length < 5) {
      setpartialError("Tracking Url must be greater than 5 characters.");
    } else if (partialProducts.length === singleOrder?.products.length) {
      setpartialError("Selected products must not be equal as all products");
    } else {
      let body = {
        ...singleOrder,
        partialOrderDetails: {
          products: partialProducts,
          trackingNumber: partialTrackingNumber,
          trackingUrl: partialTrackingUrl,
        },
        orderStatus: "Partialy Processed",
      };
      dispatch(updateOrder(singleOrder._id, body));
    }
  };

  console.log(singleOrder);

  return (
    <>
      {/* PARTIAL ORDER JUGAAD */}
      <MyModal isOpen={ispartialOrderOpen} setIsOpen={setIspartialOrderOpen}>
        <section className="md:w-104 w-full">
          <h4 className="mb-2">
            Proccess Partial Order
            <span className="text-xs text-zinc-600 ml-2">(1 of 2 package)</span>
          </h4>
          {partialError.length > 1 && (
            <div className="text-xs text-red-600 my-2">{partialError}</div>
          )}
          <div>
            {singleOrder?.products.map((prod) => (
              <div
                onClick={() => managePartialProductsHandler(prod.product)}
                key={prod.product._id}
                className={`p-3 rounded flex items-center mb-2 cursor-pointer ${
                  partialProducts?.includes(prod.product._id)
                    ? "bg-blue-500 text-white"
                    : "bg-zinc-50 text-zinc-700"
                }`}
              >
                <div className="w-6 h-6 mr-2">
                  <img
                    src={prod.product.images[0].url}
                    className="w-full h-full rounded mr-2"
                  />
                </div>
                <div className="text-sm text-inherit">{prod.product.name}</div>
              </div>
            ))}
          </div>

          <div className="mt-2">
            <SimpleInputField
              label="Tracking Number"
              placeholder="Tracking Number"
              name="trackingNumber"
              type="number"
              onChange={(e) => setpartialTrackingNumber(e.target.value)}
              value={partialTrackingNumber}
            />
            <SimpleInputField
              label="Tracking Url"
              placeholder="Tracking Url"
              name="trackingUrl"
              onChange={(e) => setpartialTrackingUrl(e.target.value)}
              value={partialTrackingUrl}
            />
          </div>
          <button onClick={submitPartialOrder} className="btn--primary">
            Submit Partial Order
          </button>
        </section>
      </MyModal>

      {/* NAME BAR */}
      <div className="flex md:flex-row flex-col md:items-center w-full justify-between border-b border-gray-50 border-solid pb-4 bg-white md:px-4 px-2 py-2">
        <div className="pl-2 md:pl-0">
          <div className="flex items-center">
            <span className="rounded-full text-sm bg-blue-100 w-4 h-4 p-5 flex items-center justify-center text-blue-600 mr-3">
              {singleOrder?.customer?.user?.firstName?.charAt(0) +
                singleOrder?.customer?.user?.lastName?.charAt(0)}
            </span>
            <span className="relative">
              <Link
                to={`/customer/${singleOrder?.customer?._id}`}
                target="_blank"
              >
                <h1 className="lg:text-xl cursor-pointer text-sm font-semibold hover:underline relative">
                  {singleOrder?.customer?.user?.firstName}{" "}
                  {singleOrder?.customer?.user?.lastName}
                </h1>
              </Link>
              {singleOrder?.order?.userProvider === "guest" && (
                <span className="absolute top-2 -right-14 bg-orange-400 text-white rounded-full px-2 text-xs">
                  Guest
                </span>
              )}

              <p className="text-zinc-400 text-xs">#{singleOrder?.invoiceID}</p>
            </span>
          </div>

          {/* Process status order */}
          <div className="flex md:items-center items-start mb-5 md:flex-row flex-col">
            <div className="mb-2 md:mb-0 mt-4 w-full md:w-52">
              <select
                className="my-input bg-white"
                onChange={(e) => handleProcessingStatusChange(e.target.value)}
                value={singleOrder?.processingStatus}
              >
                <option value="NOT_PROCESSED">Not Processed</option>
                <option value="PARTIALLY_PROCESSED">Partially processed</option>
                <option value="FULLY_PROCESSED">Fully Processed</option>
                <option value="LOCAL">Local</option>
                <option value="CART_CHECKED">Cart Checked</option>

                <option value="CART_CREATED">Cart Created</option>
                <option value="ON_PRIORITY">on priority</option>
              </select>
            </div>

            <button
              onClick={() => setIspartialOrderOpen(!ispartialOrderOpen)}
              className="btn--secondary md:ml-2 ml-0"
              disabled={
                singleOrder?.partialOrderDetails &&
                Object.keys(singleOrder?.partialOrderDetails).length > 1
              }
            >
              {singleOrder?.partialOrderDetails &&
              Object.keys(singleOrder?.partialOrderDetails).length > 1
                ? "Partial (1/2)"
                : singleOrder?.products.length < 2
                ? "Partial N/A"
                : "Partial Order"}
            </button>
          </div>
        </div>

        {/* order status */}
        <div className="flex md:flex-row flex-col md:items-center mt-3 md:mt-6">
          <div className="mr-4 mb-3 md:mb-0">
            <SelectOption
              label="Status"
              data={statusList ? statusList : []}
              defaultValue={singleOrder?.orderStatus}
              options={{ type: "array" }}
              selected={selected}
              setSelected={setSelected ? setSelected : ""}
              disabled={!singleOrder?.trackingUrl}
            />
          </div>

          {userInfo.role === "ROLE_ADMIN" ? (
            <div className="flex items-center md:pt-6 pt-2 pl-2">
              <button
                onClick={() => handleStatusChange()}
                className="btn--primary mr-2"
              >
                Save
              </button>
              <button onClick={handleEdit} className="btn--ternary">
                Edit
              </button>
            </div>
          ) : (
            <>
              {!singleOrder?.trackingUrl ? (
                <>
                  {singleOrder &&
                    singleOrder?.orderStatus === "Order Placed" && (
                      <button
                        className="btn--primary md:mt-5"
                        onClick={handleStatusChange}
                      >
                        Accept Order
                      </button>
                    )}

                  {singleOrder && singleOrder?.orderStatus === "Accepted" && (
                    <button
                      onClick={handleEdit}
                      className="btn--primary md:mt-5"
                    >
                      Ready To Ship
                    </button>
                  )}
                </>
              ) : (
                <>
                  {singleOrder &&
                    singleOrder?.orderStatus === "Shipment Booked" && (
                      <button
                        onClick={() => handleStatusChange("Dispatched")}
                        className="btn btn--primary md:mt-5"
                      >
                        Set Dispatched
                      </button>
                    )}
                </>
              )}
            </>
          )}
        </div>
      </div>

      <MessageLogsComponent
        messageLogs={singleOrder?.messageLogs}
        singleOrderId={singleOrder?._id}
      />

      <div className="flex flex-col lg:flex-row mt-2 md:px-4 px-2 py-2">
        {/* MAIN COLUMN ONE */}
        <div className="w-full lg:w-2/3 border-solid  border-r border-gray-100">
          {/* General information */}
          <div className="bg-white rounded-md p-4">
            {/* order date and time */}

            <div className="flex items-center mb-2">
              <h4 className="text-sm mr-2 font-semibold">Order Placed On:</h4>
              <h5 className="text-sm text-zinc-600 ">
                {moment(singleOrder?.createdAt).format("MMMM Do YYYY")}
              </h5>
              <h4 className="text-xs mr-2 font-semibold ml-2"> at </h4>
              <h4 className="text-sm">
                {moment(singleOrder?.createdAt).format("LT")}
              </h4>
            </div>

            <h4 className="font-medium text-lg">General Information</h4>
            <div className="border border-gray-100 p-4 mt-4">
              <div className="grid md:grid-cols-3 w-full -mx-1 overflow-hidden sm:-mx-1 lg:-mx-1 xl:-mx-2">
                {/* COLS */}
                <div className="my-1 px-1 w-full overflow-hidden ">
                  <div className="md:my-0 my-2">
                    <h5 className="">Customer Name</h5>
                    <Link
                      to={`/customer/${singleOrder?.customer._id}`}
                      target="_blank"
                    >
                      <p className="text-zinc-500 capitalize hover:underline">
                        {singleOrder?.customer?.user?.firstName}{" "}
                        {singleOrder?.customer?.user?.lastName}
                      </p>
                    </Link>
                  </div>
                </div>

                <div className="my-1 px-1 w-full overflow-hidden ">
                  <div className="md:my-0 my-2">
                    <h5>Customer Address</h5>
                    <p className="text-zinc-500 w-5/6 text-sm">
                      {singleOrder?.deliverAddress &&
                        singleOrder?.deliverAddress?.street +
                          " , " +
                          singleOrder?.deliverAddress?.suburb +
                          " , " +
                          singleOrder?.deliverAddress?.state +
                          " , " +
                          singleOrder?.deliverAddress?.zipcode}
                    </p>
                  </div>
                </div>

                <div className="my-1 px-1 w-full overflow-hidden ">
                  <div className="md:my-0 my-2 flex md:items-end justify-end flex-col">
                    <h5>Customer Total Orders</h5>
                    <Link
                      to={`/customer/${singleOrder?.customer._id}`}
                      target="_blank"
                    >
                      <p className="text-zinc-500 font-normal text-xl mt-2">
                        {singleOrder?.customer?.purchaseCount}
                      </p>
                    </Link>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap -mx-1 overflow-hidden sm:-mx-1  lg:-mx-1 xl:-mx-2">
                {/* COLS */}
                <div className="my-1 px-1 w-full overflow-hidden sm:my-1 sm:px-1  lg:my-1 lg:px-1 lg:w-1/2 xl:my-2 xl:px-2 xl:w-1/2">
                  <div className="md:my-0 my-2">
                    <h5>Total items</h5>
                    <p className="text-zinc-500">
                      {singleOrder?.products.length || 0} Product{" "}
                      {singleOrder?.products.length > 1 && "s"} ordered
                    </p>
                    <ul className="mt-1">
                      {singleOrder?.products.map((prod) => (
                        <Link
                          to={`/edit/${prod.product._id}?mid=${singleOrder?.merchant._id}`}
                          target="_blank"
                        >
                          <li className="text-zinc-500 text-xs hover:underline">
                            {prod.product.name}
                          </li>
                        </Link>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="my-1 px-1 w-full overflow-hidden sm:my-1 sm:px-1  lg:my-1 lg:px-1 lg:w-1/2 xl:my-2 xl:px-2 xl:w-1/2">
                  <div className="md:my-0 my-2">
                    <h5>Parcel details</h5>
                    <div className="text-zinc-500">
                      <p>
                        <span className="mr-2">
                          Weight: {singleOrder?.weight}
                        </span>
                        <span>Height: {singleOrder?.height}</span>
                      </p>
                      <p>
                        <span className="mr-2">
                          Length: {singleOrder?.length}
                        </span>
                        <span>Width: {singleOrder?.width}</span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ----------------- PRODUCTS DETAILS ------------------ */}
          <div className="border-t border-gray-100 mt-4 bg-white rounded-md p-4 border-solid pt-4 pb-6 pr-4">
            <h4 className="font-medium text-lg mb-6">Product Details</h4>

            {singleOrder?.products.map((prod) => (
              <div className="flex items-center justify-between bg-white px-2 pt-8 pb-2 border border-solid relative">
                {singleOrder.partialOrderDetails.products.includes(
                  prod.product._id
                ) && (
                  <div className="absolute top-2 left-2 text-xs text-zinc-500">
                    Partially Processed (1/2)
                  </div>
                )}
                <div className="w-auto flex items-start justify-between">
                  <div className="ml-2 mr-6 mb-2">
                    <img
                      className="max-h-20 min-w-20 object-contain rounded  transform transition duration-500 hover:scale-150"
                      src={
                        prod?.product.images[0] && prod.product.images[0].url
                      }
                      alt={prod?.product.name}
                    />
                  </div>
                  <div className="w-auto">
                    <h2 className="text-sm">{prod?.product.name}</h2>
                    <p className="text-zinc-500">
                      Price{" "}
                      {Number(prod?.discount) > 0 ? (
                        <>
                          <span className="line-through">${prod?.price}</span>{" "}
                          <span className="ml-2 text-zinc-800 font-medium">
                            ${Number(prod?.price - prod?.discount).toFixed(2)}
                          </span>
                        </>
                      ) : (
                        prod?.price
                      )}
                    </p>
                    {singleOrder?.merchant?.companyName ===
                      "Arktastic Watches" && (
                      <div className="flex items-center">
                        <p className="text-sm text-zinc-500">Raw Price</p>
                        <p className="text-zinc-600">&nbsp;{prod?.rawPrice}€</p>
                      </div>
                    )}
                    <p className="text-red-500 mt-2 font-medium ">
                      Qty- ({prod?.quantity})
                    </p>
                  </div>
                </div>

                {prod?.product.color && (
                  <p className="w-auto text-xs font-light text-zinc-500">
                    {prod?.product.color}
                  </p>
                )}
                <p className="w-auto text-xs font-semibold tracking-wide text-zinc-500">
                  {prod?.product.brand}
                </p>
              </div>
            ))}
          </div>

          {/* ----------------- PROCESSING DETAILS ------------------ */}
          <div className="border-t bg-white rounded-md mt-4 p-4 border-gray-100 border-solid py-4 pr-4">
            <h4 className="font-medium text-lg mb-6">Processing Details</h4>

            <div className="flex">
              <div className="w-2/6">
                <h4 className="mb-2">Shipment Mode</h4>
                <p className="text-zinc-700">
                  {singleOrder?.order?.shipmentMode || "N/A"}
                </p>
              </div>
              <div className="w-2/6">
                <h4 className="mb-2">Delivery agent</h4>
                <p className="text-zinc-700">
                  {singleOrder?.deliveryAgent || "N/A"}
                </p>
              </div>
              <div className="w-2/6">
                <h4 className="mb-2">Tracking Number</h4>
                <p className="text-zinc-700">
                  {singleOrder?.trackingNumber || "N/A"}
                </p>
              </div>
              <div className="w-auto">
                <h4 className="mb-2">Links</h4>
                {singleOrder && singleOrder?.order?.invoice && (
                  <div>
                    <a
                      href={singleOrder?.order?.invoice}
                      target="_blank"
                      className="underline text-green-500"
                    >
                      Customer Invoice
                    </a>
                  </div>
                )}
                {singleOrder && singleOrder?.customsInvoice && (
                  <div>
                    <a
                      href={singleOrder?.customsInvoice}
                      target="_blank"
                      className="underline text-red-500"
                    >
                      Customs-Form
                    </a>
                  </div>
                )}
                {singleOrder && singleOrder?.deliveryLabelUrl && (
                  <div>
                    <a
                      href={singleOrder?.deliveryLabelUrl}
                      target="_blank"
                      className="underline text-green-500"
                    >
                      Delivery Label
                    </a>
                  </div>
                )}
                {singleOrder && singleOrder?.trackingUrl && (
                  <div>
                    <a
                      href={singleOrder?.trackingUrl}
                      target="_blank"
                      className="underline text-green-500"
                    >
                      Tracking Link
                    </a>
                  </div>
                )}
                {!singleOrder?.trackingUrl && !singleOrder?.order?.invoice && (
                  <p>N/A</p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* MAIN COLUMN TWO */}
        {/*  -------------ADDRESSES------------ */}
        <div className="w-full lg:w-1/3 bg-white rounded-md p-4 md:mx-4 mt-4 md:mt-0">
          {/*  -------------Shipping Address------------ */}
          <h3 className="mb-3 text-sm uppercase">Shipping Address</h3>
          <div className="flex items-center">
            <span className="mr-2">
              <BiUser />
            </span>
            <span className="text-sm capitalize text-zinc-500">
              {singleOrder?.deliverAddress.addressUser}
            </span>
          </div>

          {/* address */}
          <div
            onClick={() => {
              navigator.clipboard.writeText(
                singleOrder?.deliverAddress?.street +
                  singleOrder?.deliverAddress?.suburb +
                  singleOrder?.deliverAddress?.state +
                  singleOrder?.deliverAddress?.zipcode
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
                {singleOrder?.deliverAddress &&
                  singleOrder?.deliverAddress?.street +
                    " , " +
                    singleOrder?.deliverAddress?.suburb +
                    " , " +
                    singleOrder?.deliverAddress?.state +
                    " , " +
                    singleOrder?.deliverAddress?.zipcode}
              </span>
            </div>
            {isAddressCopied && (
              <span className="flex item-end capitalize ">
                <BiCheck size={20} className="mt-1" /> <span>copied</span>
              </span>
            )}
          </div>

          {/* contact */}
          <div>
            <div
              onClick={() => {
                navigator.clipboard.writeText(
                  singleOrder?.deliverAddress?.phoneNumber?.countryCode +
                    singleOrder?.deliverAddress.phoneNumber?.number
                );
                setisNOCopied(true);
                setTimeout(() => {
                  setisNOCopied(false);
                }, 1000);
              }}
              className="flex mt-3 items-center cursor-pointer"
            >
              <span className="mr-2">
                <BiPhone />
              </span>
              <span className="text-sm  text-zinc-500 mr-1">
                {singleOrder?.deliverAddress?.phoneNumber?.countryCode}
              </span>
              <span className="text-sm  text-zinc-500">
                {singleOrder?.deliverAddress.phoneNumber?.number}
              </span>
            </div>
            {isNOCopied && (
              <span className="flex item-end capitalize ">
                <BiCheck size={20} className="mt-1" /> <span>copied</span>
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
                    singleOrder?.customer?.user?.email
                  );
                  setisCopied(true);
                  setTimeout(() => {
                    setisCopied(false);
                  }, 1000);
                }}
              >
                {singleOrder?.customer?.user?.email}
              </p>
            </div>
            {isCopied && (
              <span className="mt-1 flex item-end capitalize ">
                <BiCheck size={20} className="mt-1" /> <span>copied</span>
              </span>
            )}
          </div>

          {/* -----------------Pickup Address--------------- */}
          <h3 className="mb-3 text-sm uppercase mt-8">Pickup Address</h3>
          <div className="flex items-center">
            <span className="mr-2">
              <BiUser />
            </span>
            <span className="text-sm  text-zinc-500">
              {singleOrder?.merchant.name}
            </span>
          </div>
          <div className="flex mt-3">
            <span className="mr-2">
              <GoLocation />
            </span>
            <span className="text-sm w-5/6 text-zinc-500">
              {singleOrder?.pickupAddress &&
                singleOrder?.pickupAddress?.street +
                  " , " +
                  singleOrder?.pickupAddress?.suburb +
                  " , " +
                  singleOrder?.pickupAddress?.state +
                  " , " +
                  singleOrder?.pickupAddress?.zipcode}
            </span>
          </div>

          <div>
            <div
              onClick={() => {
                navigator.clipboard.writeText(
                  singleOrder?.merchant.mainContact
                );
                setisPickNOCopied(true);
                setTimeout(() => {
                  setisPickNOCopied(false);
                }, 1000);
              }}
              className="flex mt-3 items-center cursor-pointer"
            >
              <span className="mr-2">
                <BiPhone />
              </span>
              <span className="text-sm  text-zinc-500">
                {singleOrder?.merchant.mainContact}
              </span>
            </div>
            {isPickNOCopied && (
              <span className="flex item-end capitalize ">
                <BiCheck size={20} className="mt-1" /> <span>copied</span>
              </span>
            )}
          </div>

          <h3 className="mb-3 text-sm uppercase mt-8">Total Amount</h3>
          <p className="text-sm font-medium ">
            ${singleOrder?.price} for {singleOrder?.products.length || 0} items
          </p>
          {userInfo?.role === "ROLE_CUSTOMER" &&
            singleOrder &&
            singleOrder?.orderStatus === "Ready to Process" && (
              <>
                <h3>Important Information</h3>
                <p className="text-sm  text-zinc-500">
                  Your Delivery request has been submitted, You will receive an
                  email once the admin processes it.
                </p>
              </>
            )}
          <div>
            {/*  -------------Order Delay------------ */}
            {userInfo.role === "ROLE_ADMIN" && (
              <>
                <h3 className="mt-7 my-3 text-sm uppercase">
                  Order Delay Mail{" "}
                </h3>
                <div
                  className="mb-7 flex items-center cursor-pointer "
                  onClick={() => setIsOpen(true)}
                >
                  <BiMailSend size={25} className="text-green-500 mr-2" />
                  <span className="text-sm  text-green-500 underline capitalize">
                    send order delay mail
                  </span>
                </div>
                <MyModal isOpen={isOpen} setIsOpen={setIsOpen}>
                  <section className="w-104">
                    <form onSubmit={sendDelayMail}>
                      <div className="">
                        <div className="mt-8">
                          <div className="mb-8">
                            <label htmlFor="" className="my-label">
                              Select Delay Mail Type
                            </label>
                            <select
                              className="btn--simple"
                              value={delayMailType}
                              onChange={(e) => setdelayMailType(e.target.value)}
                              name="brandtype"
                              required
                            >
                              <option value="" selected disabled>
                                Select Type
                              </option>
                              <option value="TIME">Time</option>
                              <option
                                disabled={
                                  singleOrder?.products.length <= 1
                                    ? true
                                    : false
                                }
                                value="PRODUCT"
                              >
                                Products
                              </option>
                            </select>
                          </div>
                          {delayMailType === "TIME" && (
                            <>
                              <SimpleInputField
                                className="my-input"
                                value={expectedDate}
                                label={`enter expected delivery`}
                                onChange={(e) =>
                                  setexpectedDate(e.target.value)
                                }
                                name="expected date"
                                required
                                placeholder="Ex  5-10 "
                              />
                              <div className="ml-1  flex-1 mt-5">
                                <label htmlFor="" className="my-label">
                                  Delivery Mode:
                                </label>
                                <select
                                  as="select"
                                  className="my-input"
                                  ref={deliveryMode}
                                  required
                                >
                                  <option
                                    value=""
                                    ariaReadonly={true}
                                    selected
                                    disabled
                                  >
                                    Select Type
                                  </option>
                                  <option value="EXPRESS">EXPRESS</option>
                                  <option value="NORMAL">NORMAL</option>
                                </select>
                              </div>
                            </>
                          )}
                          {delayMailType === "PRODUCT" && (
                            <section>
                              <section className="mb-3 flex items-start justify-between">
                                {/* <div className="flex-1">
                                  <label htmlFor="" className="my-label">
                                    Product Delay Email Type
                                  </label>
                                  <select
                                    className="btn--simple w-9/12"
                                    value={productMailType}
                                    onChange={(e) => setproductMailType(e.target.value)}
                                    name="product"
                                    // required
                                  >
                                    <option value="" selected disabled>
                                      Select Type
                                    </option>
                                    <option value="EARLY">Arriving Early</option>
                                    <option value="DELAY">Arriving Late</option>
                                  </select>
                                </div> */}
                                <div className="flex-1 w-9/12">
                                  <label htmlFor="" className="my-label">
                                    Parcel 1 -- Expected Delivery Time
                                  </label>
                                  <DatePicker
                                    className="my-input"
                                    selected={expectedDelivery}
                                    minDate={new Date()}
                                    required
                                    name="datestart"
                                    onChange={(date) =>
                                      setexpectedDelivery(date)
                                    }
                                    placeholderText="click to start date"
                                  />
                                </div>
                              </section>
                              <section className="mb-2 flex justify-between items-start">
                                <div className="flex-1">
                                  <label htmlFor="" className="my-label">
                                    Parcel 1 - start time
                                  </label>
                                  <input
                                    ref={DeliverytimeStart}
                                    type="time"
                                    placeholder="hh:mm"
                                    id="time"
                                    required
                                    className="border p-2 w-11/12"
                                  />
                                </div>
                                <div className="flex-1">
                                  <label htmlFor="" className="my-label">
                                    Parcel 1 - end time
                                  </label>
                                  <input
                                    ref={DeliverytimeEnd}
                                    type="time"
                                    placeholder="hh:mm"
                                    id="time"
                                    required
                                    className="border p-2 w-11/12"
                                  />
                                </div>
                                {/* <button onclick="print()">Submit</button> */}
                              </section>
                              <section>
                                <div className="flex align-items-center mt-8">
                                  <div className="flex-1">
                                    <label htmlFor="" className="my-label">
                                      Parcel 2 - Expected Delivery (In days):
                                    </label>
                                    <select
                                      as="select"
                                      className="my-input"
                                      ref={parcelRestStart}
                                      required
                                    >
                                      <option
                                        value=""
                                        aria-readonly={true}
                                        selected
                                        disabled
                                      >
                                        Select Days
                                      </option>
                                      {new Array(31)
                                        .fill()
                                        .map((key, index) => (
                                          <option value={index + 1}>
                                            {index + 1}
                                          </option>
                                        ))}
                                    </select>
                                  </div>
                                  <h4 className="text-upper mx-2 my-auto">
                                    to
                                  </h4>
                                  <div className="ml-1  flex-1 mt-5">
                                    {/* <label htmlFor="" className="my-label">
                      Expected Delivery (TO):
                      </label> */}
                                    <select
                                      as="select"
                                      className="my-input"
                                      ref={parcelRestEnd}
                                      required
                                    >
                                      <option
                                        value=""
                                        aria-readonly={true}
                                        selected
                                        disabled
                                      >
                                        Select Days
                                      </option>
                                      {new Array(31)
                                        .fill()
                                        .map((key, index) => (
                                          <option value={index + 1}>
                                            {index + 1}
                                          </option>
                                        ))}
                                    </select>
                                  </div>
                                </div>
                              </section>

                              <div className="flex items-start">
                                {singleOrder?.products.map((prod) => (
                                  <div
                                    className={`flex w-32 items-start mb-2 mr-4 justify-between cursor-pointer`}
                                    onClick={() =>
                                      handleProductProcessingMail(prod.product)
                                    }
                                  >
                                    <div className=" w-auto flex items-start flex-col justify-between">
                                      <div
                                        className={`${
                                          mailProducts.some(
                                            (p) => p._id === prod.product._id
                                          )
                                            ? " border-blue-700"
                                            : "border-transparent"
                                        }
                                       border-2 rounded-md mb-2`}
                                      >
                                        <img
                                          className="max-h-24 min-w-24 object-contain rounded "
                                          src={
                                            prod?.product.images[0] &&
                                            prod.product.images[0].url
                                          }
                                          alt={prod?.product.name}
                                        />
                                      </div>
                                      <h2 className="text-xs w-28">
                                        {prod?.product.name.substring(0, 20) +
                                          "...."}
                                      </h2>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </section>
                          )}
                        </div>
                        <button
                          disabled={
                            delayMailType === "PRODUCT" &&
                            mailProducts.length < 1
                          }
                          className="btn--primary mt-7"
                        >
                          send email
                        </button>
                      </div>
                    </form>
                  </section>
                </MyModal>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default OrderDetailsComponent;
