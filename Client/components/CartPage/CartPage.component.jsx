import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import dynamic from "next/dynamic";
import { useDispatch, useSelector } from "react-redux";
import Link from "next/link";
import Image from "next/image";
// REDUX
import {
  updateItem,
  removeCoupon,
  cartLocal,
  addItemTemp,
} from "../../redux/cart/cart.actions";
import { createCheckoutToken } from "../../redux/payment/payment.actions";
import * as fbq from "../../helpers/fpixel";
import { FiShoppingBag } from "react-icons/fi";

// COMPONENTS
// import "animate.css";
const Spinner = dynamic(() => import("../Layout/Spinner/Spinner"), {
  ssr: false,
});
const CheckoutProgress = dynamic(() =>
  import("../CheckoutPage/checkout-components/CheckoutProgress")
);
// const Breadcrum = dynamic(() => import("../ReusableComponents/breadcrum/Breadcrum.component"));

// Helpers
import { cartStock, stockCheck } from "../../redux/apis/apis.actions";
// import { CART_UPDATE_SUCCESS } from "../../redux/cart/cart.types";
import { environment } from "../../config/keys";
import { isEmpty } from "../../helpers/lodash";
import {
  ecSendCheckoutData,
  ecSendRemoveFromCart,
  ga4EcSendBeginCheckout,
  ga4EcSendRemoveFromCart,
} from "../../helpers/ec";

const CartPage = () => {
  const [token, settoken] = useState();
  const [coupon, setcoupon] = useState("");
  let [quantityCheck, setquantityCheck] = useState(true);
  let [customeerror, setcustomeerror] = useState(true);
  // let [lessProds, setlessProds] = useState({ items: [], deliveryTime: "2-4 days" });
  const dispatch = useDispatch();
  const router = useRouter();

  const auth = useSelector((state) => state.auth);
  const { customerInfo } = auth;

  const cartState = useSelector((state) => state.cart);
  const { cartItems, loading, updateLoading, error, cartErrors } = cartState;

  useEffect(() => {
    if (!isEmpty(customerInfo)) {
      dispatch(cartStock());
    }
  }, []);

  useEffect(() => {
    if (cartItems?.products?.length > 0 && cartItems?.cartSubTotal == 0) {
      dispatch(cartStock());
    }
  }, [customerInfo, cartItems]);

  useEffect(() => {
    if (!isEmpty(cartItems) && isEmpty(customerInfo)) {
      dispatch(addItemTemp(cartItems));
    }
  }, []);

  // method to increase quantity of the item in the cart
  const handleChangeQuantity = (cartProduct, value) => {
    let obj = {
      quantityUpdate: {
        product: {
          _id: cartProduct?.product?._id,
          quantity: Number(value),
          size: cartProduct?.size,
        },
      },
    };
    if (value == 0) {
      return handleRemoveProduct(cartProduct);
    }
    if (isEmpty(customerInfo)) {
      cartItems.products.find(
        (product) => product.sku === cartProduct.sku
      ).quantity = Number(value);
      dispatch(addItemTemp(cartItems));
    } else {
      dispatch(updateItem(obj));
    }
  };

  const handleRemoveProduct = (cartProduct) => {
    let obj = {
      removeProduct: {
        product: {
          _id: cartProduct?.product?._id,
          size: cartProduct?.size,
          sku: cartProduct?.sku,
        },
      },
    };
    ecSendRemoveFromCart(cartProduct);
    ga4EcSendRemoveFromCart(cartProduct);
    if (isEmpty(customerInfo)) {
      let removedCart = cartItems.products.filter(
        (product) => product.sku !== cartProduct.sku
      );
      cartItems.products = removedCart;
      dispatch(addItemTemp(cartItems));
    } else {
      dispatch(updateItem(obj));
    }
  };

  const couponApplyHandler = () => {
    if (!coupon || coupon.length < 3) return;
    let obj = { coupon: coupon };

    if (isEmpty(customerInfo)) {
      cartItems.coupon = coupon;
      dispatch(addItemTemp(cartItems));
    } else {
      dispatch(updateItem(obj, true));
    }
    // setcoupon("");
  };

  const couponRemoveHandler = () => {
    if (isEmpty(customerInfo)) {
      cartItems.coupon = null;
      cartItems.discounted = 0;
      dispatch(addItemTemp(cartItems));
    } else {
      dispatch(removeCoupon());
      setcoupon("");
    }
  };

  const procceedHandler = async () => {
    let toPass = Math.floor(Math.random() * 1000000000);
    settoken(toPass);
    dispatch(createCheckoutToken(toPass));
    ecSendCheckoutData(cartItems, router, toPass, false);
    ga4EcSendBeginCheckout(cartItems, router, toPass, false);
  };

  const guestCheckoutHandler = async () => {
    let toPass = Math.floor(Math.random() * 1000000000);
    settoken(toPass);
    dispatch(createCheckoutToken(toPass));
    ecSendCheckoutData(cartItems, router, toPass, true);
    ga4EcSendBeginCheckout(cartItems, router, toPass, true);
  };

  return (
    <>
      <div>
        <div className="md:mt-12 mt-24" style={{ minHeight: "50vh" }}>
          {/* <Breadcrum breadcrumObj={breadcrumObj} current="Bag" /> */}

          <CheckoutProgress title="Shopping Bag" steps={1} />

          {/* CART TABLE */}
          <div className="list-none">
            <div className="text-capitalize text-lg my-8">Shopping Bag</div>
            {/* arktastic */}
            {/* {cartItems?.products.some(
              (el) => el.merchant === "6026b181fb8ffa0ac289a7c1"
            ) && (
              <div>
                {cartItems?.products?.filter((el) => el.quantity > el.actQty)
                  .length >= 1 && (
                  <div>
                    <div className="text-sm rounded text-blue-800 bg-blue-100 px-4 py-3">
                      At least one of the item(s) in your cart will be
                      dispatched in 5 - 7 business days, which are:
                      {cartItems?.products?.map(
                        (p) =>
                          p.quantity > p.actQty && (
                            <b className="mx-1">{p.product.name},</b>
                          )
                      )}
                      All your products will be dispatched together.
                      {/* you can also order this product seperately to receive rest of your products on
                   early. */}
            {/* </div>
                    <div className="capitalize text-sm rounded text-green-900 bg-green-100 px-4 py-3 mt-2">
                      Order will be Dispatched in <b>5 - 7 business days</b>
                    </div>
                  </div>
                )}
                {cartItems?.products?.filter((el) => el.quantity > el.actQty)
                  .length == 0 && (
                  <div className="capitalize text-sm rounded text-green-900 bg-green-100 px-4 py-3 mt-2">
                    Order will be Dispatched in <b>1 - 2 business days</b>
                  </div>
                )}
              </div>
            )} */}

            {/* Arktastic inhouse */}
            {/* {cartItems?.products.some(
              (el) => el.merchant === "63918c9c744c43ba9cf2d2e7"
            ) && (
              <div>
                {cartItems?.products?.filter((el) => el.quantity > el.actQty)
                  .length >= 1 && (
                  <div>
                    <div className="text-sm rounded text-blue-800 bg-blue-100 px-4 py-3">
                      At least one of the item(s) in your cart will be
                      dispatched in 5 - 7 business days, which are:
                      {cartItems?.products?.map(
                        (p) =>
                          p.quantity > p.actQty && (
                            <b className="mx-1">{p.product.name},</b>
                          )
                      )}
                      All your products will be dispatched together.
                      {/* you can also order this product seperately to receive rest of your products on
                   early. */}
            {/* </div>
                    <div className="capitalize text-sm rounded text-green-900 bg-green-100 px-4 py-3 mt-2">
                      Order will be Dispatched in <b>5 - 7 business days</b> via{" "}
                      <b>Express Post</b> from our Melbourne Warehouse
                    </div>
                  </div>
                )}
                {cartItems?.products?.filter((el) => el.quantity > el.actQty)
                  .length == 0 && (
                  <div className="capitalize text-sm rounded text-green-900 bg-green-100 px-4 py-3 mt-2">
                    Order will be Dispatched in <b>1 - 2 business days</b> via{" "}
                    <b>Express Post</b> from our Melbourne Warehouse
                  </div>
                )}
              </div>
            // )} */}

            <div>
              {/* {cartItems && cartItems?.products.length > 0 && (
                <thead className="cart-table-head">
                  <tr>
                    <th className="cart-table-head-name">Product</th>
                    <th className="cart-table-head-price">Price</th>
                    <th className="cart-table-head-quantity">Quantity</th>
                    <th className="cart-table-head-subtotal">Subtotal</th>
                  </tr>
                </thead>
              )} */}
              <div className="grid grid-cols-1 gap-y-2">
                {cartItems &&
                  cartItems?.products.length > 0 &&
                  cartItems.products.map((cartItem, i) => (
                    <div
                      key={i}
                      className={`grid  md:grid-cols-5  border-b py-4 items-center ${
                        cartItem?.quantity == 0 && "bg-zinc-200"
                      } `}
                    >
                      <div className="col-span-2">
                        <div className="flex items-center">
                          <a href={`/details/${cartItem.product?.slug}`}>
                            <div className="mr-2 cursor-pointer">
                              <Image
                                src={
                                  cartItem.product?.images &&
                                  cartItem.product?.images[0].url
                                }
                                alt="product-img"
                                height={170}
                                width={170}
                                objectFit="contain"
                              />
                            </div>
                          </a>

                          <div className="child-mb-1">
                            <h1 className="capitalize text-base font-normal">
                              {cartItem.product?.name}
                            </h1>
                            <p
                              style={{
                                color: cartItem?.product?.productTag?.color,
                                fontSize: 10,
                                fontWeight: 600,
                              }}
                            >
                              {cartItem?.product?.productTag?.name}
                            </p>
                            <div className="text-xs text-zinc-600 capitalize">
                              Size:{" "}
                              <span className="text-zinc-800">
                                {cartItem.size ? cartItem.size : "ONE SIZE"}
                              </span>
                            </div>

                            {/* {cartItem.merchant ===
                              "6026b181fb8ffa0ac289a7c1" && (
                              <div className="text-xs text-zinc-600 capitalize">
                                *
                                {cartItem?.actQty <= 0
                                  ? "Usually dispatch in 5 - 7 days"
                                  : cartItem?.quantity > cartItem?.actQty
                                  ? "Usually dispatch in 5 - 7 days"
                                  : "Usually dispatch in 1 - 2 days"}
                              </div>
                            )} */}

                            <div
                              className={`cursor-pointer text-sm ${
                                cartItem.quantity == 0
                                  ? "text-red-600"
                                  : "text-red-500"
                              }`}
                              onClick={() => {
                                handleRemoveProduct(cartItem);
                              }}
                            >
                              Remove
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="child-mb-1 col-span-10 md:col-auto flex justify-between m-2 md:flex-col">
                        {cartItem?.product?.productTag?.tagType ===
                        "CHECKOUT" ? (
                          <div>
                            <span className="line-through text-zinc-500 md:text-sm text-xs mr-2">
                              ${cartItem.price}
                            </span>
                            <span className="text-red-600 md:text-sm text-xs">
                              $
                              {(
                                cartItem.price *
                                (1 -
                                  cartItem?.product?.productTag?.checkoutOff /
                                    100)
                              ).toFixed(2)}
                            </span>
                          </div>
                        ) : (
                          <div className="md:text-sm text-xs">
                            ${cartItem.price.toFixed(2)}
                          </div>
                        )}

                        {cartItem?.product?.productTag?.tagType ===
                          "CHECKOUT" && (
                          <div className="text-green-500">
                            {cartItem?.product?.productTag?.checkoutOff}% OFF
                            Applied
                          </div>
                        )}
                        {cartItem?.quantity == 0 && (
                          <div className="text-blue-500 my-2">
                            This product is out of stock.
                          </div>
                        )}
                      </div>
                      <div className="md:mx-6">
                        <div className="cart-quantity relative">
                          {updateLoading ? (
                            <div className="bg-zinc-100 rounded py-5">
                              <p className="text-zinc-500 mr-2 md:text-base text-sm capitalize md:absolute -top-6">
                                QTY
                              </p>

                              <Spinner absolute={true} width={20} />
                            </div>
                          ) : (
                            // TODO:custom select
                            <div className="flex flex-col justify-center">
                              <p className="text-zinc-500 mr-2 md:text-base text-sm capitalize md:absolute -top-6">
                                QTY
                              </p>
                              <select
                                name="quantity"
                                className="form-select w-40"
                                value={cartItems?.products[i]?.quantity}
                                disabled={cartItem.quantity == 0}
                                onChange={(e) =>
                                  handleChangeQuantity(
                                    cartItems?.products[i],
                                    e.target.value
                                  )
                                }
                              >
                                {cartItems?.products[i]?.product?.sizes?.find(
                                  (ss) =>
                                    ss.name === cartItems?.products[i]?.size
                                )?.quantity < 11
                                  ? [
                                      ...Array(
                                        Number(
                                          Math.max(
                                            cartItems?.products[
                                              i
                                            ]?.product?.sizes?.find(
                                              (ss) =>
                                                ss.name ===
                                                cartItems?.products[i]?.size
                                            )?.quantity,
                                            0
                                          ) + 1
                                        )
                                      ),
                                    ].map((q, i) => (
                                      <option key={i} value={i}>
                                        {i}
                                      </option>
                                    ))
                                  : [...Array(11)].map((q, i) => (
                                      <option key={i} value={i}>
                                        {i}
                                      </option>
                                    ))}
                              </select>
                            </div>
                          )}

                          <div className="absolute text-center">
                            {cartItems?.products[i]?.product?.sizes?.find(
                              (ss) => ss.name === cartItems?.products[i]?.size
                            )?.quantity == 0 ? (
                              <p className="text-red-500 md:text-sm text-xs ml-2">
                                Out of stock
                              </p>
                            ) : (
                              cartItems?.products[i]?.product?.sizes?.find(
                                (ss) => ss.name === cartItems?.products[i]?.size
                              )?.quantity < 3 && (
                                <p className="text-red-500 text-xxs">
                                  Low in Stock
                                </p>
                              )
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="text-right md:text-center">
                        {/* TODO: subtotal alignment fix */}
                        <p className="md:hidden text-zinc-500 capitalize">
                          subtotal
                        </p>
                        {cartItem?.product?.productTag?.tagType ===
                        "CHECKOUT" ? (
                          <div className="text-red-600">
                            $
                            {(
                              cartItem.price *
                              cartItem.quantity *
                              (1 -
                                cartItem?.product?.productTag?.checkoutOff /
                                  100)
                            ).toFixed(2)}
                          </div>
                        ) : (
                          <div className="md:text-base text-sm">
                            ${(cartItem.price * cartItem.quantity).toFixed(2)}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                {(cartItems?.products?.length == 0 || !cartItems) && (
                  <div className="mt-5 py-32 grid place-content-center child-mb-8 mx-2 text-center">
                    <FiShoppingBag size={50} className="mx-auto" />
                    <h2 className="font-normal text-center text-3xl">
                      BAG IS EMPTY
                    </h2>
                    <p className="capitalize text-center w-auto">
                      Your bag is empty continue shopping or click department
                      below to get started.
                    </p>
                    <div className="flex items-center justify-center mx-auto mt-3 ">
                      <Link
                        href={{
                          pathname: "/accessories",
                        }}
                      >
                        <button className=" btn--primary w-36 flex justify-center mx-8">
                          <span>Accessories</span>
                        </button>
                      </Link>
                      <Link
                        href={{
                          pathname: "/beauty",
                        }}
                      >
                        <button className=" btn--primary w-28 flex justify-center mx-8">
                          <span>Beauty</span>
                        </button>
                      </Link>
                    </div>
                  </div>
                )}
                {error === "No more product is available in inventory." && (
                  <p className="text-red-500 md:text-sm text-xs">{error}</p>
                )}
                {!quantityCheck && (
                  <p className="text-red-500 md:text-sm text-xs">
                    Remove Out of stock product to continue
                  </p>
                )}
                {customeerror && (
                  <p className="text-red-500 md:text-sm text-xs">
                    {customeerror}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {cartItems?.products.length > 0 && (
        <div className="py-9 relative ">
          {/* <div className="absolute -top-4 w-20 left-0">
            <img src="/assets/pump.png" className="-scale-x-100" alt="Happy Halloween Arktastic" />
          </div> */}
          {/* <div className="absolute -top-4 w-20 right-0">
            <img src="/assets/pump.png" alt="Happy Halloween Arktastic" />
          </div> */}
          {loading ? (
            <div className="flex relative justify-between flex-col md:h-80 h-auto md:flex-row bg-zinc-50 px-4 md:px-7 py-9">
              <Spinner absolute={true} />
            </div>
          ) : (
            <div className="flex justify-between flex-col md:flex-row bg-zinc-50 px-4 md:px-7 py-9">
              <div>
                <div>
                  <>
                    <div className="cart-coupon md:w-96">
                      {cartErrors?.length > 0 &&
                        cartErrors.map((cartError, i) => (
                          <p
                            key={i}
                            className="md:text-base text-sm text-red-600 capitalize my-3"
                          >
                            {cartError}
                          </p>
                        ))}
                      <label
                        className="form-label text-sm text-zinc-500"
                        htmlFor="coupon"
                      >
                        COUPON CODE
                      </label>
                      <input
                        value={coupon}
                        onChange={(e) => setcoupon(e.target.value)}
                        type="text"
                        id="coupon"
                        className="form-input"
                        placeholder="coupon / giftcard"
                      />
                      <button
                        onClick={couponApplyHandler}
                        className="btn btn--black my-5"
                      >
                        Apply
                      </button>
                      {cartItems?.coupon && (
                        <div className="flex items-center justify-between md:text-base text-sm mb-9">
                          <p className=" font-medium">
                            {cartItems.couponMessage}
                          </p>

                          <p className="whitespace-pre flex flex-col items-end relative">
                            {cartItems.coupon} IS APPLIED
                            <span
                              className="text-font ml-2 cursor text-red-600 absolute -bottom-5 cursor-pointer"
                              onClick={couponRemoveHandler}
                            >
                              Remove
                            </span>
                          </p>
                        </div>
                      )}
                      {error !==
                        "No more product is available in inventory." && (
                        <p className="text-red-600 capitalize">{error}</p>
                      )}{" "}
                    </div>
                    {cartItems && Number(cartItems?.discounted) > 0 && (
                      <div className="mt-3 flex justify-between items-center">
                        <h5 className="text-upper">Total Discount</h5>
                        <h5 className="mr-2 text-green-600 ">
                          {cartItems && cartItems.discounted
                            ? "- $" + Number(cartItems.discounted).toFixed(2)
                            : "$0.00"}
                        </h5>
                      </div>
                    )}
                  </>

                  {/* coupons */}

                  <div className="flex  items-start flex-col overflow-y-auto h-auto md:h-auto">
                    <div className="flex items-center border-2 md:text-base text-sm mb-3 px-2 py-3 bg-white md:w-96 w-full font-normal">
                      <img
                        src="/assets/discount1.png"
                        alt=""
                        className="h-8 mr-2 opacity-70"
                      />

                      <h4 className=" capitalize  my-auto ">
                        <div className="text-sm">
                          <span className="font-semibold uppercase">
                            5 % off
                          </span>{" "}
                          ON ORDERS ABOVE 45AUD
                          <div>
                            Use code -{" "}
                            <span className="font-semibold uppercase">
                              SUPERSAVER5
                            </span>
                          </div>
                        </div>
                      </h4>
                    </div>
                  </div>

                  <div className="flex  items-start flex-col overflow-y-auto h-auto md:h-auto">
                    <div className="flex items-center border-2 md:text-base text-sm mb-3 px-2 py-3 bg-white md:w-96 w-full font-normal">
                      <img
                        src="/assets/discount1.png"
                        alt=""
                        className="h-8 mr-2 opacity-70"
                      />

                      <h4 className=" capitalize  my-auto ">
                        <div className="text-sm">
                          <span className="font-semibold uppercase">
                            10% OFF
                          </span>{" "}
                          ON ORDERS ABOVE 80AUD.
                          <div>
                            Use code -{" "}
                            <span className="font-semibold uppercase">
                              SUPERSAVER10
                            </span>
                          </div>
                        </div>
                      </h4>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex  flex-col child-mb-2 capitalize mt-4 md:mt-0 md:w-96">
                {/* {!isEmpty(customerInfo) && ( */}
                <>
                  {cartItems?.deliveryCharges === 0 && (
                    <div className="uppercase text-sm tracking-wide font-serif font-bold text-teal-500">
                      Hurray! Free Delivery
                    </div>
                  )}
                  <div className="flex justify-between items-center">
                    <h5 className="text-upper">subtotal</h5>
                    <h3>${Number(cartItems?.cartSubTotal).toFixed(2)}</h3>
                  </div>
                  <div className="flex justify-between items-center">
                    <h5 className="text-upper">Delivery charges</h5>
                    <h3>
                      {cartItems?.deliveryCharges === 0
                        ? "$0.00"
                        : "$" + cartItems?.deliveryCharges}
                    </h3>
                  </div>
                  <div className="flex justify-between items-center">
                    <h5
                      className={`text-upper ${
                        cartItems?.discounted && "text-green-500"
                      }`}
                    >
                      Discount Applied
                    </h5>
                    <h3
                      className={`${cartItems?.discounted && "text-green-500"}`}
                    >
                      {cartItems && cartItems.discounted
                        ? "- $" + Number(cartItems.discounted).toFixed(2)
                        : "$0.00"}
                    </h3>
                  </div>
                  <div className="mt-3 flex justify-between items-center font-medium">
                    <h5 className="text-upper">total</h5>
                    <h3>A${Number(cartItems.cartTotal)?.toFixed(2)}</h3>
                  </div>
                </>
                {/* )} */}
                <div className="mt-2 w-auto">
                  {cartItems?.cartSubTotal <= 110 && (
                    <p className=" text-zinc-700 mb-4">
                      {cartItems.cartSubTotal <= 45 ? (
                        <>
                          <span className="font-semibold">
                            Add Another A$
                            {(45 - cartItems?.cartSubTotal).toFixed(2)}
                          </span>{" "}
                          for free delivery
                        </>
                      ) : (
                        <>
                          <span className="font-semibold">
                            {" "}
                            Add A${(110 - cartItems?.cartSubTotal).toFixed(2)}
                          </span>{" "}
                          for free Express delivery
                        </>
                      )}
                    </p>
                  )}
                  <section className="w-full">
                    {isEmpty(customerInfo) ? (
                      <section className="mx-auto">
                        <button
                          // disabled={
                          //   (cartErrors?.length > 0 && !cartErrors[0].includes("coupon")) ||
                          //   cartItems.cartSubTotal == 0
                          // }
                          disabled={cartErrors?.length <= 0}
                          onClick={guestCheckoutHandler}
                          className="btn--outline w-9/12 flex items-center justify-center w-full"
                        >
                          Express checkout
                        </button>
                        <p className="text-center text-zinc-400 my-3">OR</p>
                        <Link
                          href={{
                            pathname: "/login",
                            query: {
                              redirecturl: "/cart",
                            },
                          }}
                        >
                          <button className="btn btn--black my-auto mt-2 flex items-center justify-center w-full">
                            Login to checkout
                          </button>
                        </Link>
                      </section>
                    ) : (
                      <button
                        disabled={
                          (cartErrors?.length > 0 &&
                            !cartErrors[0].includes("coupon")) ||
                          cartItems.cartSubTotal == 0
                        }
                        onClick={procceedHandler}
                        className="btn--black mt-8 w-full flex items-center justify-center"
                      >
                        proceed to checkout
                      </button>
                    )}
                  </section>
                </div>

                {/* trust pilot */}

                <div className="flex items-center justify-between mt-4 bg-green-100 rounded-md px-2 py-2">
                  <p className="text-zinc-500 font-medium">
                    TrustScore{" "}
                    <span className="text-zinc-700 ">4.8 | 300+ reviews</span>
                  </p>
                  <a
                    target="_blank"
                    rel="noreferrer"
                    href="https://www.trustpilot.com/review/arktastic.com"
                    className="text-sm px-3 py-1 bg-green-300 hover:bg-green-200 text-geen-600  rounded-md"
                  >
                    see all reviews
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </>
  );
};

export default CartPage;
