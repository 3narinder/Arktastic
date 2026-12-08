import { useState } from "react";
import { accessoriesDescriptionTemplate, defaultDescriptionTemplate } from "../templates";
import { HiMinus, HiPlus } from "react-icons/hi";
const DetailsDescription = ({ profile, singleProduct }) => {
  const [accordionPanel, setaccordionPanel] = useState("detail");
  const [faq, setfaq] = useState("genuine");

  // TODO-
  // accessories - details and specs in block form
  // health-and-beauty / else - tabs form

  const renderHandler = () => {
    //dynamic Load when in case
    switch (singleProduct?.department) {
      case "ACCESSORIES":
        return accessoriesDescriptionTemplate(
          singleProduct,
          accordionPanel,
          setaccordionPanel,
          profile
        );

      case "BEAUTY":
        return defaultDescriptionTemplate(
          singleProduct,
          accordionPanel,
          setaccordionPanel,
          profile
        );

      default:
        return defaultDescriptionTemplate(
          singleProduct,
          accordionPanel,
          setaccordionPanel,
          profile
        );
    }
  };
  return (
    <div className="mt-4 md:mt-12 mb-9 no-tap">
      <div className="mb-8">{renderHandler()}</div>

      {/* FAQ */}
      <div className="border-t border-solid border-gray-100 py-4">
        <h4 className="font-semibold my-6">Frequently Asked Questions</h4>

        <div
          onClick={() => setfaq("genuine")}
          className="border border-solid border-gray-100 py-4 px-1.5 md:px-3 rounded cursor-pointer mb-4"
        >
          <div className="font-sans cursor-pointer relative">
            <div className="cursor-pointer">Is this product genuine?</div>
            <span className="absolute right-2 top-1/2 transform -translate-x-1/2 -translate-y-1/2">
              {faq === "genuine" ? <HiMinus /> : <HiPlus />}
            </span>
          </div>
          <div
            className={`text-zinc-700 font-serif text-base font-normal tracking-wider py-4  ${
              faq == "genuine" ? "block" : "hidden"
            }`}
          >
            Yes! This product is coming from an authorized seller verified by the arktastic team, it
            is 100% genuine. Still have doubts? chat with us from Floating <b>i</b> on right bottom.
          </div>
        </div>
        <div
          onClick={() => setfaq("pro")}
          className="border border-solid border-gray-100 py-4 px-1.5 md:px-3 rounded cursor-pointer mb-4"
        >
          <div className="font-sans cursor-pointer relative">
            <div className="cursor-pointer">Why are prices lower from the market ?</div>
            <span className="absolute right-2 top-1/2 transform -translate-x-1/2 -translate-y-1/2">
              {faq === "pro" ? <HiMinus /> : <HiPlus />}
            </span>
          </div>
          <div
            className={`text-zinc-700 font-serif text-base font-normal tracking-wider py-4 ${
              faq == "pro" ? "block" : "hidden"
            }`}
          >
            We ship products directly from the seller to you by streamlining the supply chain, our
            mission is to provide the best product at affordable prices to you.
          </div>
        </div>
        <div
          onClick={() => setfaq("pro2")}
          className="border border-solid border-gray-100 py-4 px-1.5 md:px-3 rounded cursor-pointer mb-4"
        >
          <div className="font-sans cursor-pointer relative">
            <div className="cursor-pointer">What if my product is defective ?</div>
            <span className="absolute right-2 top-1/2 transform -translate-x-1/2 -translate-y-1/2">
              {faq === "pro2" ? <HiMinus /> : <HiPlus />}
            </span>
          </div>

          <div
            className={`text-zinc-700 font-serif text-base font-normal tracking-wider py-4 ${
              faq == "pro2" ? "block" : "hidden"
            }`}
          >
            We ensure that you get the right product, in case you receive a defective product you
            can return back to us, for more information check out our&nbsp;
            <a href="/explore/returns" className="text-blue-500 underline">
              return policy.
            </a>
          </div>
        </div>
        <div
          onClick={() => setfaq("pro3")}
          className="border border-solid border-gray-100 py-4 px-1.5 md:px-3 rounded cursor-pointer mb-4"
        >
          <div className="font-sans cursor-pointer relative">
            <div className="cursor-pointer">What Payment Methods Do You Accept?</div>
            <span className="absolute right-2 top-1/2 transform -translate-x-1/2 -translate-y-1/2">
              {faq === "pro3" ? <HiMinus /> : <HiPlus />}
            </span>
          </div>

          <div
            className={`text-zinc-700 font-serif text-base font-normal tracking-wider py-4 ${
              faq == "pro3" ? "block" : "hidden"
            }`}
          >
            Yes, we have several payment options like HUMM, AFTERPAY, ZIP, WECHAT, ALIPAY,
            Debit/Credit card.
          </div>
        </div>
        <div
          onClick={() => setfaq("pro4")}
          className="border border-solid border-gray-100 py-4 px-1.5 md:px-3 rounded cursor-pointer mb-4"
        >
          <div className="font-sans cursor-pointer relative">
            <div className="cursor-pointer">How can I track my order ?</div>
            <span className="absolute right-2 top-1/2 transform -translate-x-1/2 -translate-y-1/2">
              {faq === "pro4" ? <HiMinus /> : <HiPlus />}
            </span>
          </div>

          <div
            className={`text-zinc-700 font-serif text-base font-normal tracking-wider py-4 ${
              faq == "pro4" ? "block" : "hidden"
            }`}
          >
            Once your purchase is completed you will receive a tracking link via email & you can
            track it from your 'orders page' as well.
          </div>
        </div>
      </div>
      <hr className="my-5" />
    </div>
  );
};

export default DetailsDescription;
