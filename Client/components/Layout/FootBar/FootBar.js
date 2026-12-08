import Link from "next/link";
import { useRouter } from "next/router";
import { useSelector } from "react-redux";

import { FiHeart, FiHome, FiShoppingBag } from "react-icons/fi";
import { AiOutlineSkin } from "react-icons/ai";

const FootBar = () => {
  const router = useRouter();
  const lifestyleState = useSelector((state) => state.storeSelectState);
  const { storeType } = lifestyleState;

  const cartState = useSelector((state) => state.cart);
  const { cartItems } = cartState;

  return (
    <div className="md:hidden fixed bottom-0 h-14 left-0 py-3 right-0 shadow-2xl flex items-center z-30 justify-around bg-white">
      <Link prefetch={false} href="/">
        <div className={`flex items-center flex-col ${router.pathname == "/" && "text-blue-500"}`}>
          <FiHome size={19} />
          <h5 className="md:text-sm text-xs">Home</h5>
        </div>
      </Link>

      <Link
        prefetch={false}
        href={{
          pathname: "/products",
          query: {
            type: storeType,
            page: 1,
          },
        }}
      >
        <div
          className={`flex items-center flex-col ${
            router.pathname == "/products" && "text-blue-500"
          }`}
        >
          <AiOutlineSkin size={19} />
          <h5 className="md:text-sm text-xs">Shop</h5>
        </div>
      </Link>

      <Link prefetch={false} href="/cart">
        <div
          className={`flex items-center flex-col ${router.pathname == "/cart" && "text-blue-500"}`}
        >
          <span className="relative">
            <FiShoppingBag size={19} />
            <span className="absolute -top-2 -right-3 text-blue-500">
              <p>{cartItems?.products?.length}</p>
            </span>
          </span>
          <h5 className="md:text-sm text-xs">Bag</h5>
        </div>
      </Link>
      <Link
        prefetch={false}
        href={{
          pathname: "/profile",
          query: {
            settings: "wishlist",
          },
        }}
      >
        <div
          className={`flex items-center flex-col ${
            router.pathname == "/profile" && "text-blue-500"
          }`}
        >
          <FiHeart size={19} />
          <h5 className="md:text-sm text-xs">Wishlist</h5>
        </div>
      </Link>
    </div>
  );
};

export default FootBar;
