import React, { useState } from "react";
import { RiShoppingBag3Line } from "react-icons/ri";
import { Link } from "react-router-dom";
const CustomerOrders = ({ cart, wishlist }) => {
  const [showDetail, setshowDetails] = useState("");
  return (
    <div className=" p-5 bg-zinc-100" style={{ width: "400%" }}>
      <div className="capitalize flex ">
        <div className="mr-0 pl-16" style={{ width: "25%" }}>
          <div>
            <h5 className="font-semibold text-zinc-500">Total</h5>
          </div>
          <div className="flex space-x-8 mt-2">
            <h4 className="font-semibold text-xs text-zinc-400">cartsubtotal</h4>
            <h4 className="text-blue-500 font-bold text-xs"> {cart?.cartSubTotal || "N/A"}</h4>
            {/* <h4 className="text-zinc-500 text-xs font-semibold">$300</h4>
            <h4 className="text-zinc-400 text-xs">Aug 10,2018</h4> */}
          </div>
          <div className="flex space-x-8 mt-2">
            <h4 className="font-semibold text-xs text-zinc-400">cart total </h4>
            <h4 className="text-blue-500 font-bold text-xs">{cart?.cartTotal || "N/A"}</h4>
            {/*<h4 className="text-zinc-500 text-xs font-semibold">$300</h4>
            <h4 className="text-zinc-400 text-xs">Aug 10,2018</h4> */}
          </div>

          {/* <h3 className="font-semibold text-black-500 my-2 text-xs">total customer order</h3> */}
        </div>
        <div>
          <div className="flex flex-col w-full space-y-5">
            <div className="notes">
              <h5 className="font-medium text-zinc-400 text-sm">Items In Cart</h5>
              {/* <p className="mt-3 text-xs font-semibold text-zinc-400">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Delectus, cumque.
            </p> */}
            </div>
            <div className="buyed flex flex-wrap">
              {cart?.products?.length > 0 ? (
                <>
                  {cart.products.map((products, index) => (
                    <div className="relative">
                      <Link
                        target="_blank"
                        to={`/edit/${products?.product._id}?mid=${products.product.merchant}`}
                      >
                        <img
                          onMouseEnter={() => setshowDetails(index)}
                          onMouseLeave={() => setshowDetails("")}
                          className="h-16 mr-6 rounded-md border shadow"
                          src={products.product.images[0].url}
                          alt=""
                        />
                      </Link>
                      {showDetail === index && (
                        <div className="bg-black z-50 bg-opacity-70 p-2 rounded-md shadow absolute left-14 w-40 text-sm top-0 text-white">
                          <p>name: {products.product.name}</p>
                          <p>price: {products.product.price} AUD</p>
                          <p>rawPrice: {products.product.rawPrice} AUD</p>
                        </div>
                      )}
                    </div>
                  ))}
                </>
              ) : (
                <div className="flex items-center">
                  <RiShoppingBag3Line size={30} className="opacity-20" />
                  <p className="mt-3 text-xs font-semibold text-zinc-400 ml-3">
                    Oops! No Items In Cart
                  </p>
                </div>
              )}
            </div>
          </div>
          <div className="flex flex-col w-full space-y-5 mt-4">
            <div className="notes">
              <h5 className="font-semibold text-sm text-zinc-400">Items In Wishlist</h5>
              {/* <p className="mt-3 text-xs font-semibold text-zinc-400">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Delectus, cumque.
            </p> */}
            </div>
            <div className="buyed flex flex-wrap">
              {wishlist?.length > 0 ? (
                <>
                  {wishlist?.map((product) => (
                    <img
                      className="h-16 mr-6 rounded-md border shadow"
                      src={product.images[0].url}
                      alt=""
                    />
                  ))}
                </>
              ) : (
                <div className="flex items-center">
                  <RiShoppingBag3Line size={30} className="opacity-20" />
                  <p className="mt-3 text-xs font-semibold text-zinc-400 ml-3">
                    Oops! No Items In Wishlist
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerOrders;
