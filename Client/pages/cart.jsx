import dynamic from "next/dynamic";
import MetaComponent from "../components/ReusableComponents/metacomponent/MetaComponent";
// import "animate.css";
import { BACK_URI } from "../config/keys";
import Image from "next/image";
const CartPage = dynamic(() => import("../components/CartPage/CartPage.component"), {
  ssr: false,
});

const cart = () => {
  return (
    <div className="relative">
      {/* <div className="absolute md:left-0 right-0 md:top-12 top-0 md:w-32 w-20 z-10">
        <img src="/assets/bhoot.png" alt="halloween sale arktastic " />
      </div> */}
      <main
        className="container"
        // style={{ overflowY: "hidden", minHeight: "80vh" }}
      >
        <MetaComponent title="Cart" canonical="/cart">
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

        <CartPage />
      </main>
    </div>
  );
};

export default cart;
