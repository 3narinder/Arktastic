import MetaComponent from "../../components/ReusableComponents/metacomponent/MetaComponent";

const delivery = () => {
  return (
    <main className="mt">
      <MetaComponent title="Delivery" canonical="/explore/delivery">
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
              <h1 className="font-semibold fs">Delivery</h1>
              <p>
                Deliveries originating from our
                <span> Melbourne Distribution Centre.</span>
              </p>
            </div>

            <div className="w-full md:w-8/12 policy__content__info">
              <p>
                <span> Standard Delivery :</span>
                <br />
                <br />
                <span>1.1</span> Over 45 AUD, Free standard delivery applicable.
                <br />
                <span>1.2</span> Under 45 AUD, 7.95 AUD delivery charge applicable.
                <br />
                {/* <span>1.3</span> For VIC Regional, flat 9.95 AUD delivery charge applies.
                <br />
                <span>1.4</span> Local delivery : express delivery 1-3 days . */}
              </p>
              <br />
              <p>
                <span> Express Delivery :</span>
                <br />
                <br />
                <span>1.1</span> Under 45 AUD, 12 AUD delivery charges applicable.
                <br />
                <span>1.2</span> Under 110 AUD, 10 AUD delivery charge applicable.
                <br />
                <span>1.3</span> Over 110 AUD, free express delivery applicable.
                <br />
              </p>
            </div>
          </div>
        </section>

        <section className="policy__content container mt-14">
          <div className="flex flex-col md:flex-row policy__content__body">
            <div className="w-full md:w-4/12 policy__content__title">
              <h1 className="font-semibold fs">Deliveries originating from outside of Australia</h1>
            </div>

            <div className="w-full md:w-8/12 policy__content__info">
              {/* <p>
                <span>
                  For our Merchant partners based internationally, we follow express international
                  delivery standards.
                </span>
              </p> */}
              {/* <br /> */}
              <p>
                {/* <span> Originating from  US:</span> */}
                {/* <br /> */}
                {/* <br /> */}
                <span>1.1</span> Over 45 AUD, Free standard delivery applicable.
                <br />
                <span>1.2</span> Under 45 AUD, 7.95 AUD delivery charge applicable.
                <br />
                {/* <span>1.3</span> For VIC Regional, flat 9.95 AUD delivery charge applies. */}
              </p>
              <br />
              {/* <p>
                <span>Originating from EU, UK & India:</span>
                <br />
                <br />
                <span>1.1</span> Over AUD 45, Free local delivery applies.
                <br />
                <span>1.2</span> Under AUD 45, 7.95 AUD delivery charge applies.
              </p> */}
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

export default delivery;
