import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/router";
import Link from "next/link";
// import dynamic from "next/dynamic";

// import successData from "../components/comp.json";
import { getCartItems } from "../redux/cart/cart.actions";
import MetaComponent from "../components/ReusableComponents/metacomponent/MetaComponent";
// import "animate.css";
import { ecPurchaseComplete, ga4EcPurchaseComplete } from "../helpers/ec";
import { isEmpty } from "../helpers/lodash";

const completed = () => {
  const dispatch = useDispatch();
  const router = useRouter();

  const auth = useSelector((state) => state.auth);
  const { customerInfo } = auth;

  useEffect(() => {
    if (router.query?.ott?.length > 3) {
      localStorage.removeItem("cart");
      localStorage.removeItem("profile");
      dispatch(getCartItems());
      if (localStorage.getItem("finalCart")) {
        let cart = JSON.parse(localStorage.getItem("finalCart"));
        ecPurchaseComplete(cart);
        ga4EcPurchaseComplete(cart);
      }
    }
  }, [router]);

  return (
    <main className="mt-6">
      <MetaComponent noIndex />
      <div className="successa">
        <div className="flex justify-center items-center" style={{ height: "96vh" }}>
          {router?.query?.ott?.length > 0 ? (
            <div className="text-center">
              <>
                <div class="success-checkmark">
                  <div class="check-icon">
                    <span class="icon-line line-tip"></span>
                    <span class="icon-line line-long"></span>
                    <div class="icon-circle"></div>
                    <div class="icon-fix"></div>
                  </div>
                </div>
              </>
              <h1 className="text-2xl font-light tracking-widest mt-3">
                YOUR PAYMENT IS COMPLETED
              </h1>
              <p className="text-zinc-600 font-serif mt-2">
                Thank you for your order! You will receive an order confirmation in your email soon.
              </p>
              {!isEmpty(customerInfo) ? (
                <div className="pt-4 text-center">
                  <Link
                    href={{
                      pathname: "/profile",
                      query: {
                        settings: "orders",
                      },
                    }}
                  >
                    <button className="mx-auto btn--outline">Visit orders</button>
                  </Link>
                </div>
              ) : (
                <div className="pt-4 text-center">
                  <Link
                    href={{
                      pathname: "/",
                    }}
                  >
                    <button className="mx-auto btn--font">Go Home</button>
                  </Link>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center animate__animated animate__fadeIn"></div>
          )}
        </div>
      </div>
    </main>
  );
};

export default completed;
