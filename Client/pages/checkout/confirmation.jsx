import CheckoutSelect from "../../components/CheckoutPage/checkout-confirmation/CheckoutSelect.component";
import MetaComponent from "../../components/ReusableComponents/metacomponent/MetaComponent";

const confirmation = () => {
  return (
    <main className="overflowx-hidden mt-28" style={{ overflowY: "hidden" }}>
      <MetaComponent noIndex title="Checkout confirmation" canonical="/checkout/confirmation">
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
      <div className="container-large">
        {/* <CheckoutConfirmation cartItems={cartItems} /> */}
        <CheckoutSelect />
      </div>
    </main>
  );
};

export default confirmation;
