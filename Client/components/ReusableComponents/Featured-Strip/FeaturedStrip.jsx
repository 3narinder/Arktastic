import {
  MdOutlineLocalShipping,
  MdOutlineCardGiftcard,
  MdSupportAgent,
  MdOutlineSavings,
} from "react-icons/md";

const FeaturedStrip = () => {
  return (
    <div className="flex flex-wrap justify-between items-center w-full py-6">
      <div className="md:w-3/12 w-1/2 mb-2 flex items-center md:justify-center justify-start pl-2 border-r border-solid border-gray-200">
        <div className="text-xl md:w-16 md:h-16 w-12 h-12 flex items-center justify-center rounded-full border border-solid border-gray-200 md:mr-4 mr-2 md:px-0 px-2 hover:border-blue-500 feature-icon">
          <MdOutlineLocalShipping className="text-zinc-700 icon" size={22} />
        </div>
        <div>
          <h3 className="md:md:text-base text-sm md:text-sm text-xs uppercase tracking-wide font-medium">
            Free & Fast shipping
          </h3>
          <p className="text-zinc-500 md:md:text-sm text-xs text-xxs font-light capitalize">
            On orders above $45
          </p>
        </div>
      </div>
      <div className="md:w-3/12 w-1/2 mb-2 flex items-center md:justify-center justify-start pl-2 border-r border-solid border-gray-200">
        <div className="text-xl md:w-16 md:h-16 w-12 h-12 flex items-center justify-center rounded-full border border-solid border-gray-200 md:mr-4 mr-2 md:px-0 px-2 hover:border-blue-500 feature-icon">
          <MdOutlineCardGiftcard className="text-zinc-700 icon" size={22} />
        </div>
        <div>
          {/* Grand Opening Sale Savings Storewide */}
          <h3 className="md:md:text-base text-sm md:text-sm text-xs uppercase tracking-wide font-medium">
            Grand Opening Sale
          </h3>
          <p className="text-zinc-500 md:md:text-sm text-xs text-xxs font-light capitalize">
            Savings Storewide
          </p>
        </div>
      </div>
      <div className="md:w-3/12 w-1/2 mb-2 flex items-center md:justify-center justify-start pl-2 border-r border-solid border-gray-200">
        <div className="text-xl md:w-16 md:h-16 w-12 h-12 flex items-center justify-center rounded-full border border-solid border-gray-200 md:mr-4 mr-2 md:px-0 px-2 hover:border-blue-500 feature-icon">
          <MdSupportAgent className="text-zinc-700 icon" size={22} />
        </div>
        <div>
          <h3 className="md:md:text-base text-sm md:text-sm text-xs uppercase tracking-wide font-medium">
            Arktastic Concierge
          </h3>
          <p className="text-zinc-500 md:md:text-sm text-xs text-xxs font-light capitalize">
            Available on all product pages
          </p>
        </div>
      </div>
      <div className="md:w-3/12 w-1/2 mb-2 flex items-center md:justify-center justify-start pl-2">
        <div className="text-xl md:w-16 md:h-16 w-12 h-12 flex items-center justify-center rounded-full border border-solid border-gray-200 md:mr-4 mr-2 md:px-0 px-2 hover:border-blue-500 feature-icon">
          <MdOutlineSavings className="text-zinc-700 icon" size={22} />
        </div>
        <div>
          <h3 className="md:md:text-base text-sm md:text-sm text-xs uppercase tracking-wide font-medium">
            Verified merchants
          </h3>
          <p className="text-zinc-500 md:md:text-sm text-xs text-xxs font-light capitalize">
            Legit & new products
          </p>
        </div>
      </div>
    </div>
  );
};

export default FeaturedStrip;
