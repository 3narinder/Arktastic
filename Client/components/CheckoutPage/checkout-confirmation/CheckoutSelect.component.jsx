import { useState, useEffect, useRef } from "react";
import axios from "axios";
import dynamic from "next/dynamic";
import Link from "next/link";
import Image from "next/image";
import { useSelector } from "react-redux";
import Router from "next/router";
import { useRouter } from "next/router";
import { AiOutlineCheck, AiOutlineLoading } from "react-icons/ai";

import { BACK_URI, HUMM_URL, publishKey } from "../../../config/keys";
import { loadStripe } from "@stripe/stripe-js";
import CheckoutProgress from "../checkout-components/CheckoutProgress";
import { isEmpty } from "../../../helpers/lodash";
import { ecSendCheckoutPaymentOptions } from "../../../helpers/ec";
// import Breadcrum from "../../ReusableComponents/breadcrum/Breadcrum.component";

const CheckoutOrders = dynamic(
  () => import("../../CheckoutPage/checkout-components/CheckoutOrders"),
  {
    ssr: false,
  }
);
const stripePromise = loadStripe(publishKey);

const CheckoutSelect = () => {
  const [Payee, setPayee] = useState(null);
  const [hummForm, sethummForm] = useState(null);
  const [country, setcountry] = useState(null);

  const formRef = useRef(null);
  const router = useRouter();
  const [showloading, setshowloading] = useState(false);
  const { cartsuccess } = router.query;

  const paymentState = useSelector((state) => state.paymentState);
  const { token } = paymentState;

  const cartState = useSelector((state) => state.cart);
  const { cartItems } = cartState;

  const profileState = useSelector((state) => state.profileState);
  const { profile } = profileState;

  const auth = useSelector((state) => state.auth);
  const { customerInfo, guestInfo } = auth;

  const getUserToken = () => {
    if (isEmpty(customerInfo)) {
      return {
        headers: {
          Authorization: guestInfo.token,
        },
      };
    } else {
      return {
        headers: {
          Authorization: customerInfo.token,
        },
      };
    }
  };

  const handleClickStripe = async (val) => {
    // Get Stripe.js instance

    const stripe = await stripePromise;
    setshowloading(true);

    const config = getUserToken();
    const { data } = await axios.post(
      `${BACK_URI}/api/payment/stripe/create-checkout-session/${val}`,
      {},
      config
    );

    // When the customer clicks on the button, redirect them to Checkout.
    const result = await stripe.redirectToCheckout({
      sessionId: data.id,
    });

    if (result.error) {
      // If `redirectToCheckout` fails due to a browser or network
      // error, display the localized error message to your customer
      // using `result.error.message`.
    }
  };

  const handleClickZip = async (event) => {
    setshowloading(true);

    const config = getUserToken();
    const { data } = await axios.post(
      `${BACK_URI}/api/payment/zip/create-checkout-session`,
      {},
      config
    );
    window.open(data, "_self");
  };

  const handleClickHumm = async (event) => {
    setshowloading(true);

    const config = getUserToken();
    const { data } = await axios.post(
      `${BACK_URI}/api/payment/humm/create-checkout-session`,
      {},
      config
    );
    sethummForm(data);
    setTimeout(() => {
      formRef.current.submit();
    }, 500);
  };

  const payItHandler = () => {
    localStorage.setItem("finalCart", JSON.stringify(cartItems));
    if (Payee === "stripe") {
      handleClickStripe("card");
    }
    if (Payee === "afterpay") {
      handleClickStripe("afterpay_clearpay");
    }
    if (Payee === "wechat") {
      handleClickStripe("wechat_pay");
    }
    if (Payee === "alipay") {
      handleClickStripe("alipay");
    }
    if (Payee === "zippay") {
      handleClickZip();
    }
    if (Payee === "humm") {
      handleClickHumm();
    }
  };

  const setPayeeHandler = (e) => {
    ecSendCheckoutPaymentOptions(3, e);
    setPayee(e);
  };

  // states
  useEffect(() => {
    if (sessionStorage.getItem("localization")) {
      setcountry(sessionStorage.getItem("localization"));
    }
    if (isEmpty(customerInfo)) {
      if (isEmpty(guestInfo)) {
        Router.push("/cart");
      }
      if (isEmpty(profile)) {
        Router.push("/cart");
      }
    }
    if (Number(token) !== Number(cartsuccess)) {
      Router.push("/cart");
    }
  }, []);

  return (
    <>
      <div className="container mb-9">
        <div className="checkout">
          <CheckoutProgress title="Payment & Confirmation" steps={3} />
          <div className=" mt-4">
            <form
              ref={formRef}
              encType="application/x-www-form-urlencoded"
              action={HUMM_URL}
              method="POST"
            >
              <input type="hidden" name="x_account_id" value={hummForm?.x_account_id} />
              <input type="hidden" name="x_amount" value={hummForm?.x_amount} />
              <input type="hidden" name="x_currency" value={hummForm?.x_currency} />
              <input
                type="hidden"
                name="x_customer_billing_address1"
                value={hummForm?.x_customer_billing_address1}
              />
              <input
                type="hidden"
                name="x_customer_billing_address2"
                value={hummForm?.x_customer_billing_address2}
              />
              <input
                type="hidden"
                name="x_customer_billing_city"
                value={hummForm?.x_customer_billing_city}
              />
              <input
                type="hidden"
                name="x_customer_billing_country"
                value={hummForm?.x_customer_billing_country}
              />
              <input
                type="hidden"
                name="x_customer_billing_state"
                value={hummForm?.x_customer_billing_state}
              />
              <input
                type="hidden"
                name="x_customer_billing_zip"
                value={hummForm?.x_customer_billing_zip}
              />
              <input type="hidden" name="x_customer_email" value={hummForm?.x_customer_email} />
              <input
                type="hidden"
                name="x_customer_first_name"
                value={hummForm?.x_customer_first_name}
              />
              <input
                type="hidden"
                name="x_customer_last_name"
                value={hummForm?.x_customer_last_name}
              />
              <input type="hidden" name="x_description" value={hummForm?.x_description} />
              <input type="hidden" name="x_reference" value={hummForm?.x_reference} />
              <input type="hidden" name="x_shop_country" value={hummForm?.x_shop_country} />
              <input type="hidden" name="x_shop_name" value={hummForm?.x_shop_name} />
              <input type="hidden" name="x_test" value={hummForm?.x_test} />
              <input type="hidden" name="x_url_callback" value={hummForm?.x_url_callback} />
              <input type="hidden" name="x_url_cancel" value={hummForm?.x_url_cancel} />
              <input type="hidden" name="x_url_complete" value={hummForm?.x_url_complete} />
              <input type="hidden" name="x_signature" value={hummForm?.x_signature} />
            </form>
            <div className="grid md:grid-cols-2 gap-24">
              <div>
                <div className="text-capitalize text-lg mb-8 ">Delivery Address</div>
                <div className="checkout-payee-box mt-5 child-mb-4">
                  <div
                    className={`h-16 flex items-center py-2 px-3 border rounded ${
                      Payee == "stripe" ? "bg-green-50 border-green-500" : "border-gray-300"
                    } bg-opacity-70 border-opacity-50`}
                  >
                    <div className="relative  w-5 h-5">
                      <input
                        type="radio"
                        onChange={() => setPayeeHandler("stripe")}
                        checked={Payee == "stripe" && true}
                        className={`outline-none  appearance-none rounded  w-5 h-5 ${
                          Payee == "stripe" ? "bg-green-200" : "bg-zinc-200"
                        }`}
                        id="stripe"
                        name="payment"
                      />
                      {Payee == "stripe" && (
                        <AiOutlineCheck className=" absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
                      )}
                    </div>
                    <label htmlFor="stripe" className="ml-4 md:ml-8 w-full">
                      <h4 className="text-upper text-base letter-spacing-1">Debit / Credit card</h4>
                      <h5 className="text-zinc-500  md:text-sm text-xs">
                        Pay using Debit or Credit card.
                      </h5>
                    </label>
                  </div>
                  <div
                    className={`h-16 flex items-center py-2 px-3 border rounded ${
                      Payee == "wechat" ? "bg-green-50 border-green-500" : "border-gray-300"
                    } bg-opacity-70 border-opacity-50`}
                  >
                    <div className="flex items-center flex-1">
                      <div className="relative w-5 h-5">
                        <input
                          type="radio"
                          onChange={() => setPayeeHandler("wechat")}
                          checked={Payee == "wechat" && true}
                          className={`outline-none  appearance-none rounded  w-5 h-5 ${
                            Payee == "wechat" ? "bg-green-200" : "bg-zinc-200"
                          }`}
                          id="wechat"
                          name="payment"
                        />
                        {Payee == "wechat" && (
                          <AiOutlineCheck className=" absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
                        )}
                      </div>
                      <label htmlFor="wechat" className="ml-4 md:ml-8 w-full">
                        <h4 className="text-upper text-base letter-spacing-1">WeChat Pay</h4>
                        <h5 className="text-zinc-500  md:text-sm text-xs ">
                          Pay using WeChat Pay app
                        </h5>
                      </label>
                    </div>
                    <Image
                      height={50}
                      width={70}
                      objectFit="contain"
                      className="h-8"
                      src="/assets/payees/wechat.png"
                      alt="wechatpay"
                    />
                  </div>
                  <div
                    className={`h-16 flex items-center py-2 px-3 border rounded ${
                      Payee == "alipay" ? "bg-green-50 border-green-500" : "border-gray-300"
                    } bg-opacity-70 border-opacity-50`}
                  >
                    <div className="flex items-center flex-1">
                      <div className="relative h-5 w-5">
                        <input
                          type="radio"
                          onChange={() => setPayeeHandler("alipay")}
                          checked={Payee == "alipay" && true}
                          className={`outline-none  appearance-none rounded  w-5 h-5 ${
                            Payee == "alipay" ? "bg-green-200" : "bg-zinc-200"
                          }`}
                          id="alipay"
                          name="payment"
                        />
                        {Payee == "alipay" && (
                          <AiOutlineCheck className=" absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
                        )}
                      </div>
                      <label htmlFor="alipay" className="ml-4 md:ml-8 w-full">
                        <h4 className="text-upper text-base letter-spacing-1 ">alipay</h4>
                        <h5 className="text-zinc-500  md:text-sm text-xs">
                          Pay using alipay with direct transfer
                        </h5>
                      </label>
                    </div>
                    <img
                      height={30}
                      width={60}
                      objectFit="contain"
                      src="/assets/payees/alipay.svg"
                      alt="alipay"
                    />
                  </div>

                  <div
                    className={`h-16 flex items-center py-2 px-3 border rounded ${
                      Payee == "afterpay" ? "bg-green-50 border-green-500" : "border-gray-300"
                    } bg-opacity-70 border-opacity-50`}
                  >
                    <div className="flex items-center flex-1">
                      <div className="relative w-5 h-5">
                        <input
                          type="radio"
                          onChange={() => setPayeeHandler("afterpay")}
                          checked={Payee == "afterpay" && true}
                          className={`outline-none  appearance-none rounded  w-5 h-5 ${
                            Payee == "afterpay" ? "bg-green-200" : "bg-zinc-200"
                          }`}
                          id="afterpay"
                          name="payment"
                        />
                        {Payee == "afterpay" && (
                          <AiOutlineCheck className=" absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
                        )}
                      </div>
                      <label htmlFor="afterpay" className="ml-4 md:ml-8 w-full">
                        <h4 className="text-upper text-base  letter-spacing-1">
                          Pay using Afterpay
                        </h4>
                        <h5 className="text-zinc-500 md:text-sm text-xs ">
                          Shop & pay later with 4 payments <br /> of{" "}
                          <span className="__600" style={{ color: "#000" }}>
                            ${(Number(cartItems?.cartTotal) / 4).toFixed(2)}
                          </span>{" "}
                          with Afterpay.
                        </h5>
                      </label>
                    </div>
                    <img
                      height={80}
                      width={80}
                      objectFit="contain"
                      src="/assets/payees/afterpay.svg"
                      alt="afterpay-stripe"
                    />
                  </div>

                  {country != "New Zealand" && (
                    <>
                      <div
                        className={`h-16 flex items-center py-2 px-3 border rounded ${
                          Payee == "zippay" ? "bg-green-50 border-green-500" : "border-gray-300"
                        } bg-opacity-70 border-opacity-50`}
                      >
                        <div className="flex items-center flex-1">
                          <div className="relative w-5 h-5">
                            <input
                              type="radio"
                              onChange={() => setPayeeHandler("zippay")}
                              checked={Payee == "zippay" && true}
                              className={`outline-none  appearance-none rounded  w-5 h-5 ${
                                Payee == "zippay" ? "bg-green-200" : "bg-zinc-200"
                              }`}
                              id="zippay"
                              name="payement"
                            />
                            {Payee == "zippay" && (
                              <AiOutlineCheck className=" absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
                            )}
                          </div>
                          <label htmlFor="zippay" className="ml-4 md:ml-8 w-full">
                            <h4 className="text-upper text-base letter-spacing-1">Pay using Zip</h4>
                            <h5 className="text-zinc-500  md:text-sm text-xs">
                              Own it from{" "}
                              <span style={{ color: "#000" }} className="__600">
                                $10/wk*
                              </span>{" "}
                              <a
                                style={{
                                  fontSize: "9px",
                                  textDecoration: "underline",
                                }}
                                className="__300"
                                href="https://zip.co/how-zip-works"
                                target="_blank"
                              >
                                Read more
                              </a>
                            </h5>
                          </label>
                        </div>

                        <img
                          height={20}
                          width={55}
                          objectFit="contain"
                          src="/assets/payees/Zip.svg"
                          alt="zippay"
                        />
                      </div>

                      <div
                        className={`h-16 flex items-center py-2 px-3 border rounded ${
                          Payee == "humm" ? "bg-green-50 border-green-500" : "border-gray-300"
                        } bg-opacity-70 border-opacity-50`}
                      >
                        <div className="flex items-center flex-1">
                          <div className="relative w-5 h-5">
                            <input
                              type="radio"
                              onChange={() => setPayeeHandler("humm")}
                              checked={Payee == "humm" && true}
                              className={`outline-none  appearance-none rounded  w-5 h-5 ${
                                Payee == "humm" ? "bg-green-200" : "bg-zinc-200"
                              }`}
                              id="humm"
                              name="payement"
                            />
                            {Payee == "humm" && (
                              <AiOutlineCheck className=" absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
                            )}
                          </div>
                          <label htmlFor="humm" className="ml-4 md:ml-8 w-full">
                            <h4 className="text-upper text-base letter-spacing-1">
                              Pay using Humm
                            </h4>
                            <h5 className="text-zinc-500  md:text-sm text-xs">
                              Pay in slices. No interest ever, with humm
                            </h5>
                          </label>
                        </div>

                        <Image
                          height={50}
                          width={70}
                          objectFit="contain"
                          src="/assets/payees/humm-2.png"
                          alt="humm"
                        />
                      </div>
                    </>
                  )}
                </div>
                <div className="my-8 flex justify-between items-center">
                  <Link href="/cart">
                    <button className="btn--outline whitespace-nowrap">Back to cart</button>
                  </Link>
                  <button
                    disabled={!Payee}
                    onClick={payItHandler}
                    className={`${
                      showloading && "pointer-events-none"
                    } btn--black h-11 w-52 flex items-center justify-center`}
                  >
                    {showloading ? (
                      <AiOutlineLoading className="animate-spin" size={25} />
                    ) : (
                      "Complete your order"
                    )}
                  </button>
                </div>
              </div>
              <CheckoutOrders cartItems={cartItems} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CheckoutSelect;
