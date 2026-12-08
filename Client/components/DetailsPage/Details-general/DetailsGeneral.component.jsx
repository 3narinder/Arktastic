import dynamic from "next/dynamic";
import {
  AiOutlineStar,
  AiOutlineCheck,
  AiTwotoneCheckCircle,
  AiOutlineLoading,
} from "react-icons/ai";
import { MdVerifiedUser } from "react-icons/md";
import { BsBox } from "react-icons/bs";
import {
  RiMastercardFill,
  RiCloseLine,
  RiVisaLine,
  RiAlipayFill,
  RiWechatPayFill,
} from "react-icons/ri";
import { isEmpty } from "../../../helpers/lodash";
import { TiTick } from "react-icons/ti";
import { useState, useEffect } from "react";
import Image from "next/image";
// import dayjs from "dayjs";

const UserRating = dynamic(() =>
  import("../Details-rating/UserRating.component")
);

const DetailsGeneral = ({
  singleProduct,
  singleBrand,
  error,
  sizeSelected,
  openChart,
  closeChart,
  selectSizeHandler,
  openSizeChart,
  addSizeHandler,
  totalQuantity,
  stocks,
  handleAddToCart,
  getQuantityInCart,
  customerInfo,
  handleWishlist,
  stocksLoading,
}) => {
  const [showCoupons, setshowCoupons] = useState(false);
  const [isLoggedIn, setisLoggedIn] = useState(false);

  useEffect(() => {
    if (!isEmpty(customerInfo)) {
      setisLoggedIn(true);
    }
  }, []);

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <a
            href={`/${singleProduct?.brandSlug}`}
            className="uppercase font-serif text-zinc-600 hover:text-blue-600 transition-all text-sm font-semibold tracking-wider "
          >
            {singleProduct?.brand}
          </a>

          <div className="uppercase leading-10 text-zinc-700 font-light md:text-2xl text-xl tracking-wider mt-1">
            {singleProduct?.name}
          </div>
        </div>
        <div>
          <div
            onClick={() => handleWishlist(singleProduct._id)}
            className="p-3 tooltip-wishlist border border-solid border-slate-200 rounded-full cursor-pointer hover:bg-zinc-800 hover:text-white"
          >
            {isLoggedIn ? (
              <span>Add to Wishlist</span>
            ) : (
              <span>Login to Wishlist</span>
            )}
            <AiOutlineStar size={22} />
          </div>
        </div>
      </div>
      {singleProduct.rating > 0 && (
        <div className="my-4 flex items-center">
          <span>
            <UserRating
              size={18}
              colorClass={"text-yellow-500"}
              value={singleProduct.rating}
            />
          </span>
          <span className="text-sm ml-2 font-semibold text-zinc-600">
            ({singleProduct?.numReviews} reviews)
          </span>
        </div>
      )}

      {/* ------ PRICING ------ */}
      <div className="text-lg text-zinc-600 font-light tracking-wide flex items-center my-1">
        {singleProduct?.mrp != singleProduct?.price ? (
          <>
            <div>{singleProduct.price.toFixed(2)} AUD</div>

            <div className="line-through text-zinc-400 text-xl ml-4">
              {singleProduct.mrp.toFixed(2)}
              AUD
            </div>
          </>
        ) : (
          <div className="text-zinc-900 font-semibold">
            {singleProduct.price.toFixed(2)} AUD
          </div>
        )}
      </div>
      {singleProduct?.productTag?.tagType === "CHECKOUT" ? (
        <h3 className="text-rose-200 md:text-base text-sm uppercase font-bold mt-4 mb-3">
          Get Extra {singleProduct?.productTag?.checkoutOff}% OFF At Checkout
        </h3>
      ) : (
        (1 - singleProduct?.price / singleProduct?.mrp) * 100 > 4 && (
          <h3 className="text-primary md:text-base text-sm tracking-wider uppercase mt-4 mb-3">
            You are Saving{" "}
            <span className="font-bold">
              {" "}
              {((1 - singleProduct?.price / singleProduct?.mrp) * 100).toFixed(
                0
              )}
              % OFF{" "}
            </span>
            on this product
          </h3>
        )
      )}

      {/* Stock Left Bar */}
      {sizeSelected?.sizeTotalQuantity < 3 && (
        <div className="pb-5 pt-4">
          <div className="text-zinc-700 mb-5">
            Only{" "}
            <strong>{sizeSelected?.sizeTotalQuantity === 2 ? 2 : 1}</strong>{" "}
            item(s) left in stock!
          </div>
          <div className="bg-zinc-200 rounded h-1.5 w-full relative">
            <div
              className={`absolute rounded h-full bg-red-500 ${
                sizeSelected?.sizeTotalQuantity === 2 ? "w-20" : "w-12"
              } top-0 left-0`}
            ></div>
          </div>
        </div>
      )}

      {/* Arktastic  */}
      {/* {singleProduct.merchant?._id === "6026b181fb8ffa0ac289a7c1" ? (
        singleProduct.actQty <= 0 ? (
          <div className="font-normal flex items-center md:text-base text-sm mb-2 capitalize text-red-500">
            Usually Dispatch in
            <span className="block md:inline font-semibold ml-1">
              5-7 business days. *
            </span>
          </div>
        ) : singleProduct.actQty < sizeSelected.quantity ? (
          <div className="font-normal flex items-center md:text-base text-sm mb-2 capitalize text-red-500">
            Usually Dispatch in
            <span className="block md:inline font-semibold ml-1">
              5-7 business days. *
            </span>
          </div>
        ) : (
          <div className="font-normal flex items-center md:text-base text-sm mb-2 capitalize text-red-500">
            Usually Dispatch in
            <span className="block md:inline font-semibold ml-1">
              1-2 business days. *
            </span>
          </div>
        )
      ) : (
        singleProduct?.expectedDelivery && (
          <div className="font-normal font-serif md:text-base text-sm mb-2 capitalize text-red-600">
            <span className="block md:inline font-semibold">
              Usually Dispatch in {singleProduct?.expectedDelivery} business
              days. *
            </span>
          </div>
        )
      )} */}

      {/* Inhouse */}
      {/* {singleProduct.merchant?._id === "63918c9c744c43ba9cf2d2e7" ? (
        singleProduct.actQty <= 0 ? (
          <div className="font-normal flex items-center md:text-base text-sm mb-2 capitalize text-red-500">
            Usually Dispatch in
            <span className="block md:inline font-semibold ml-1">
              5-7 business days. *
            </span>
          </div>
        ) : singleProduct.actQty < sizeSelected.quantity ? (
          <div className="font-normal flex items-center md:text-base text-sm mb-2 capitalize text-red-500">
            Usually Dispatch in
            <span className="block md:inline font-semibold ml-1">
              5-7 business days. *
            </span>
          </div>
        ) : (
          <div className="font-normal flex items-center md:text-base text-sm mb-2 capitalize text-red-500">
            Usually Dispatch in
            <span className="block md:inline font-semibold ml-1">
              1-2 business days. *
            </span>
          </div>
        )
      ) : (
        singleProduct?.expectedDelivery && (
          <div className="font-normal font-serif md:text-base text-sm mb-2 capitalize text-red-600">
            <span className="block md:inline font-semibold">
              Usually Dispatch in {singleProduct?.expectedDelivery} business
              days. *
            </span>
          </div>
        )
      )} */}

      {/* <div className="font-normal font-serif md:text-base text-sm mb-2 capitalize text-red-600">
        Due to covid restrictions deliveries might take &nbsp;
        <span className="block md:inline font-semibold">
          {singleProduct?.expectedDelivery ? singleProduct?.expectedDelivery + " " : "3-5 "}
          business days. *
        </span>
      </div> */}

      <div className="font-normal font-serif md:text-base text-sm mb-2 text-zinc-600">
        Due to the Sales period, your order(s) might take a bit longer to
        arrive. Please get in touch with our Arktastic Helpdesk Team for
        assistance if needed.
      </div>

      <div className="py-2 my-2">
        {/* {stocks && stocks[singleProduct._id]?.length > 1 && ( */}

        {!stocksLoading && (
          <div className="md:text-base text-sm">
            <span className="text-zinc-600">Size: </span>
            {!sizeSelected?.size ? (
              <span className="text-zinc-400">Select Size</span>
            ) : (
              sizeSelected.size
            )}
          </div>
        )}

        {/* size */}
        <div className="flex items-center my-2">
          {/* <div className="mr-2 py-1.5 px-7 border border-solid border-gray-400 rounded">XS</div> */}
          {stocksLoading ? (
            <div className="loading py-2 font-bold">
              <AiOutlineLoading className="animate-spin text-primary" />
            </div>
          ) : (
            <div className="flex-wrap gap-y-2 max-w-md flex items-center">
              {stocks &&
                stocks[singleProduct._id]?.length > 1 &&
                stocks[singleProduct._id]?.map((size) => (
                  <div
                    onClick={() =>
                      addSizeHandler(size.name, size.sku, size.quantity)
                    }
                    key={size.sku}
                    className={`cursor-pointer mr-2 py-1.5 px-7 border border-solid rounded ${
                      sizeSelected?.size === size.name
                        ? "bg-zinc-800 text-white border-white"
                        : "bg-transparent border-slate-400"
                    } ${
                      size.quantity == 0
                        ? "bg-zinc-400 pointer-events-none border-slate-400"
                        : "cursor-pointer"
                    } `}
                  >
                    {size.name}
                  </div>
                ))}
            </div>
          )}
        </div>
      </div>

      {/* product dispatch in days */}
      {/* {singleProduct.actQty <= 0 ? (
        <div className="bg-teal-50 capitalize p-3 text-sm leading-5 text-teal-900 mb-3 rounded">
          This Product will dispatch in
          <b> 5-7 business days.</b>
        </div>
      ) : (
        singleProduct.actQty < sizeSelected.quantity && (
          <div className="bg-teal-50 capitalize p-3 text-sm leading-5 text-teal-900 mb-3 rounded">
            Our Melbourne Warehouse Has only <b>{singleProduct.actQty} Units</b> In-Stock, adding
            more will delay your order dispatch time by <b> 5-7 business days.</b>
          </div>
        )
      )} */}

      <div>
        {/* Size Chart */}
        <div className="flex justify-between items-center">
          {singleBrand?.sizeChart && (
            <>
              <div
                onClick={openChart}
                className="cursor-pointer flex items-end border border-black mb-4 p-1.5"
              >
                <img
                  src="/assets/sizeTape.svg"
                  height="25"
                  width="25"
                  style={{ transform: "rotateY(180deg)" }}
                />
                <h4 className="ml-2 capitalize cursor-pointer">Size guide</h4>
              </div>
              {openSizeChart && (
                <div className="fixed top-0 left-0 z-50 h-screen w-screen ">
                  <div
                    className="fixed top-0 left-0  h-screen w-screen bg-black bg-opacity-25 -z-1"
                    onClick={closeChart}
                  ></div>
                  <div className="w-auto absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <div
                      style={{ maxHeight: "70vh" }}
                      className="w-screen md:w-auto overflow-y-scroll"
                    >
                      <div className="">
                        <img src={singleBrand?.sizeChart} />
                        <RiCloseLine
                          className="absolute -top-9 right-0"
                          onClick={closeChart}
                          size={35}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* ----- verified ----- */}
      <div className=" flex items-center flex-wrap md:text-sm text-xs mb-4 gap-y-2 w-full">
        <div className="flex items-center mr-3">
          <MdVerifiedUser color="#008E89" />
          <span className="ml-1 whitespace-nowrap text-zinc-600">
            Verified Seller from{" "}
            {singleProduct.merchant?.registeredOfficeAddress?.country}
          </span>
        </div>

        <div className="flex items-center mr-3">
          <AiOutlineCheck color="#008E89" />
          <span className="ml-1 whitespace-nowrap text-zinc-600">
            Brand New Product
          </span>
        </div>
        {singleProduct?.price > 45 && (
          <div className="flex items-center mr-3">
            <AiTwotoneCheckCircle color="#008E89" />
            <span className="ml-1 whitespace-nowrap text-zinc-600">
              Free Delivery
            </span>
          </div>
        )}

        {(singleProduct?.brand === "REFLEX ACTIVE" ||
          singleProduct?.brand === "CLUSE" ||
          singleProduct?.brand === "HARRY LIME") && (
          <div className="flex items-center">
            <TiTick color="#008E89" />
            <span className="ml-1 whitespace-nowrap text-zinc-600">
              Official Stockist
            </span>
          </div>
        )}
      </div>
      {/* <div className="flex items-center md:text-base text-sm mb-3 px-2 py-3 bg-zinc-100 text-zinc-600 w-80 font-normal">
        <img src="/assets/discount1.png" alt="" className="h-8 mr-2 opacity-70" />
        <h4 className=" capitalize  my-auto ">
          <span className="font-semibold"> GET 5% OFF </span> on min cart value of 45AUD <br /> Use
          code |<span className="font-semibold"> WEEKEND5 </span>
        </h4>
      </div> */}

      {/* ----- Quantity ----- */}
      {/* {totalQuantity > 0 && <h5 className="text-sm mt-6 mb-1">Quantity</h5>} */}

      {!singleProduct?.isDraft ? (
        <div className="flex items-center">
          {stocks && totalQuantity === 0 && !singleProduct?.isDraft ? (
            <p className="btn pointer-events-none mr-10 bg-zinc-100 text-zinc-500 hover:cursor-not-allowed px-14 py-3">
              Product is Out of Stock
            </p>
          ) : (
            <select
              name="quantity"
              className="appearance-none pl-6 focus:outline-none py-2.5 w-20 border border-solid border-gray-200 rounded mr-2"
              onChange={(e) => selectSizeHandler(e)}
            >
              {stocks &&
                Array.from(
                  {
                    length:
                      stocks[singleProduct._id].find(
                        (aa) => aa.name == sizeSelected.size
                      )?.quantity > 10
                        ? 10 - getQuantityInCart() < 1
                          ? 1
                          : getQuantityInCart()
                          ? 10 - getQuantityInCart()
                          : 10
                        : getQuantityInCart()
                        ? stocks[singleProduct._id].find(
                            (aa) => aa.name == sizeSelected.size
                          )?.quantity -
                            getQuantityInCart() <
                          1
                          ? 1
                          : stocks[singleProduct._id].find(
                              (aa) => aa.name == sizeSelected.size
                            )?.quantity - getQuantityInCart()
                        : stocks[singleProduct._id].find(
                            (aa) => aa.name == sizeSelected.size
                          )?.quantity,
                  },
                  (_, i) => i + 1
                ).map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
            </select>
          )}

          {totalQuantity > 0 && (
            <div className="relative w-full">
              {/* <div className="ml-20 w-full h-auto">
                <img
                  src="/assets/easter.png"
                  className="h-auto w-full"
                  alt="Happy Halloween Arktastic"
                />
              </div>{" "} */}

              <div className="absolute bottom-10 -right-0  w-auto">
                <Image src="/assets/easter2024.png" width={200} height={80} />
              </div>
              <button
                data-text="Add to Cart"
                disabled={error?.length > 0 || stocksLoading}
                className="w-full block border border-solid border-black bg-black text-white py-2.5 rounded font-medium"
                onClick={handleAddToCart}
              >
                Add to Cart
              </button>
            </div>
          )}
        </div>
      ) : (
        <p className="flex justify-center btn pointer-events-none mr-10 bg-zinc-100 text-zinc-500 hover:cursor-not-allowed px-14 py-3">
          Product is Out of Stock
        </p>
      )}

      {error && (
        <p className="text-red-400 md:text-sm text-xs font-semibold text-right">
          {error}
        </p>
      )}

      {/* <button className="w-full mt-4 border border-solid border-gray-800 bg-gray-800 text-white py-2 rounded font-medium">
        Visit Cart
      </button> */}

      {/* <div className="py-5 border-b border-solid border-gray-200 flex items-center">
        <div
          onClick={() => setcustomerSupport("chat")}
          className="flex items-center cursor-pointer mr-6"
        >
          <AiOutlineMessage size={18} className="text-gray-700" />
          <span className="ml-1 font-bold text-green-600">Live Chat with us</span>
        </div>
        <div
          onClick={() => setcustomerSupport("call")}
          className="flex items-center cursor-pointer mr-6"
        >
          <AiOutlineCustomerService size={18} className="text-gray-700" />
          <span className="ml-1 text-green-600 font-bold">Contact us</span>
        </div>
     
      </div> */}

      {/* <div className={`relative bg-white ${showCoupons ? "h-full" : "h-24"} overflow-hidden`}> */}
      <div className={`relative bg-white  overflow-hidden`}>
        {/* <div
          className="coupons-btn text-sm uppercase cursor-pointer"
          onClick={() => setshowCoupons(true)}
        >
          {showCoupons ? "" : "Show more"}
        </div> */}{" "}
        {/* COUPONS */}
        <div className="pt-3 tracking-wider pb-2 uppercase text-sm">
          use coupon{" "}
          <span className="font-medium mx-0.5 text-teal-600 border border-dashed border-gray-300 bg-white py-1 px-2">
            SUPERSAVER5
          </span>{" "}
          5 % off on orders above 45AUD
        </div>
        <div className="pt-3 tracking-wider pb-2 uppercase text-sm">
          use coupon{" "}
          <span className="font-medium mx-0.5 text-teal-600 border border-dashed border-gray-300 bg-white py-1 px-2">
            SUPERSAVER10
          </span>{" "}
          10 % off on orders above 80AUD
        </div>
      </div>

      {/* notice */}
      <div className="py-5 flex items-center">
        <div className="flex items-center cursor-pointer mr-2">
          <BsBox size={18} className="text-primary" />
          <div className="ml-3 text-zinc-500 text-sm uppercase tracking-wider font-medium">
            Free Shipping on orders over 45AUD
          </div>
        </div>
      </div>

      {/* payment options */}
      <div className="bg-zinc-100 rounded-lg py-4 flex items-center justify-center">
        <div>
          <div className="flex items-center my-3 text-zinc-700">
            <RiAlipayFill size={30} className="mr-3 text-blue-400" />

            <RiWechatPayFill size={30} className="mr-3 text-green-500" />
            <RiMastercardFill size={30} className="mr-3" />
            <RiVisaLine size={30} className="mr-3 text-blue-700" />

            <img
              src="/assets/svg/afterpay.svg"
              alt="afterpay"
              className="h-6  mr-3"
            />
            <img
              src="/assets/payees/ziplogo.png"
              alt="zippay"
              className="h-7 mr-3"
            />
            <img
              src="/assets/payees/humm-1.png"
              alt="humm-pay"
              className="h-5 mr-3"
            />
          </div>
          <div className="text-center font-serif text-sm font-medium tracking-wider uppercase">
            Safe &amp; Secure Checkout
          </div>
        </div>
      </div>

      {/* truist pilot */}
      <div className="mx-auto flex items-center justify-between mt-4 bg-green-100 rounded-md px-2 py-2">
        <p className="text-zinc-500 font-medium">
          TrustScore <span className="text-zinc-700 ">4.8 | 300+ reviews</span>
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
  );
};

export default DetailsGeneral;
