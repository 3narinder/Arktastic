import { useEffect } from "react";
import dynamic from "next/dynamic";
import { useRouter } from "next/router";

// local imports
const CheckoutAddress = dynamic(
  () => import("../../components/CheckoutPage/checkout-address/CheckoutAddress.component"),
  {
    ssr: false,
  }
);

// redux
import { useDispatch, useSelector } from "react-redux";

import { getProfile } from "../../redux/profile/profile.actions";
import MetaComponent from "../../components/ReusableComponents/metacomponent/MetaComponent";
import { GET_PROFILE_RESET } from "../../redux/profile/profile.types";
import { isEmpty } from "../../helpers/lodash";

const checkout = () => {
  const dispatch = useDispatch();
  const router = useRouter();

  const cartState = useSelector((state) => state.cart);
  const { cartItems } = cartState;

  const auth = useSelector((state) => state.auth);
  const { customerInfo } = auth;

  const profileState = useSelector((state) => state.profileState);
  const { profile } = profileState;

  const paymentState = useSelector((state) => state.paymentState);
  const { token } = paymentState;

  function findGetParameter(parameterName) {
    var result = null,
      tmp = [];
    location.search
      .substr(1)
      .split("&")
      .forEach(function (item) {
        tmp = item.split("=");
        if (tmp[0] === parameterName) result = decodeURIComponent(tmp[1]);
      });
    return result;
  }

  useEffect(() => {
    const { cartsuccess } = router.query;
    //TODO:Commented
    // if (isEmpty(customerInfo)) {
    //   Router.push("/cart");
    // }
    if (Number(token) !== Number(cartsuccess)) {
      router.push("/cart");
    }
  }, []);

  useEffect(() => {
    if (!isEmpty(customerInfo)) {
      dispatch({ type: GET_PROFILE_RESET });
      dispatch(getProfile());
    }
  }, []);

  useEffect(() => {
    if (!isEmpty(profile) && !profile.address) {
      router.push({
        pathname: "/address/new",
        query: {
          firsttime: true,
          manage: "checkout",
          returnurl: "/checkout/address",
          cartsuccess: findGetParameter("cartsuccess"),
        },
      });
    }
  }, [profile]);

  return (
    <main className="container mt-28 overflowx-hidden">
      <MetaComponent noIndex title="Checkout" canonical="/checkout/address">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org/",
              "@type": "Product",
              name: "Arktastic",
              image: "<logo url>",
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: "4.9",
                bestRating: "5",
                worstRating: "3",
                ratingCount: "200",
                reviewCount: "200",
              },
            }),
          }}
        />
      </MetaComponent>
      <div className="container-large">
        {profile.address && <CheckoutAddress profile={profile} cartItems={cartItems} />}
      </div>
    </main>
  );
};

export default checkout;
