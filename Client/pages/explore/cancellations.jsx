import MetaComponent from "../../components/ReusableComponents/metacomponent/MetaComponent";

const cancellations = () => {
  return (
    <main className="mt">
      <MetaComponent title="cancellations" canonical="/explore/cancellations">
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
      <div className="container policy">
        <section className="policy__content container">
          <div className="flex flex-col md:flex-row policy__content__body">
            <div className="w-full md:w-4/12 policy__content__title">
              <h1 className="font-semibold fs">Cancellation :</h1>
            </div>

            <div className="w-full md:w-8/12 policy__content__info">
              <p>
                <span className="__800">
                  If you want to cancel your Order, please contact our support team . Once an Order
                  has been processed it cannot be cancelled and the item must instead be returned to
                  us in accordance with the{" "}
                  <a style={{ borderBottom: "1px solid lightgray" }} href="/explore/returns">
                    returns policy
                  </a>
                </span>
              </p>
            </div>
          </div>
        </section>

        <section className="my-12 flex justify-around align-center flex-col text-center ">
          <h4>
            For any questions or notices, please &nbsp;
            <a className="__500 text-primary" href="/explore/contactus">
              contact us
            </a>
          </h4>
          <h4 className="font-semibold">Or mail us at support@arktastic.com</h4>
          <h4>Last update: 2 March 2021 © LegalVision ILP Pty Ltd</h4>
        </section>
      </div>
    </main>
  );
};

export default cancellations;
