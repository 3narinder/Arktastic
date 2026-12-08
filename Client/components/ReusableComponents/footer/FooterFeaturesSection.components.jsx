import { FaCreditCard, FaCar, FaHeadset } from "react-icons/fa";

const FooterFeaturesSection = ({ dark }) => {
  return (
    <section className={`section-features bg-cream`}>
      <div className={` bg-cream feature ${dark ? "bg-black text-white" : ""}`}>
        <div className="feature-item">
          <div className="feature-item--icon" style={{ fontSize: "4rem" }}>
            <FaCar />
          </div>
          <div className="feature-item__body">
            <h4>Express Delivery Australia Wide</h4>
            {/* <p>Get Exclusive Products Delivered In A Flash</p> */}
          </div>
        </div>
        <div className="feature-item">
          <div className="feature-item--icon" style={{ fontSize: "4rem" }}>
            <FaHeadset />
          </div>
          <div className="feature-item__body">
            <h4>Quick Customer Support</h4>
            {/* <p>Here To Listen To Any Queries, Thoughts Or comments</p> */}
          </div>
        </div>
        <div className="feature-item">
          <div className="feature-item--icon" style={{ fontSize: "4rem" }}>
            <FaCreditCard />
          </div>
          <div className="feature-item__body">
            <h4>Safe & Secure Payments</h4>
            {/* <p>Every transaction is safe, quick and reliable</p> */}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FooterFeaturesSection;
