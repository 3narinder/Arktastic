import MetaComponent from "../../components/ReusableComponents/metacomponent/MetaComponent";

const tracking = () => {
  return (
    <main className="mt">
      <MetaComponent noIndex title="Tracking" canonical="/order/tracking">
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
        <div className="checkout">
          <div className="subtitle mt-3">Tracking</div>
          <div className="checkout-progress">
            <li className={`cursor checkout-progress--item active`}>
              <h1>Shopping bag</h1>
            </li>

            <li className={`checkout-progress--item `}>
              <h1>Checkout &amp; Address</h1>
            </li>
            <li className={`checkout-progress--item `}>
              <h1>Confirmation</h1>
            </li>
          </div>
        </div>
      </div>
    </main>
  );
};

export default tracking;
