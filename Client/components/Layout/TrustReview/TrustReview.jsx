import { MdArrowBackIosNew, MdArrowForwardIos } from "react-icons/md";
import Image from "next/image";

const Trustreview = () => {
  const scrollLeft = () => {
    document.getElementById("review-box").scrollLeft += 210;
  };
  const scrollRight = () => {
    document.getElementById("review-box").scrollLeft -= 210;
  };
  return (
    <div className="py-7">
      <div className="grid grid-cols-1 md:grid-cols-4 ">
        <div className=" col-span-1 flex flex-col items-center justify-center">
          <h1 className="uppercase font-medium mb-2 md:mb-4 md:text-lg ">excellent</h1>

          <Image
            height={23}
            width={150}
            src="/assets/svg/stars.png"
            objectFit="contain"
            quality={98}
            alt="truststars"
          />

          <h3 className="mt-2 capitalize font-normal">based on our customer reviews</h3>
          <h4 className="text-zinc-500 my-2 md:text-base text-sm md:text-base capitalize text-center">
            see some of our happy customer reviews here
          </h4>
          <Image
            src="/assets/trustpilot.png"
            alt="trustpilot"
            height={30}
            width={90}
            objectFit="contain"
            quality={98}
            className="h-6 md:h-7  object-center mx-auto"
          />
          <a
            target="_blank"
            rel="noreferrer"
            href="https://www.trustpilot.com/review/arktastic.com"
            className="underline mx-auto text-green-500 capitalize mt-3 font-medium"
          >
            see all reviews
          </a>
        </div>
        <div className="px-4 md:col-span-3 md:relative md:px-9">
          <MdArrowBackIosNew
            size={22}
            className="hidden md:block cursor-pointer absolute -top-2 left-0  h-full text-zinc-500"
            onClick={scrollRight}
          />
          <MdArrowForwardIos
            size={22}
            className="hidden md:block cursor-pointer absolute -top-2 right-0  h-full text-zinc-500"
            onClick={scrollLeft}
          />
          <div id="review-box" className=" flex flex-row overflow-x-scroll md:overflow-x-hidden">
            <div className=" mr-6 pt-8">
              <div className="flex items-start justify-between">
                <Image
                  height={18}
                  width={90}
                  src="/assets/svg/stars.png"
                  objectFit="contain"
                  quality={98}
                  quality="90"
                  alt="truststars"
                />{" "}
                <p className="text-zinc-500 uppercase text-xxs "> Dec 22, 2021</p>
              </div>
              <h3 className="mt-4 capitalize mb-2 font-normal">
                Most amazing and personal service
              </h3>
              <h4 className=" capitalize w-72 md:w-80 text-zinc-500 md:text-base text-sm">
                Most amazing and personal service. Ordered items 20th Dec We got randomly selected
                for flash delivery and our items arrived the next day with a hand written card and a
                Christmas gift! They'd forgotten one item that wasn't urgent at all but despite
                advising this they sincerely apologised and it arrived the next day and all this
                Christmas week. Honestly never had better service and telling everyone about them.
              </h4>
              <p className="text-zinc-500 uppercase text-xxs mt-5"> lghollier</p>
            </div>
            <div className=" mr-6 pt-8">
              <div className="flex items-start justify-between">
                <Image
                  height={18}
                  width={90}
                  src="/assets/svg/stars.png"
                  objectFit="contain"
                  quality={98}
                  quality="90"
                  alt="truststars"
                />{" "}
                <p className="text-zinc-500 uppercase text-xxs "> Dec 9, 2021</p>
              </div>
              <h3 className="mt-4 capitalize mb-2 font-normal">Friendly people</h3>
              <h4 className=" capitalize w-72 md:w-80 text-zinc-500 md:text-base text-sm">
                Great range of products! Their customer service members are very friendly and got
                back to me quick as. Would recommend 😁 Its my fav place to buy my beauty products
                now
              </h4>
              <p className="text-zinc-500 uppercase text-xxs mt-5"> Rebecca Anne</p>
            </div>

            <div className=" mr-6 pt-8">
              <div className="flex items-start justify-between">
                <Image
                  height={18}
                  width={90}
                  src="/assets/svg/stars.png"
                  objectFit="contain"
                  quality={98}
                  quality="90"
                  alt="truststars"
                />{" "}
                <p className="text-zinc-500 uppercase text-xxs ">Dec 7, 2021</p>
              </div>
              <h3 className="mt-4 capitalize mb-2 font-normal">Satisfied customer</h3>
              <h4 className=" capitalize w-72 md:w-80 text-zinc-500 md:text-base text-sm">
                I discovered your online shop during Black Friday sale. Website is easy to use, you
                have the items that I want at a good price. Delivery was quick and I received full
                size cream as gifts. Very happy, definitely will use again. Thank you.
              </h4>
              <p className="text-zinc-500 uppercase text-xxs mt-5"> feinick</p>
            </div>

            <div className=" mr-6 pt-8">
              <div className="flex items-start justify-between">
                <Image
                  height={18}
                  width={90}
                  src="/assets/svg/stars.png"
                  objectFit="contain"
                  quality={98}
                  quality="90"
                  alt="truststars"
                />{" "}
                <p className="text-zinc-500 uppercase text-xxs ">Dec 5, 2021</p>
              </div>
              <h3 className="mt-4 capitalize mb-2 font-normal">Excellent customer service</h3>
              <h4 className=" capitalize w-72 md:w-80 text-zinc-500 md:text-base text-sm">
                Excellent customer service. Genuine products. Competitive prices, and very fast
                delivery. Highly recommended.
              </h4>
              <p className="text-zinc-500 uppercase text-xxs mt-5"> Prabjot Singh</p>
            </div>

            <div className=" mr-6 pt-8">
              <div className="flex items-start justify-between">
                <Image
                  height={18}
                  width={90}
                  src="/assets/svg/stars.png"
                  objectFit="contain"
                  quality={98}
                  quality="90"
                  alt="truststars"
                />{" "}
                <p className="text-zinc-500 uppercase text-xxs ">Nov 30, 2021</p>
              </div>
              <h3 className="mt-4 capitalize mb-2 font-normal">Fantastic service!!</h3>
              <h4 className=" capitalize w-72 md:w-80 text-zinc-500 md:text-base text-sm">
                Fantastic service and customer services. Ahbi was always keeping me updated with my
                purchase Tissot automatic memes watch. The watch looks beautiful. Thank you and see
                you again in future.
              </h4>
              <p className="text-zinc-500 uppercase text-xxs mt-5">mark.cirignano</p>
            </div>

            {/* <div className=" mr-6 pt-8">
              <div className="flex items-start justify-between">
                <Image
                  height={18}
                  width={90}
                  src="/assets/svg/stars.png"
                  objectFit="contain"
                  quality={98}
                  quality="90"
                  alt="truststars"
                />{" "}
                <p className="text-zinc-500 uppercase text-xxs ">Nov 25, 2021</p>
              </div>
              <h3 className="mt-4 capitalize mb-2 font-normal">
                Order was late because of covid delays …
              </h3>
              <h4 className=" capitalize w-72 md:w-80 text-zinc-500 md:text-base text-sm">
                Order was late because of covid delays ut the customer service was very good and
                delivered ordered with extra goodies. Will buy again.
              </h4>
              <p className="text-zinc-500 uppercase text-xxs mt-5">anam.omar.farooq</p>
            </div> */}

            <div className=" mr-6 pt-8">
              <div className="flex items-start justify-between">
                <Image
                  height={18}
                  width={90}
                  src="/assets/svg/stars.png"
                  objectFit="contain"
                  quality={98}
                  quality="90"
                  alt="truststars"
                />{" "}
                <p className="text-zinc-500 uppercase text-xxs ">Nov 23, 2021</p>
              </div>
              <h3 className="mt-4 capitalize mb-2 font-normal">Quick delivery</h3>
              <h4 className=" capitalize w-72 md:w-80 text-zinc-500 md:text-base text-sm">
                Such quick delivery, I was so impressed. Less wastage in packaging and the quality
                of products were anyways a plus. Love it!
              </h4>
              <p className="text-zinc-500 uppercase text-xxs mt-5">pooja_james</p>
            </div>

            <div className=" mr-6 pt-8">
              <div className="flex items-start justify-between">
                <Image
                  height={18}
                  width={90}
                  src="/assets/svg/stars.png"
                  objectFit="contain"
                  quality={98}
                  quality="90"
                  alt="truststars"
                />{" "}
                <p className="text-zinc-500 uppercase text-xxs ">Nov 2, 2021</p>
              </div>
              <h3 className="mt-4 capitalize mb-2 font-normal">Great Customer Service</h3>
              <h4 className=" capitalize w-72 md:w-80 text-zinc-500 md:text-base text-sm">
                Fantastic team, responding to enquiries even after work hours and provided extremely
                good resolution to issue raised. I will definitely be revisiting for my Korean
                Beauty products again soon.
              </h4>
              <p className="text-zinc-500 uppercase text-xxs mt-5">veracheung</p>
            </div>
            <div className=" mr-6 pt-8">
              <div className="flex items-start justify-between">
                <Image
                  height={18}
                  width={90}
                  src="/assets/svg/stars.png"
                  objectFit="contain"
                  quality={98}
                  quality="90"
                  alt="truststars"
                />{" "}
                <p className="text-zinc-500 uppercase text-xxs "> Oct 24, 2021</p>
              </div>
              <h3 className="mt-4 capitalize mb-2 font-normal">My new favourite!</h3>
              <h4 className=" capitalize w-72 md:w-80 text-zinc-500 md:text-base text-sm">
                Fantastic service! I got my parcel (face products plus extra samples) within 24hrs
                and Rahul (delivery) kindly texted me to let me know once delivery had been
                completed. I'm very impressed with quick delivery, huge range of products and great
                prices, already recommended Arktastic to friends!
              </h4>
              <p className="text-zinc-500 uppercase text-xxs mt-5">nc.granifo</p>
            </div>

            <div className=" mr-6 pt-8">
              <div className="flex items-start justify-between">
                <Image
                  height={18}
                  width={90}
                  src="/assets/svg/stars.png"
                  objectFit="contain"
                  quality={98}
                  quality="90"
                  alt="truststars"
                />{" "}
                <p className="text-zinc-500 uppercase text-xxs "> Oct 29, 2021</p>
              </div>
              <h3 className="mt-4 capitalize mb-2 font-normal">Excellent</h3>
              <h4 className=" capitalize w-72 md:w-80 text-zinc-500 md:text-base text-sm">
                I am very happy with delivery services and my order. Thank you so much 😍
              </h4>
              <p className="text-zinc-500 uppercase text-xxs mt-5">rosesaroza</p>
            </div>
            <div className=" mr-6 pt-8">
              <div className="flex items-start justify-between">
                <Image
                  height={18}
                  width={90}
                  src="/assets/svg/stars.png"
                  objectFit="contain"
                  quality={98}
                  quality="90"
                  alt="truststars"
                />{" "}
                <p className="text-zinc-500 uppercase text-xxs "> Oct 24, 2021</p>
              </div>
              <h3 className="mt-4 capitalize mb-2 font-normal">Excellent service</h3>
              <h4 className=" capitalize w-72 md:w-80 text-zinc-500 md:text-base text-sm">
                Excellent service. Item I ordered, which I am not able to get it in Australia store.
                Also received two face masks as gift in the package. Nice touch 💕
              </h4>
              <p className="text-zinc-500 uppercase text-xxs mt-5">jaijai</p>
            </div>

            <div className=" mr-6 pt-8">
              <div className="flex items-start justify-between">
                <Image
                  height={18}
                  width={90}
                  src="/assets/svg/stars.png"
                  objectFit="contain"
                  quality={98}
                  quality="90"
                  alt="truststars"
                />{" "}
                <p className="text-zinc-500 uppercase text-xxs "> Oct 17, 2021</p>
              </div>
              <h3 className="mt-4 capitalize mb-2 font-normal">
                Great service and genuine products.
              </h3>
              <h4 className=" capitalize w-72 md:w-80 text-zinc-500 md:text-base text-sm">
                Great service and genuine products. Highly recommended
              </h4>
              <p className="text-zinc-500 uppercase text-xxs mt-5">randolph</p>
            </div>

            <div className=" mr-6 pt-8">
              <div className="flex items-start justify-between">
                <Image
                  height={18}
                  width={90}
                  src="/assets/svg/stars.png"
                  objectFit="contain"
                  quality={98}
                  quality="90"
                  alt="truststars"
                />
                <p className="text-zinc-500 uppercase text-xxs ">Nov 16, 2021</p>
              </div>
              <h3 className="mt-4 capitalize mb-2 font-normal">
                Very nice product and service is super
              </h3>
              <h4 className=" capitalize w-72 md:w-80 text-zinc-500 md:text-base text-sm">
                Very nice product and service is super fast so happy with product and service. keep
                it up
              </h4>
              <p className="text-zinc-500 uppercase text-xxs mt-5">vanshmehtab</p>
            </div>

            <div className=" mr-6 pt-8">
              <div className="flex items-start justify-between">
                <Image
                  height={18}
                  width={90}
                  src="/assets/svg/stars.png"
                  objectFit="contain"
                  quality={98}
                  quality="90"
                  alt="truststars"
                />{" "}
                <p className="text-zinc-500 uppercase text-xxs "> Sep 18, 2021</p>
              </div>
              <h3 className="mt-4 capitalize mb-2 font-normal">Genuine products</h3>
              <h4 className=" capitalize w-72 md:w-80 text-zinc-700 md:text-base text-sm">
                Genuine products, fast shipping, 100% recommend
              </h4>
              <p className="text-zinc-500 uppercase text-xxs mt-5">rampaidipally</p>
            </div>

            <div className=" mr-6 pt-8">
              <div className="flex items-start justify-between">
                <Image
                  height={18}
                  width={90}
                  src="/assets/svg/stars.png"
                  objectFit="contain"
                  quality={98}
                  quality="90"
                  alt="truststars"
                />{" "}
                <p className="text-zinc-500 uppercase text-xxs "> Sep 18, 2021</p>
              </div>
              <h3 className="mt-4 capitalize mb-2 font-normal">Trustworthy</h3>
              <h4 className=" capitalize w-72 md:w-80 text-zinc-700 md:text-base text-sm">
                Quick, prompt and trustworthy
              </h4>
              <p className="text-zinc-500 uppercase text-xxs mt-5">alvin.francisco</p>
            </div>
            <div className=" mr-6 pt-8">
              <div className="flex items-start justify-between">
                <Image
                  height={18}
                  width={90}
                  src="/assets/svg/stars.png"
                  objectFit="contain"
                  quality={98}
                  quality="90"
                  alt="truststars"
                />{" "}
                <p className="text-zinc-500 uppercase text-xxs ">Sep 18, 2021</p>
              </div>
              <h3 className="mt-4 capitalize mb-2 font-normal">
                Excellent products at competitive
              </h3>
              <h4 className=" capitalize w-72 md:w-80 text-zinc-500 md:text-base text-sm">
                Excellent products at competitive prices. Efficient delivery. Will purchase from
                here again. Highly recommended.
              </h4>
              <p className="text-zinc-500 uppercase text-xxs mt-5">christina</p>
            </div>
            <div className=" mr-6 pt-8">
              <div className="flex items-start justify-between">
                <Image
                  height={18}
                  width={90}
                  src="/assets/svg/stars.png"
                  objectFit="contain"
                  quality={98}
                  quality="90"
                  alt="truststars"
                />{" "}
                <p className="text-zinc-500 uppercase text-xxs ">Sep 17, 2021</p>
              </div>
              <h3 className="mt-4 capitalize mb-2 font-normal">
                I bought a few perfumes at a great
              </h3>
              <h4 className=" capitalize w-72 md:w-80 text-zinc-500 md:text-base text-sm">
                I bought a few perfumes at a great price quick dispatch and received the package
                quickly easy 5 stars.
              </h4>
              <p className="text-zinc-500 uppercase text-xxs mt-5">tom.gottwein</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Trustreview;
