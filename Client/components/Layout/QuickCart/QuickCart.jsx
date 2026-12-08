import { useDispatch, useSelector } from "react-redux";
import Image from "next/image";
import { removeQuickCart } from "../../../redux/extras/extras.actions";

const QuickCart = () => {
  const dispatch = useDispatch();
  const cartState = useSelector((state) => state.cart);
  const { cartItems } = cartState;

  const extraState = useSelector((state) => state.extraState);
  const { quickCart } = extraState;

  return (
    <div
      className={`z-50 fixed translate-y top-1/2 px-5 py-8 bg-white shadow-lg border border-solid border-gray-200 h-full w-full md:w-80 transition-all delay-200 duration-300 ${
        Object.keys(quickCart).length === 0 && quickCart.constructor === Object
          ? "-right-full"
          : "md:right-1 right-0"
      }`}
    >
      <h4 className="font-medium text-lg">Product has been added to cart</h4>
      <h5
        className="text-red-500 font-semibold absolute top-7 text-xl right-4"
        onClick={() => dispatch(removeQuickCart())}
      >
        x
      </h5>

      <div className="mt-4 border-t border-solid border-gray-100">
        <div className="md:text-base text-sm font-light text-start uppercase text-zinc-600 tracking-widest mt-3">
          Items in your cart
        </div>
        <div className="mt-4 overflow-y-auto max-h-screen">
          {cartItems &&
            cartItems?.products.length > 0 &&
            cartItems.products.map((cartItem, i) => (
              <div key={cartItem.product?._id} className="flex items-center  mb-4">
                <Image
                  height={100}
                  width={80}
                  objectFit="contain"
                  src={cartItem.product?.images && cartItem.product?.images[0].url}
                  alt={cartItem.product?.name}
                />
                <div className="ml-2 flex-1 mr-1">
                  <div className="md:text-base text-sm ">{cartItem.product?.name}</div>
                  <div className="text-xxs text-zinc-500">Quantity: {cartItem.quantity}</div>
                  <div className="text-xxs text-zinc-500">Size: {cartItem.size}</div>
                </div>
              </div>
            ))}
        </div>
        <div className="absolute bottom-12 md:bottom-12 left-0 w-full">
          <button
            onClick={() => dispatch(removeQuickCart())}
            className="btn--primary flex items-center h-12 justify-center md:text-sm text-xs uppercase w-full text-white"
          >
            Continue Shopping
          </button>
        </div>
        <div className="absolute bottom-0 md:bottom-1 left-0 w-full">
          <a
            href="/cart"
            className="btn--black flex items-center h-12 justify-center md:text-sm text-xs uppercase w-full text-white"
          >
            Go to Cart
          </a>
        </div>
      </div>
    </div>
  );
};

export default QuickCart;
