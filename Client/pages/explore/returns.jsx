import MetaComponent from "../../components/ReusableComponents/metacomponent/MetaComponent";

const returns = () => {
  return (
    <main className="mt">
      <MetaComponent title="Returns" canonical="/explore/returns">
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
              <h1 className="font-semibold fs">How to initiate a return?</h1>
            </div>

            <div className="w-full md:w-8/12 policy__content__info">
              <p>
                <span className="__800">1.1</span> Login into your Account.
                <br />
                <br />
                <span className="__800">1.2</span> Click on ‘Orders’ under your ‘Profile’.
                <br />
                <br />
                <span className="__800">1.3</span> Click on ‘View’ for the order you wish to return.
                <br />
                <br />
                <span className="__800">1.4</span> At the bottom of your order description page,
                fill out the return form and click Submit.
              </p>
              <br />
              <p>
                <span className="__800">
                  Our team will get in touch as soon as possible . Covid Information : Deliveries
                  and Returns might be delayed due to the restrictions from our international
                  partners .
                </span>
              </p>
            </div>
          </div>
        </section>

        <section className="policy__content container">
          <div className="flex flex-col md:flex-row policy__content__body">
            <div className="w-full md:w-4/12 policy__content__title">
              <h1 className="font-semibold fs">Our Return Policy:</h1>
            </div>

            <div className="w-full md:w-8/12 policy__content__info">
              <p>
                <span className="__800">
                  As per our return policy, some items are not eligible for return as mentioned on
                  the product description page. Innerwear and Earrings are non-returnable items
                  unless defective. Skincare, Cosmetics, and Perfumes are non-returnable items
                  unless faulty.
                </span>
                <br />
                <br />
                To make it simple for our customers please find our return procedure below:
                <br />
                <br />
                <span className="__800">1.1</span> Initiate the return.
                <br />
                <br />
                <span className="__800">1.2</span> If items are accepted for return, our team will
                get in touch with you via email.
                <br />
                <br />
                <span className="__800">1.3</span> You can either drop the parcel to our delivery
                partners’ drop-off centre or request for a pick up option from your address.(Failed
                pick-up will result in an additional charge of 4.95 AUD)
                <br />
                <br />
                <span className="__800">1.4</span> Once we receive your item and if the return gets
                approved given it is in the original packaging, unused and properly sealed, we will
                initiate the refund for you. Your refund should reflect back into your account
                within 3-5 business days after refund initiation.
              </p>
              <br />
              <p>
                <span className="__800">
                  We will go through the whole return procedure with you via email if required.
                  Refer to our{" "}
                  <a style={{ borderBottom: "1px solid lightgray" }} href="/legal/tc">
                    refund and return policy
                  </a>
                  <br />
                  If any other questions feel free to{" "}
                  <a style={{ borderBottom: "1px solid lightgray" }} href="/explore/contactus">
                    contact us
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

export default returns;
