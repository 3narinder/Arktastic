import Link from "next/link";
import Image from "next/image";
import MetaComponent from "../ReusableComponents/metacomponent/MetaComponent";
import Accordion from "../ReusableComponents/accordion/Accordion";
import { useState } from "react";

const JoinFaq = () => {
  const [openAccordionIndex, setOpenAccordionIndex] = useState(null);

  const handleOpenAccordion = (index) => {
    setOpenAccordionIndex((prevIndex) => (prevIndex === index ? null : index));
  };

  return (
    <div className="mt-36">
      <MetaComponent title="joinus" canonical="/joinus">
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

      <div className="h-full py-4 md:px-20 px-8 md:w-3/4 w-full mx-auto">
        <div className="">
          <div className="uppercase ml-2 mb-4 tracking-wider font-semibold text-lg mb">
            General Faq's
          </div>

          <Accordion
            title="What is Arktastic Marketplace?"
            colors={["bg-[#effafc]", "bg-[#f5fbfd]"]}
          >
            <p className="p-4">
              Arktastic Marketplace is an e-commerce platform that provides an
              opportunity for sellers from all over the world to sell their
              products sustainably. We believe in taking small steps towards a
              100% sustainable lifestyle, and our distribution facility uses
              100% sustainable and compostable packaging. Our future initiatives
              also focus on inspiring our partners to follow our sustainable
              approach.
            </p>
          </Accordion>

          <Accordion
            title="How are we different from others?"
            colors={["bg-[#effafc]", "bg-[#f5fbfd]"]}
          >
            <p className="p-4">
              At Arktastic Marketplace, we provide one-on-one support from a
              dedicated key account manager to help you with any questions or
              issues you may have. This personalized approach sets us apart from
              others in the market.
            </p>
          </Accordion>

          <Accordion
            title="What are the benefits of selling products at Arktastic?"
            colors={["bg-[#effafc]", "bg-[#f5fbfd]"]}
          >
            <p className="p-4">
              Sellers at Arktastic Marketplace can enjoy less commission, help
              in promoting their products, and a sustainable approach to
              ecommerce. We also have a growing customer base that is looking
              for eco-friendly and sustainable products.
            </p>
          </Accordion>

          <Accordion
            title="How to Register?"
            colors={["bg-[#effafc]", "bg-[#f5fbfd]"]}
          >
            <p className="p-4">
              Registering with Arktastic Marketplace is easy. Simply click on
              the "Become a Seller" button and choose a plan that fits your
              budget and niche. After that, you will need to set up your account
              and await approval.
            </p>
          </Accordion>

          <Accordion
            title="What Documents are Required for Registration?"
            colors={["bg-[#effafc]", "bg-[#f5fbfd]"]}
          >
            <p className="p-4">
              To register as a seller on Arktastic Marketplace, we will require
              some basic information such as your name, contact information, and
              bank account details. Additionally, you may need to provide some
              business registration documents depending on your location and
              business type. Our customer support team can help guide you
              through this process.
            </p>
          </Accordion>

          <Accordion
            title="How much does it cost to sell on Arktastic?"
            colors={["bg-[#effafc]", "bg-[#f5fbfd]"]}
          >
            <p className="p-4">
              The cost of selling on Arktastic Marketplace depends on the plan
              you choose, subscription fees, commission, shipping fees, and
              warehouse storage fees. Our team can help you choose a plan that
              suits your needs.
            </p>
          </Accordion>

          <Accordion
            title="What is Seller Dash?"
            colors={["bg-[#effafc]", "bg-[#f5fbfd]"]}
          >
            <p className="p-4">
              The Seller Dashboard is a platform where you can add and manage
              your products, see analytics reports, and view sales data. It is a
              user-friendly tool that helps you keep track of your sales and
              manage your inventory.
            </p>
          </Accordion>
        </div>

        <div className="my-12">
          <div className="uppercase ml-2 mb-4 tracking-wider font-semibold text-lg mb">
            Product Listing FAQ's
          </div>
          <Accordion
            title="What are the Requirements for Listing Products?"
            colors={["bg-[#f6f5f0]", "bg-[#fafaf7]"]}
          >
            <p className="p-4">
              Before you can list your products on Arktastic Marketplace, you
              will need to ensure that your website is compatible with our
              platform. You can do this by using API or CSV to extract product
              data. Use good product titles with brand name, gender (if
              applicable), model/style name, keyword & color.
              <ul className="mt-4 list-disc list-inside">
                <li className="mb-2">
                  Include high-quality images of the product and lifestyle
                  images.
                </li>
                <li className="mb-2">
                  Provide a detailed description of products.
                </li>
                <li>
                  Offer clear size charts that are legible on both mobile
                  devices and desktops (if applicable).
                </li>
              </ul>
            </p>
          </Accordion>

          <Accordion
            title="What types of products are allowed to be sold on Arktastic?"
            colors={["bg-[#f6f5f0]", "bg-[#fafaf7]"]}
          >
            <p className="p-4">
              Arktastic is a versatile e-commerce platform that allows a wide
              range of products to be sold, as long as they do not contain
              harmful or illegal materials. We strive to create a safe and
              welcoming space for our customers, and therefore, we do not allow
              the sale of any items that may cause emotional harm or are
              considered inappropriate. Other than that, we welcome products of
              all kinds, from fashion and beauty to electronics and home goods.
            </p>
          </Accordion>

          <Accordion
            title="How do I Price my Products?"
            colors={["bg-[#f6f5f0]", "bg-[#fafaf7]"]}
          >
            <p className="p-4">
              We have a team of experts who can assist you in pricing your
              products. Alternatively, you can use our website tool to help you
              manage your product photos and pricing. Our goal is to help you
              sell your products at a competitive price while maximizing your
              profit margins.
            </p>
          </Accordion>
        </div>

        <div className="mt-12">
          <div className="uppercase ml-2 mb-4 tracking-wider font-semibold text-lg mb">
            Order & Shipping FAQs
          </div>

          <Accordion
            title="How Can I Sell My Products at Arktastic?"
            colors={["bg-[#e9efed]", "bg-[#f3f7f6]"]}
          >
            <p className="p-4">
              Once you have registered and selected a plan, you will be
              onboarded to our seller dashboard and provided with training. Then
              you can start selling your products to our growing customer base.
            </p>
          </Accordion>

          <Accordion
            title="What are the delivery options available on Arktastic?"
            colors={["bg-[#e9efed]", "bg-[#f3f7f6]"]}
          >
            <p className="p-4">
              At Arktastic, we offer several delivery options to ensure that our
              customers receive their orders in a timely and convenient manner.
              We accept payments via Stripe, Afterpay, Humm, Zip, and WeChat
              Pay. Additionally, we provide local internal delivery services to
              our customers. With these options, we strive to offer flexibility
              and convenience to meet our customers' diverse needs.
            </p>
          </Accordion>

          <Accordion
            title="Shipping Requirements?"
            colors={["bg-[#e9efed]", "bg-[#f3f7f6]"]}
          >
            <p className="p-4">
              Arktastic strives to provide a seamless and efficient shipping
              experience for our customers. We aim to accept and process orders
              as quickly as possible. Our minimum delivery period may vary
              depending on the product the customer chooses. And the shipping
              option selected. We use high-quality packaging materials which
              cover a sustainable approach to ensure that all items are
              protected during transit and arrive in excellent condition. For
              our shipping labels, we use Australia Post's standard labels to
              ensure accuracy and consistency in the delivery process.
            </p>
          </Accordion>

          <Accordion
            title="What is the Vendor Support System on Arktastic?"
            colors={["bg-[#e9efed]", "bg-[#f3f7f6]"]}
          >
            <p className="p-4">
              At Arktastic, we understand the importance of providing our
              vendors with the support they need to succeed. To that end, we
              offer a comprehensive vendor support system that includes a chat
              system where our dedicated support team is always available to
              help. Whether vendors need assistance with managing their
              products, fulfilling orders, or navigating the platform, our team
              is committed to providing timely and effective support to ensure a
              smooth and successful experience. In addition to our chat system,
              vendors can also email us at support@arktastic.com for any
              inquiries or concerns they may have.
            </p>
          </Accordion>
        </div>

        <div className="mt-12">
          <div
            className="uppercase ml-2 mb-4 tracking-wider font-semibold text-lg mb"
            colors={["bg-[#f5dde3]", "bg-[#f9eaee]"]}
          >
            Promotion & Advertising FAQs
          </div>

          <Accordion
            title="What are the growth opportunities at Arktastic?"
            colors={["bg-[#f5dde3]", "bg-[#f9eaee]"]}
          >
            <p className="p-4">
              Arktastic provides ample opportunities for growth to our sellers.
              With a strong customer base, sellers can showcase their new
              products and gain exposure through our advertising and marketing
              options. Our marketing system includes creating campaigns
              dedicated to new seller niches. Additionally, our website features
              positive reviews on both Google and Trustpilot, making us a
              trusted platform for buyers and sellers alike. With these
              resources, we are committed to ensuring exponential growth for our
              sellers on Arktastic.
            </p>
          </Accordion>

          <Accordion
            title="What makes a successful promotion?"
            colors={["bg-[#f5dde3]", "bg-[#f9eaee]"]}
          >
            <p className="p-4">
              <ol type="1" className="list-disc list-inside">
                <li className="mb-2">Optimize products.</li>
                <li className="mb-2">
                  Increase inventory levels to accommodate a higher volume of
                  orders.
                </li>
                <li className="mb-2">
                  Offer a "Price drop" to visually call out the discount.
                  Contact your Account Manager to set this up.
                </li>
                <li className="mb-2">
                  Accept and ship orders within 48 hours.
                </li>
                <li className="mb-2">
                  Ensure all customer inquiries are replied to within 48 hours.
                </li>
              </ol>
            </p>
          </Accordion>

          <Accordion
            title="What is Arktastic's offer for new onboard merchants?"
            colors={["bg-[#f5dde3]", "bg-[#f9eaee]"]}
          >
            <p className="p-4">
              <ol type="1" className="list-disc list-inside">
                <li className="mb-2">
                  At Arktastic: establishes the platform's name and identity.
                </li>
                <li className="mb-2">
                  We provide an opportunity for every new onboard merchant to
                  stand out among others: highlights the platform's focus on
                  providing support to new merchants.
                </li>
                <li className="mb-2">
                  By offering the first two months of advertisement on our
                  platform completely free of charge: specifies the offer and
                  incentive for new merchants.
                </li>
                <li className="mb-2">
                  After two months, a subscription fee of $A39 AUD per month
                  will be charged: sets clear expectations for the charges that
                  will be incurred after the initial free period.
                </li>
              </ol>
            </p>
          </Accordion>
        </div>
      </div>
    </div>
  );
};

export default JoinFaq;
