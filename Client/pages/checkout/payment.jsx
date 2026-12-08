import { useSelector } from "react-redux";
import CheckoutSelect from "../../components/CheckoutPage/checkout-confirmation/CheckoutSelect.component";
import MetaComponent from "../../components/ReusableComponents/metacomponent/MetaComponent";

const payment = () => {
  const cartState = useSelector((state) => state.cart);
  const { cartItems } = cartState;
  return (
    <main className="overflowx-hidden ">
      <MetaComponent noIndex title="payment" canonical="/checkout/payment">
        {" "}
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
      <div>
        {/* <CheckoutConfirmation cartItems={cartItems} /> */}
        <CheckoutSelect />
      </div>
    </main>
  );
};

export default payment;
