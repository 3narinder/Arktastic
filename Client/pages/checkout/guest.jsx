import { useEffect } from "react";
import dynamic from "next/dynamic";
import { useRouter } from "next/router";
import { useSelector } from "react-redux";

// local imports
const CheckoutGuest = dynamic(
  () => import("../../components/CheckoutPage/checkout-guest/CheckoutGuest.component"),
  {
    ssr: false,
  }
);

import MetaComponent from "../../components/ReusableComponents/metacomponent/MetaComponent";

const guest = () => {
  const cartState = useSelector((state) => state.cart);
  const { cartItems } = cartState;

  return (
    <main className="container mt-28 overflowx-hidden">
      <MetaComponent noIndex title="Checkout" canonical="/checkout/guest">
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
        <CheckoutGuest cartItems={cartItems} />
      </div>
    </main>
  );
};

export default guest;
