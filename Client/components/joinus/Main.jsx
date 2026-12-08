import React from "react";
import Card from "./Card.jsx";
import MarketingComp from "./MarketingComp.jsx";

const Main = ({ setActiveTab }) => {
  return (
    <div className="mt-36">
      <div className="">
        {/* top hero image */}
        <div className="flex flex-wrap items-center justify-center bg-zinc-100">
          <div className="w-full md:w-1/2 py-6 md:px-16 px-8 md:text-left text-center ">
            <h1 className="md:text-5xl text-3xl font-bold tracking-wider text-zinc-800 mb-6 uppercase">
              arktastic marketplace
            </h1>
            <p className="text-gray-500 text-base md:text-lg mb-8 capitalize tracking-wide">
              If you're looking to sell your products on the Arktastic
              marketplace, we've got you covered! With our user-friendly
              Arktastic Dash, managing your inventory and orders has never been
              easier.
              <br />
              <br />
              Our platform offers a hassle-free selling experience, allowing you
              to focus on what really matters - growing your business. Plus, our
              team is always available to offer support and answer any questions
              you may have.
            </p>
            <button
              onClick={() => setActiveTab(3)}
              className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-2xl"
            >
              Click Here
            </button>

            {/* <p className="text-gray-700 text-base mt-8 capitalize tracking-wide">
              artktastic provide a dashboard where you can list unlimited
              products
            </p> */}
          </div>
          <div className="w-full md:w-1/2 p-6">
            <img
              className="w-full h-auto"
              src="/assets/joinus/topPoster.jpg"
              alt="Hero"
            />
          </div>
        </div>

        {/* what we offer */}
        <div className="md:my-12 my-16">
          <div className="">
            <div className="text-center uppercase text-3xl md:px-0 px-8 font-bold text-zinc-800 tracking-wider">
              what do we offer
            </div>

            <div className="text-gray-500 text-center text-base md:text-lg mt-4 tracking-wide md:px-16 px-8">
              Welcome to our online platform! We are pleased to offer you a
              fantastic opportunity to showcase your products to a global
              audience. For the first two months, there will be no charges for
              using our platform. After that, we will charge a monthly
              subscription fee of A$39.99 in addition to a 10% commission on
              each item sold. This will give you access to our user-friendly
              interface, powerful tools, and a vast network of potential
              customers. Join us today and take your business to new heights!
            </div>
          </div>

          <div className="flex md:flex-row flex-col items-center md:justify-between lg:gap-20 md:px-24 px:8 mt-8">
            <Card
              title="one on one communication"
              alt="communication"
              image="/assets/joinus/oneonone.jpg"
              description="We take pride in offering personalised and professional service to all our valued merchants. As part of our commitment to excellence, we provide you with a dedicated key account manager who will be available to you during business hours via zoom meeting or phone call. This ensures that you will have one point of contact for any issues that may arise, and you can be confident that your concerns will be addressed promptly and effectively."
            />

            <Card
              title="analytic and reporting"
              alt="analytic and reporting"
              image="/assets/joinus/reporting.jpg"
              description="Our platform offers detailed reports on stock count and low-performing products, providing valuable insights into your product performance. This information helps you to understand how your products are performing and make informed decisions on how to improve your offerings. Based on the analysis, you can easily decide to discount non-performing products, allowing you to stay competitive in the marketplace. "
            />

            <Card
              title="featured on homepage post launch"
              alt="featured"
              image="/assets/joinus/featured.jpg"
              description="At the time of launching, brands are afforded the opportunity to attain prominent placement on the homepage for a minimum of two weeks. The primary objective of this initiative is to provide customers with effortless access to the brand's catalogue while also ensuring that the seller has an equitable chance of garnering visibility and engagement from potential customers.
              "
            />
          </div>
        </div>

        {/* marketing */}
        <div className="md:my-36 my-16">
          <div className="uppercase mb-4 text-center text-4xl font-bold text-zinc-800 tracking-wider">
            marketing
          </div>

          <div className="md:mt-8 mt-6">
            <MarketingComp
              src="/assets/joinus/social.jpg"
              alt="social media posting"
              title="regular posting on all social media platform"
              description="As your trusted social media marketing partner, we understand the importance of consistent and compelling content. Our expert designing team meticulously crafts visually stunning posters that capture the essence of your brand and communicate your message effectively. Meanwhile, our marketing team diligently posts them on all major social media platforms, including Instagram and Facebook, to ensure that your brand gets maximum exposure and engagement."
              reverse={true}
            />
          </div>

          <div className="md:mt-8 mt-6">
            <MarketingComp
              src="/assets/joinus/email.jpg"
              alt="email marketing"
              title="email marketing"
              description="With our top-notch email marketing service, you can introduce your newly launched brand to a wider audience and ensure maximum exposure. Our team of experts will create a captivating email catalogue that highlights your brand's unique selling points and resonates with your target audience."
            />
          </div>

          <div className="md:mt-8 mt-6">
            <MarketingComp
              src="/assets/joinus/sms.jpg"
              alt="ssms marketing"
              title="sms marketing"
              description="To ensure that our customers don't miss out on the deals offered for your products, we will send a text message upon launch and continue to send regular promotional texts thereafter."
              reverse={true}
            />
          </div>

          <div className="md:mt-8 mt-6">
            <MarketingComp
              src="/assets/joinus/sponsor.jpeg"
              alt="sponsered google and facebook adsets"
              title="sponsered google and facebook adsets"
              description="To generate new leads for the brand, we will create sponsored ads on Google and Facebook. These ads will be targeted toward the brand's potential customers, allowing us to reach a wider audience and increase brand awareness.
            "
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Main;
