import { useEffect, useState } from "react";

// NEXT
import Link from "next/link";
import { useRouter } from "next/router";
import dynamic from "next/dynamic";

// REDUX
import { useSelector, useDispatch } from "react-redux";

// LOCALS
// import "animate.css";
import { AiOutlineCheck, AiOutlineLoading } from "react-icons/ai";
import CheckoutProgress from "../checkout-components/CheckoutProgress";
import Breadcrum from "../../ReusableComponents/breadcrum/Breadcrum.component";
import { isEmpty } from "../../../helpers/lodash";
import { addItemTemp, updateItem } from "../../../redux/cart/cart.actions";
import { ecSendCheckoutPaymentOptions } from "../../../helpers/ec";
import { guestLogin } from "../../../redux/auth/auth.actions";

const Spinner = dynamic(() => import("../../Layout/Spinner/Spinner"));

const CheckoutOrders = dynamic(() => import("../checkout-components/CheckoutOrders"), {
  ssr: false,
  loading: () => <Spinner />,
});

const CheckoutAddress = ({ cartItems, profile }) => {
  const router = useRouter();
  const dispatch = useDispatch();
  const [selectedMode, setselectedMode] = useState(null);
  const auth = useSelector((state) => state.auth);
  const { customerInfo, guestInfo } = auth;

  const cartState = useSelector((state) => state.cart);
  const { updateLoading } = cartState;

  const paymentState = useSelector((state) => state.paymentState);
  const { token } = paymentState;

  const [breadcrumObj] = useState([
    {
      id: 1,
      name: "Bag",
      link: "/cart",
    },
  ]);

  useEffect(() => {
    ecSendCheckoutPaymentOptions(2, "Address");
    setselectedMode(cartItems.shipmentMode);
  }, []);

  useEffect(() => {
    if (!isEmpty(guestInfo)) {
      router.push({
        pathname: "/checkout/confirmation",
        query: {
          cartsuccess: token,
        },
      });
    }
  }, [guestInfo]);

  const handleShipmentModeChange = (mode) => {
    setselectedMode(mode);
    let obj = { shipmentMode: mode };
    if (isEmpty(customerInfo)) {
      dispatch(addItemTemp(cartItems, mode));
      // TODO-shipmentMode
    } else {
      dispatch(
        updateItem(obj, (data) => {
          setselectedMode(data);
        })
      );
    }
  };
  const handleProcceedConfirmation = () => {
    const [firstName, lastName] = profile.address.addressUser.split(" ");
    profile.firstName = firstName;
    profile.lastName = lastName ? lastName : "";
    profile.email = profile.address.email;
    profile.cart = cartItems;

    if (isEmpty(customerInfo)) {
      dispatch(guestLogin(profile));
    } else {
      router.push({
        pathname: "/checkout/confirmation",
        query: {
          cartsuccess: token,
        },
      });
    }
  };

  return (
    <>
      <div>
        <Breadcrum breadcrumObj={breadcrumObj} />
        <CheckoutProgress title="Checkout &amp; Address" steps={2} />
        <div className="grid gap-10 md:grid-cols-2 mt-7 mb-9">
          <div className="order-2 md:order-1 md:w-11/12">
            <div className="mb-6">
              <div className="text-lg font-medium">Shipping Service</div>
              <div className="flex items-start flex-col  mt-4">
                {Number(cartItems?.cartSubTotal) <= 110 && (
                  <p className=" text-zinc-800 md:text-base text-sm mb-4 capitalize">
                    Add Another
                    {cartItems.cartSubTotal <= 45 ? (
                      <>
                        <span className="font-semibold">
                          {" "}
                          A${(45 - Number(cartItems?.cartSubTotal)).toFixed(2)}
                        </span>{" "}
                        for free standard delivery
                      </>
                    ) : (
                      <>
                        <span className="font-semibold">
                          {" "}
                          A${(110 - Number(cartItems?.cartSubTotal)).toFixed(2)}
                        </span>{" "}
                        for free Express delivery
                      </>
                    )}
                  </p>
                )}

                <div
                  className={`w-full py-2 px-3  border  ${
                    selectedMode === "EXPRESS"
                      ? "bg-green-50 border-green-500  bg-opacity-70 border-opacity-50"
                      : "border-gray-200"
                  }  rounded flex items-center`}
                >
                  {" "}
                  <label
                    htmlFor="shipment"
                    className="flex w-full "
                    onClick={() => handleShipmentModeChange("EXPRESS")}
                  >
                    <div className="relative  flex items-center my-auto caret-transparent">
                      <input
                        type="radio"
                        id="express"
                        name="shipment"
                        defaultChecked={cartItems.shipmentMode == "EXPRESS"}
                        className={`outline-none  appearance-none rounded  w-5 h-5 ${
                          selectedMode === "EXPRESS" ? "bg-green-200" : "bg-zinc-200"
                        }`}
                      />
                      {selectedMode === "EXPRESS" && (
                        <AiOutlineCheck
                          size={15}
                          className="check-icon  absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2  "
                        />
                      )}
                    </div>
                    <div className="ml-5 w-full flex items-center justify-between">
                      <div>
                        <h4 className="md:text-base text-sm  mb-1">Express Delivery</h4>
                        <h5 className="md:text-sm text-xs font-base text-zinc-500">
                          2 - 5 business days
                        </h5>
                        <p className="text-xs text-zinc-500">
                          Package will be sent via express shipment after dispatch
                        </p>
                      </div>
                      <p
                        className={`${
                          Number(cartItems?.cartSubTotal) >= 110 ? "bg-green-200" : "bg-yellow-100 "
                        } font-medium rounded-full px-3 h-4 flex items-center  md:text-sm text-xs py-1`}
                      >
                        {Number(cartItems?.cartSubTotal) >= 110
                          ? "FREE"
                          : Number(cartItems?.cartSubTotal) <= 45
                          ? "A$12.00"
                          : "A$10.00"}
                      </p>
                    </div>
                  </label>
                </div>
                {/* {Number(cartItems?.cartSubTotal) < 110 && ( */}
                <div
                  className={`w-full py-2 px-3 mt-4 border  ${
                    selectedMode === "STANDARD"
                      ? "bg-green-50 border-green-500  bg-opacity-70 border-opacity-50"
                      : "border-gray-200"
                  }  rounded flex items-center`}
                >
                  <label
                    htmlFor="shipment"
                    className="flex w-full"
                    onClick={() => handleShipmentModeChange("STANDARD")}
                  >
                    <div className="relative  flex items-center my-auto caret-transparent">
                      <input
                        type="radio"
                        id="standard"
                        name="shipment"
                        defaultChecked={cartItems.shipmentMode == "STANDARD"}
                        className={`outline-none  appearance-none rounded  w-5 h-5 ${
                          selectedMode === "STANDARD" ? "bg-green-200" : "bg-zinc-200"
                        }`}
                      />
                      {selectedMode === "STANDARD" && (
                        <AiOutlineCheck
                          size={15}
                          className="check-icon absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2  "
                        />
                      )}
                    </div>
                    <div className="ml-5 w-full flex items-center justify-between">
                      <div>
                        <h4 className="md:text-base text-sm font-base mb-1">Standard Delivery</h4>
                        <h5 className="md:text-sm text-xs font-base text-zinc-500">
                          4 - 8 business days
                        </h5>
                      </div>
                      <p
                        className={`${
                          Number(cartItems?.cartSubTotal) <= 45 ? "bg-yellow-100" : "bg-green-200"
                        } font-medium rounded-full px-3 h-4 flex items-center  md:text-sm text-xs py-1`}
                      >
                        {Number(cartItems?.cartSubTotal) <= 45 ? "A$7.95" : "FREE"}
                      </p>
                    </div>
                  </label>
                </div>
                {/* )} */}
              </div>
            </div>
            <div className="text-capitalize mt-10 font-medium  text-lg mb-4">Delivery Address</div>
            <div className="text-zinc-500  ml-1">
              {isEmpty(customerInfo) ? (
                <Link
                  href={{
                    pathname: "/checkout/guest",
                    query: {
                      cartsuccess: token,
                    },
                  }}
                >
                  <a href="#!" className="underline ">
                    Change{" "}
                  </a>
                </Link>
              ) : (
                <Link
                  href={{
                    pathname: "/address/list",
                    query: {
                      manage: "checkout",
                      returnurl: "/checkout/address",
                      cartsuccess: token,
                    },
                  }}
                >
                  <a href="#!" className="underline ">
                    Change
                  </a>
                </Link>
              )}
              &nbsp; the delivery address.
            </div>
            <div className="mt-5 ml-1">
              <h4 className="font-normal mb-2">Deliver To :</h4>
              <h4 className="text-zinc-700 mb-1">{profile?.address.addressUser}</h4>
              <p className="md:text-base text-sm text-zinc-500 mb-3">
                {profile?.address.street}
                <br />
                {profile?.address.suburb + " , " + profile?.address.zipcode},
                <br />
                {`${profile?.address.phoneNumber.countryCode} ${profile?.address.phoneNumber.number}`}
                ,
                <br />
                {profile?.address.country}
              </p>
            </div>

            <div className="my-7 flex justify-between items-center ml-1">
              <Link href="/cart">
                <button className="btn--outline whitespace-nowrap mr-2">
                  <span>Back to cart</span>
                </button>
              </Link>

              <button
                onClick={handleProcceedConfirmation}
                className={`${
                  updateLoading && "pointer-events-none"
                } btn py-3 px-8 border text-white bg-black hover:bg-zinc-800 w-40 flex items-center justify-center`}
              >
                {updateLoading ? (
                  <AiOutlineLoading size={25} className="animate-spin" />
                ) : (
                  <span className="md:text-base text-sm">
                    pay A${Number(cartItems?.cartTotal).toFixed(2)}
                  </span>
                )}
              </button>
            </div>
          </div>
          <div className="order-1 md:order-2">
            <CheckoutOrders cartItems={cartItems} />
          </div>
        </div>
      </div>
    </>
  );
};

export default CheckoutAddress;
