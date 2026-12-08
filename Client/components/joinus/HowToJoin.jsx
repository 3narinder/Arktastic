import { FaCheckCircle, FaCircle } from "react-icons/fa";

const HowToJoin = ({ setActiveTab }) => {
  return (
    <div className="mt-36 ">
      <div className="flex md:flex-row flex-col items-center md:justify-between md:px-16 bg-zinc-100">
        {/* text */}
        <div className="w-full md:text-left text-center md:w-1/2 py-6 md:px-8 px-8">
          <h1 className="text-3xl md:text-5xl font-bold tracking-wide text-zinc-800 md:mb-6 mb-4 uppercase">
            let's get started!
          </h1>
          <p className="text-gray-500 text-base md:text-lg md:mb-8 mb-4 leading-loose tracking-wide">
            Arktastic marketplace offer exceptional customer experience and a
            trusted platform for both seller and customer. We personally curate
            our marketplace to ensure our loyal shoppers het the best online
            experience.
          </p>

          <button
            onClick={() => setActiveTab(4)}
            className="bg-[#fe792c] text-white font-bold py-2 px-4 rounded-2xl"
          >
            Click Here
          </button>
        </div>

        {/* image */}
        <div className="w-full md:w-2/5 md:h-2/5 md:p-6 pb-6 px-4">
          <img
            className="w-full md:h-auto"
            src="/assets/joinus/howTo(2).png"
            alt="Hero"
          />
        </div>
      </div>

      <div className="md:my-12 my-8">
        <div className="">
          <div className="md:text-center uppercase md:text-3xl text-2xl md:px-0 px-8 font-bold text-zinc-800 tracking-wider">
            our application process
          </div>

          {/* <p className="text-gray-700 md:text-center text-base mt-4 md:px-0 px-8 tracking-wide">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Beatae
            magnam architecto molestiae atque omnis quis recusandae
          </p> */}
        </div>

        {/* timeline */}
        <div className="md:block hidden mt-28 relative px-36">
          <div className=" bg-zinc-400 rounded-full absolute p-1 left-1/2 -top-8 transform -translate-x-1/2 text-white text-xs"></div>

          {/* application form */}
          <div class="flex justify-center items-center">
            <div class="w-1/2 flex items-center relative ">
              <div className="px-16">
                <div class="mb-2 font-base capitalize tracking-wider text-xl">
                  Application form
                </div>
                <div className="text-sm">
                  Fill out the application form with information about your
                  business and the products or services you plan to sell.
                </div>
              </div>

              <div className="absolute bg-zinc-400 h-0.5 w-6 right-6 bottom-8"></div>
            </div>

            <div class="relative">
              <div class="absolute h-12 bg-zinc-500 w-0.5 -inset-y-16 left-1/2 transform -translate-x-1/2"></div>

              <div className="absolute bg-black rounded-full px-3.5 py-2 -top-3 -right-4 text-white text-xs">
                1
              </div>

              <div class="absolute h-24 bg-zinc-500 w-0.5 inset-y-6 left-1/2 transform -translate-x-1/2"></div>
            </div>

            <div class="w-1/2 pl-12">
              <div class="h-20 w-20">
                <img src="/assets/joinus/icon- 1.png" alt="Icon" />
              </div>
            </div>
          </div>

          {/* review */}
          <div class="flex justify-center items-center mt-24">
            <div className="w-1/2 flex align-middle justify-end">
              <div class="h-20 w-20 text-end mr-20">
                <img
                  class="text-right"
                  src="/assets/joinus/icon- 2.png"
                  alt="Icon"
                />
              </div>
            </div>

            <div class="relative">
              <div class="absolute h-10 bg-zinc-500 w-0.5 -inset-y-14 left-1/2 transform -translate-x-1/2"></div>

              <div className="absolute bg-black rounded-full px-3.5 py-2 -top-3 -right-4 text-white text-xs">
                2
              </div>

              <div class="absolute h-20 bg-zinc-500 w-0.5 inset-y-6 left-1/2 transform -translate-x-1/2"></div>
            </div>

            <div class="w-1/2 flex items-center relative">
              <div className="absolute bg-zinc-400 h-0.5 w-6 left-6 bottom-6"></div>

              <div className="pl-16">
                <div class="mb-2 font-base capitalize tracking-wider text-xl">
                  review(approval)
                </div>
                <div className="text-sm">
                  Our team will review your application to determine if you meet
                  our eligibility criteria.
                </div>
              </div>
            </div>
          </div>

          {/* on board*/}
          <div class="flex justify-center items-center mt-24">
            <div class="w-1/2 flex items-center relative ">
              <div className="px-16">
                <div class="mb-2 font-base capitalize tracking-wider text-xl">
                  onBoard
                </div>
                <div className="text-sm">
                  If your application is approved, you will be onboarded onto
                  our platform.
                </div>
              </div>

              <div className="absolute bg-zinc-400 h-0.5 w-6 right-6 bottom-6"></div>
            </div>

            <div class="relative">
              <div class="absolute h-16 bg-zinc-500 w-0.5 -inset-y-20 left-1/2 transform -translate-x-1/2"></div>

              <div className="absolute bg-black rounded-full px-3.5 py-2 -top-3 -right-4 text-white text-xs">
                3
              </div>

              <div class="absolute h-16 bg-zinc-500 w-0.5 inset-y-6 left-1/2 transform -translate-x-1/2"></div>
            </div>

            <div class="w-1/2 pl-12">
              <div class="h-20 w-20">
                <img src="/assets/joinus/icon- -3.png" alt="Icon" />
              </div>
            </div>
          </div>

          {/* Store creation*/}
          <div class="flex justify-center items-center mt-24">
            <div className="w-1/2 flex align-middle justify-end">
              <div class="h-20 w-20 text-end mr-16">
                <img
                  class="text-right"
                  src="/assets/joinus/icon- 4.png"
                  alt="Icon"
                />
              </div>
            </div>

            <div class="relative">
              <div class="absolute h-20 bg-zinc-500 w-0.5 -inset-y-24 left-1/2 transform -translate-x-1/2"></div>

              <div className="absolute bg-black rounded-full px-3.5 py-2 -top-3 -right-4 text-white text-xs">
                4
              </div>

              <div class="absolute h-16 bg-zinc-500 w-0.5 inset-y-6 left-1/2 transform -translate-x-1/2"></div>
            </div>

            <div class="w-1/2 flex items-center relative">
              <div className="absolute bg-zinc-400 h-0.5 w-6 left-6 bottom-8"></div>

              <div className="pl-16">
                <div class="mb-2 font-base capitalize tracking-wider text-xl">
                  store creation
                </div>
                <div className="text-sm">
                  Our team will work with you to create a store on our website,
                  gathering all the necessary information about your products,
                  web platform, API, or CSV.
                </div>
              </div>
            </div>
          </div>

          {/* Go live*/}
          <div class="flex justify-center items-center mt-24">
            <div class="w-1/2 flex items-center relative ">
              <div className="px-16">
                <div class="mb-2 font-base capitalize tracking-wider text-xl">
                  go live
                </div>
                <div className="text-sm">
                  After the store is created, your products will go live on our
                  website, where customers can purchase them.
                </div>
              </div>

              <div className="absolute bg-zinc-400 h-0.5 w-6 right-6 bottom-8"></div>
            </div>

            <div class="relative">
              <div class="absolute h-20 bg-zinc-500 w-0.5 -inset-y-24 left-1/2 transform -translate-x-1/2"></div>

              <div className="absolute bg-black rounded-full px-3.5 py-2 -top-3 -right-4 text-white text-xs">
                5
              </div>

              <div class="absolute h-16 bg-zinc-500 w-0.5 inset-y-6 left-1/2 transform -translate-x-1/2"></div>
            </div>

            <div class="w-1/2 pl-12">
              <div class="h-20 w-20">
                <img src="/assets/joinus/icon- 5.png" alt="Icon" />
              </div>
            </div>
          </div>

          {/* Store creation*/}
          <div class="flex justify-center items-center my-24">
            <div className="w-1/2 flex align-middle justify-end">
              <div class="h-20 w-20 text-end mr-16">
                <img
                  class="text-right"
                  src="/assets/joinus/icon- 6.png"
                  alt="Icon"
                />
              </div>
            </div>

            <div class="relative">
              <div class="absolute h-20 bg-zinc-500 w-0.5 -inset-y-24 left-1/2 transform -translate-x-1/2"></div>

              <div className="absolute bg-black rounded-full px-3.5 py-2 -top-3 -right-4 text-white text-xs">
                6
              </div>

              <div class="absolute h-10 bg-zinc-500 w-0.5 inset-y-6 left-1/2 transform -translate-x-1/2"></div>
            </div>

            <div class="w-1/2 flex items-center relative">
              <div className="absolute bg-zinc-400 h-0.5 w-6 left-6 bottom-8"></div>

              <div className="pl-16">
                <div class="mb-2 font-base capitalize tracking-wider text-xl">
                  Ship order
                </div>
                <div className="text-sm">
                  Once an order is received, we will ship the product to the
                  customer according to the shipping details provided during the
                  application process.
                </div>
              </div>
            </div>
          </div>

          <div className=" bg-zinc-400 rounded-full absolute p-1 left-1/2 -bottom-8 transform -translate-x-1/2 text-white text-xs"></div>
        </div>

        {/* mobile timeline */}
        <div className="block md:hidden mt-16 pl-6 pr-4">
          <div className="relative">
            {/* dots */}
            <div className=" bg-zinc-600 rounded-full absolute p-[4px] left-[1px] -top-[24px] transform -translate-x-1/2 text-white text-xs"></div>

            {/* vertical line */}
            <div class="absolute h-full bg-zinc-500 w-0.5 -inset-y-4"></div>

            {/* 1 */}
            <div class="flex relative justify-center items-top ml-6">
              {/* --line */}
              <div className="absolute bg-zinc-400 h-0.5 w-4  -left-2 top-10"></div>

              {/* number */}
              <div className="absolute bg-black rounded-full px-2.5 py-1.5 top-7 -left-9 text-white text-xxs">
                1
              </div>

              {/* image */}
              <div class="ml-1">
                <div class="h-16 w-16">
                  <img src="/assets/joinus/icon- 1.png" alt="Icon" />
                </div>
              </div>

              {/* content */}
              <div className="pl-4 pr-2">
                <div class="mb-2 font-base capitalize tracking-wider text-xl">
                  Application form
                </div>
                <div className="text-sm">
                  Fill out the application form with information about your
                  business and the products or services you plan to sell.
                </div>
              </div>
            </div>
            {/* review(approval)*/}
            <div class="flex justify-center relative items-top ml-6 mt-8">
              {/* --line */}
              <div className="absolute bg-zinc-400 h-0.5 w-4 -left-2 top-10"></div>

              {/* number */}
              <div className="absolute bg-black rounded-full px-2.5 py-1.5 top-7 -left-9 text-white text-xxs">
                2
              </div>

              {/* image */}
              <div class="ml-1">
                <div class="h-16 w-16">
                  <img src="/assets/joinus/icon- 2.png" alt="Icon" />
                </div>
              </div>

              {/* content */}
              <div className="pl-4 pr-2">
                <div class="mb-2 font-base capitalize tracking-wider text-xl">
                  review(approval)
                </div>
                <div className="text-sm">
                  Our team will review your application to determine if you meet
                  our eligibility criteria.
                </div>
              </div>
            </div>
            {/* 3 */}
            <div class="flex justify-start relative items-top ml-6 mt-8">
              {/* --line */}
              <div className="absolute bg-zinc-400 h-0.5 w-4 -left-2 top-10"></div>

              {/* number */}
              <div className="absolute bg-black rounded-full px-2.5 py-1.5 top-7 -left-9 text-white text-xxs">
                3
              </div>

              {/* image */}
              <div class="ml-1">
                <div class="h-16 w-16">
                  <img src="/assets/joinus/icon- -3.png" alt="Icon" />
                </div>
              </div>

              {/* content */}
              <div className="pl-4 pr-2">
                <div class="mb-2 font-base capitalize tracking-wider text-xl">
                  Onboard
                </div>
                <div className="text-sm">
                  If your application is approved, you will be onboarded onto
                  our platform.
                </div>
              </div>
            </div>
            {/* 4 */}
            <div class="flex justify-center relative items-top ml-6 mt-8">
              {/* --line */}
              <div className="absolute bg-zinc-400 h-0.5 w-4  -left-2 top-10"></div>

              {/* number */}
              <div className="absolute bg-black rounded-full px-2.5 py-1.5 top-7 -left-9 text-white text-xxs">
                4
              </div>

              {/* image */}
              <div class="ml-2">
                <div class="h-16 w-16">
                  <img src="/assets/joinus/icon- 4.png" alt="Icon" />
                </div>
              </div>

              {/* content */}
              <div className="pl-2 pr-2">
                <div class="mb-2 font-base capitalize tracking-wider text-xl">
                  Store creation
                </div>
                <div className="text-sm">
                  Our team will work with you to create a store on our website,
                  gathering all the necessary information about your products,
                  web platform, API, or CSV.
                </div>
              </div>
            </div>
            {/* 5 */}
            <div class="flex justify-center relative items-top ml-6 mt-8">
              {/* --line */}
              <div className="absolute bg-zinc-400 h-0.5 w-4  -left-2 top-10"></div>

              {/* number */}
              <div className="absolute bg-black rounded-full px-2.5 py-1.5 top-7 -left-9 text-white text-xxs">
                5
              </div>

              {/* image */}
              <div class="ml-1">
                <div class="h-16 w-16">
                  <img src="/assets/joinus/icon- 5.png" alt="Icon" />
                </div>
              </div>

              {/* content */}
              <div className="pl-4 pr-2">
                <div class="mb-2 font-base capitalize tracking-wider text-xl">
                  Go live
                </div>
                <div className="text-sm">
                  After the store is created, your products will go live on our
                  website, where customers can purchase them.
                </div>
              </div>
            </div>
            {/* 6 */}
            <div class="flex justify-center relative items-top ml-6 mt-8">
              {/* --line */}
              <div className="absolute bg-zinc-400 h-0.5 w-4  -left-2 top-10"></div>

              {/* number */}
              <div className="absolute bg-black rounded-full px-2.5 py-1.5 top-7 -left-9 text-white text-xxs">
                6
              </div>

              {/* image */}
              <div class="ml-1">
                <div class="h-16 w-16">
                  <img src="/assets/joinus/icon- 6.png" alt="Icon" />
                </div>
              </div>

              {/* content */}
              <div className="pl-4 pr-2">
                <div class="mb-2 font-base capitalize tracking-wider text-xl">
                  Ship order
                </div>
                <div className="text-sm">
                  Once an order is received, we will ship the product to the
                  customer according to the shipping details provided during the
                  application process.
                </div>
              </div>
            </div>

            <div className=" bg-zinc-600 rounded-full absolute p-[4px] left-[1px] bottom-[16px] transform -translate-x-1/2 text-white text-xs"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HowToJoin;
