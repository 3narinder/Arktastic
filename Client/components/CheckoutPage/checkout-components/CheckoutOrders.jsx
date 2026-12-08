import Link from "next/link";
import Image from "next/image";
import { useSelector } from "react-redux";

const CheckoutOrders = ({ cartItems }) => {
  const cartState = useSelector((state) => state.cart);
  const { updateLoading, loading } = cartState;
  return (
    <div className="bg-zinc-50 h-full md:px-6 md:py-5 p-2">
      <h5 className="capitalize text-lg mb-4 font-medium">Payment Info</h5>
      <div className=" mb-3">
        <div className="flex justify-between items-center">
          <p className="para text-zinc-500">Subtotal (all taxes included)</p>
          {updateLoading || loading ? (
            <div className="animate-pulse h-5 bg-zinc-200 rounded w-24"></div>
          ) : (
            <h3 className="text-font __400 letter-spacing-1">
              ${Number(cartItems?.cartSubTotal).toFixed(2)}
            </h3>
          )}
        </div>
        <div className="flex justify-between items-center mt-2">
          <p className="para text-zinc-500">Shipping</p>
          {updateLoading || loading ? (
            <div className="animate-pulse h-5 bg-zinc-200 rounded w-24"></div>
          ) : (
            <h3 className="text-font __400 letter-spacing-1">
              ${cartItems?.deliveryCharges.toFixed(2)}
            </h3>
          )}
        </div>
        {/* <div className="flex justify-between items-center mt-2">
          <p className="para text-zinc-500">GST</p>
          <h3 className="text-font __400 letter-spacing-1">
            ${(Number(cartItems?.cartSubTotal) * 0.1).toFixed(2)}
          </h3>
        </div> */}
        <div className="flex justify-between items-center mt-2">
          <p className={`para text-zinc-500 ${cartItems?.discounted && "text-green-500"}`}>
            Coupon Discount
          </p>
          {updateLoading || loading ? (
            <div className="animate-pulse h-5 bg-zinc-200 rounded w-24"></div>
          ) : (
            <h3
              className={`text-font __400 letter-spacing-1 ${
                cartItems?.discounted && "text-green-500"
              } `}
            >
              {cartItems.discounted ? "- $" + cartItems?.discounted : "$0.00"}
            </h3>
          )}
        </div>
        <div className="flex justify-between items-center mt-5">
          <h3 className="font-medium">Total</h3>
          {updateLoading || loading ? (
            <div className="animate-pulse h-5 bg-zinc-200 rounded w-24"></div>
          ) : (
            <h3 className="font-medium">A${Number(cartItems?.cartTotal).toFixed(2)}</h3>
          )}
        </div>
      </div>
      <hr />
      <div className="mt-4 ">
        <div>
          {/* <h3>Delivery</h3>
          <h5 className="pt-2 text-zinc-500">
            Express Delivery on all orders, free delivery over $45.
          </h5> */}
          <div className="mt-4">
            <h3 className="capitalize font-base">Notice</h3>
            {cartItems.shipmentTime && (
              <h4 className="text-sm mt-3">
                This order will dispatch in approximately <b>{cartItems.shipmentTime}.</b>
              </h4>
            )}

            {/* <h5 className="pt-2  text-red-800 text-sm">
              Some deliveries may be delayed due to COVID-19.
            </h5> */}
            <h5 className="pt-3 text-sm">
              Due to the high volume of orders during our sale, we might have some delays at our
              warehouse, and your order(s) might take longer than usual to ship out. *
            </h5>
          </div>
        </div>
      </div>
      <hr className="my-6" />
      <div className="flex justify-between items-center">
        <h4>Your Cart</h4>
        <Link href="/cart">
          <h5 className="underline cursor-pointer">Edit</h5>
        </Link>
      </div>
      <div className="mt-4">
        {cartItems &&
          cartItems?.products &&
          cartItems.products.map((cartItem, index) => (
            <div
              className={`flex justify-between items-center mb-2 md:text-base text-sm border-b pb-2 `}
              key={cartItem._id}
            >
              <div className="flex items-center">
                <div>
                  <Image
                    src={cartItem?.product.images[0] && cartItem?.product.images[0].url}
                    alt={cartItem?.product.name}
                    height={50}
                    width={50}
                    objectFit="contain"
                  />
                </div>
                <div className="ml-2">
                  <h2 className="__400  text-font-l ">{cartItem?.product.name}</h2>
                  <h5 className="font-light letter-spacing-1 text-upper font-default">
                    {cartItem.size}
                  </h5>
                </div>
              </div>
              <div className="flex items-center whitespace-nowrap">
                <span>{cartItem.quantity} x </span>
                <h5 className="text-zinc-500 ml-2">
                  {" "}
                  {cartItem?.product?.productTag?.tagType === "CHECKOUT" ? (
                    <div className="flex items-center">
                      <span>
                        $
                        {(
                          cartItem.price *
                          (1 - cartItem?.product?.productTag?.checkoutOff / 100)
                        ).toFixed(2)}
                      </span>
                      <span className="line-through ml-2">${cartItem.price}</span>
                    </div>
                  ) : (
                    "$" + cartItem.price?.toFixed(2)
                  )}
                </h5>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
};

export default CheckoutOrders;
