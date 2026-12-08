import MetaComponent from "../../components/ReusableComponents/metacomponent/MetaComponent";
import { MdAdd, MdRemove } from "react-icons/md";
import { useState } from "react";

const faq = () => {
  const [openfaq, setopenfaq] = useState("");
  return (
    <main>
      <MetaComponent title="FAQ`s" canonical="/explore/faq">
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
      <div className="container">
        <section>
          <div>
            <div className="my-6 text-center">
              <h1 className="text-4xl">FAQ</h1>
            </div>

            <div className="w-auto md:w-6/12 mx-auto my-10">
              <div className="flex flex-col child-mb-2">
                <div className="mb-2 p-5 border">
                  <div className="flex items-center justify-between faq-header">
                    <h2 className="md:text-base md:text-base text-sm">How do I track my order?</h2>
                    {openfaq == 1 ? (
                      <MdRemove size={22} onClick={() => setopenfaq("")} />
                    ) : (
                      <MdAdd size={22} onClick={() => setopenfaq(1)} />
                    )}
                  </div>
                  {openfaq == 1 && (
                    <p className=" my-4 text-zinc-600">
                      You will receive an email with the tracking number and details.
                    </p>
                  )}
                </div>

                <div className="mb-2 p-5 border">
                  <div className="flex items-center justify-between faq-header">
                    <h2 className="md:text-base md:text-base text-sm">How do I lodge a return?</h2>
                    {openfaq == 2 ? (
                      <MdRemove size={22} onClick={() => setopenfaq("")} />
                    ) : (
                      <MdAdd size={22} onClick={() => setopenfaq(2)} />
                    )}{" "}
                  </div>
                  {openfaq == 2 && (
                    <div className="my-4 text-zinc-600 flex flex-col">
                      To make it simple for our customers Our Return Procedure :
                      <ul className="child-mb-4">
                        <li>Initiate the return.</li>
                        <li>
                          {" "}
                          If items are accepted for return, our team will get in touch with you via
                          email.
                        </li>
                        <li>
                          {" "}
                          You can either drop the parcel to our delivery partners’ drop-off centre
                          or request for a pick up option from your address.(Failed pick-up will
                          result in an additional charge of 4.95 AUD){" "}
                        </li>

                        <li>
                          1.4 Once we receive your item and if the return gets approved given it is
                          in the original packaging, unused and properly sealed, we will initiate
                          the refund for you. Your refund should reflect back into your account
                          within 3-5 business days after refund initiation.
                        </li>
                      </ul>
                      <span>
                        We will go through the whole return procedure with you via email if
                        required. Refer to our{" "}
                        <a style={{ borderBottom: "1px solid lightgray" }} href="/explore/returns">
                          refund and return policy{" "}
                        </a>
                        If any other questions feel free to refund and return policy{" "}
                        <a style={{ borderBottom: "1px solid lightgray" }} href="/explore/returns">
                          contact us
                        </a>
                      </span>
                    </div>
                  )}
                </div>

                <div className="mb-2 p-5 border">
                  <div className="flex items-center justify-between faq-header">
                    <h2 className="md:text-base md:text-base text-sm">
                      {" "}
                      How long does it take to process my return?
                    </h2>
                    {openfaq == 3 ? (
                      <MdRemove size={22} onClick={() => setopenfaq("")} />
                    ) : (
                      <MdAdd size={22} onClick={() => setopenfaq(3)} />
                    )}{" "}
                  </div>
                  {openfaq == 3 && (
                    <p className="my-4 text-zinc-600">
                      The whole process from returning the item to receiving the money back into
                      your account can take upto 15-20 business days. Due to covid restrictions,
                      these schedules can vary.
                    </p>
                  )}
                </div>

                <div className="mb-2 p-5 border">
                  <div className="flex items-center justify-between faq-header">
                    <h2 className="md:text-base md:text-base text-sm">Why is my parcel delayed?</h2>
                    {openfaq == 5 ? (
                      <MdRemove size={22} onClick={() => setopenfaq("")} />
                    ) : (
                      <MdAdd size={22} onClick={() => setopenfaq(5)} />
                    )}{" "}
                  </div>
                  {openfaq == 5 && (
                    <p className="my-4 text-zinc-600">
                      We focus on the safety and well being of our employees and customers . We
                      along with our merchant partners follow the covid guidelines.
                    </p>
                  )}
                </div>

                <div className="mb-2 p-5 border">
                  <div className="flex items-center justify-between faq-header">
                    <h2 className="md:text-base md:text-base text-sm">Change of mind?</h2>
                    {openfaq == 6 ? (
                      <MdRemove size={22} onClick={() => setopenfaq("")} />
                    ) : (
                      <MdAdd size={22} onClick={() => setopenfaq(6)} />
                    )}{" "}
                  </div>
                  {openfaq == 6 && (
                    <p className="my-4 text-zinc-600">
                      Change of mind may or may not be approved by our merchant partners. This
                      information will be accurately mentioned on the product description page.
                    </p>
                  )}
                </div>

                <div className="mb-2 p-5 border">
                  <div className="flex items-center justify-between faq-header">
                    <h2 className="md:text-base md:text-base text-sm">Got a faulty product?</h2>
                    {openfaq == 7 ? (
                      <MdRemove size={22} onClick={() => setopenfaq("")} />
                    ) : (
                      <MdAdd size={22} onClick={() => setopenfaq(7)} />
                    )}{" "}
                  </div>
                  {openfaq == 7 && (
                    <p className="my-4 text-zinc-600">
                      We will make sure that you will receive the right product as soon as possible.
                      Leave this matter on our customer service team as this will be resolved on a
                      priority basis.
                      <a style={{ borderBottom: "1px solid lightgray" }} href="/explore/contactus">
                        {" "}
                        for refund Contact them here.
                      </a>
                    </p>
                  )}
                </div>

                <div className="mb-2 p-5 border">
                  <div className="flex items-center justify-between faq-header">
                    <h2 className="md:text-base md:text-base text-sm">
                      Need a hand with something?
                    </h2>
                    {openfaq == 4 ? (
                      <MdRemove size={22} onClick={() => setopenfaq("")} />
                    ) : (
                      <MdAdd size={22} onClick={() => setopenfaq(4)} />
                    )}{" "}
                  </div>
                  {openfaq == 4 && (
                    <p className="my-4 text-zinc-600">
                      Need assistance with something else{" "}
                      <a style={{ borderBottom: "1px solid lightgray" }} href="/explore/contactus">
                        {" "}
                        Contact us
                      </a>
                    </p>
                  )}
                </div>
              </div>

              <br />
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

export default faq;
