import Image from "next/image";
import React from "react";
import { BsChevronLeft, BsChevronRight, BsStarFill } from "react-icons/bs";

import { useState } from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination, Mousewheel, Keyboard } from "swiper";

const Testimony = () => {
  const isMobile = window.innerWidth <= 768;

  const testimonies = [
    {
      id: 1,
      content:
        " At first, i really thought its was just like last May i order some stone bracelet. It didn’t come until now so it’s hard to trust again but i tried your company and you didn’t failed me im so happy there is something in my mailbox. Definitely i will buy again.. thank you so much.",
    },
    {
      id: 2,
      content:
        "I had always have trouble finding korean products all sorts and I found this website I was so blown away how I finally found korean products that ships to Australia perth. I'm couldn't be more happy 😌 ☺️ and the products are welled packed and the website is so easy to use.",
    },
    {
      id: 3,
      content:
        " I bought 3 products by Beauty of Joseon. The Revive Eye Serum Ginseng + Retinal, which was out of stock everywhere else, the Calming Serum Green Tea + Panthenol and the Relief Sun Rice + Probiotics Sun Block SPF 50+. The sunblock is a permanent fixture in my routine. Love them all. Great service by Arktastic. The range of products is excellent. Will purchase again.",
    },
    {
      id: 4,
      content:
        "I have used probiotic serums before and found this brand to be better value. This is my first purchase and after just a few days my skin is super smooth. I'm very impressed. The ingredients are clean and simple without a huge chemical list. Will definitely buy again.",
    },

    {
      id: 5,
      content:
        "Service is too good, products are true to picture and good finally expiry date of product Is like 2026 which good.",
    },

    {
      id: 6,
      content:
        "Great selection, good pricing, fast ordering, payment and delivery despite the delays affecting general online orders. And even though one item was not available straight away, they let me know they were sending the rest now and express-post the one when it was in. They even added a lovely note and added a few extra goodies in for good measure. Will definitely order through them again!",
    },

    {
      id: 7,
      content:
        " I bought 7 products by Beauty of Joseon. The Revive Eye Serum Ginseng + Retinal, which was out of stock everywhere else, the Calming Serum Green Tea + Panthenol and the Relief Sun Rice + Probiotics Sun Block SPF 50+. The sunblock is a permanent fixture in my routine. Love them all. Great service by Arktastic. The range of products is excellent. Will purchase again.",
    },
    // Add more testimonies as needed
  ];

  return (
    <div>
      <section className="my-8 bg-zinc-50 c-container py-8">
        <div className="text-center">
          <h2 className="text-2xl text-center uppercase font-serif mt-6 mb-4 ">
            see what people say about us
          </h2>
        </div>

        {/* testimonies */}

        <Swiper
          cssMode={true}
          style={{ padding: 0 }}
          slidesPerView={isMobile ? 1 : 2}
          spaceBetween={isMobile ? 15 : 20}
          loop={true}
          centeredSlides={true}
          autoplay={{
            delay: 4000,
            disableOnInteraction: false,
          }}
          navigation={false}
          mousewheel={true}
          keyboard={true}
          modules={[Autoplay, Navigation, Pagination, Mousewheel, Keyboard]}
          className="mySwiper"
        >
          {testimonies.map((testimony) => (
            <>
              <SwiperSlide>
                <div className="mx-auto md:h-80 h-54 md:full md:justify-center mb-4">
                  <div className="bg-white h-full flex flex-col justify-between rounded-lg shadow-lg hover:bg-zinc-50 hover:shadow-lg cursor-default transition-all py-10 px-10 text-center">
                    <p className="text-font font-light text-base tracking-wide md:h-54 h-54">
                      {testimony.content}
                    </p>

                    <div className="flex items-center md:mt-0 mt-4 justify-center mx-auto text-center">
                      <BsStarFill color="#f0871f" className="mx-0.5" />
                      <BsStarFill color="#f0871f" className="mx-0.5" />
                      <BsStarFill color="#f0871f" className="mx-0.5" />
                      <BsStarFill color="#f0871f" className="mx-0.5" />
                      <BsStarFill color="#f0871f" className="mx-0.5" />
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            </>
          ))}
        </Swiper>

        {/* <div className="mt-8 flex items-center flex-col md:flex-row">
          <div className="mx-4 md:h-80 h-auto w-full mb-4">
            <div className="bg-white h-full flex flex-col justify-between rounded-lg shadow-lg hover:bg-zinc-50 hover:shadow-lg cursor-default transition-all py-10 px-10 text-center">
              <p className="text-font font-light text-base tracking-wide md:h-54">
                At first, i really thought its was just like last May i order
                some stone bracelet. It didn’t come until now so it’s hard to
                trust again but i tried your company and you didn’t failed me im
                so happy there is something in my mailbox. Definitely i will buy
                again.. thank you so much.
              </p>

              <div className="flex items-center md:mt-0 mt-4 justify-center mx-auto text-center">
                <BsStarFill color="#f0871f" className="mx-0.5" />
                <BsStarFill color="#f0871f" className="mx-0.5" />
                <BsStarFill color="#f0871f" className="mx-0.5" />
                <BsStarFill color="#f0871f" className="mx-0.5" />
                <BsStarFill color="#f0871f" className="mx-0.5" />
              </div>
            </div>
          </div>

          <div className="mx-4 md:h-80 h-auto w-full mb-4">
            <div className="bg-white h-full rounded-lg flex flex-col justify-between shadow-lg hover:bg-zinc-50 hover:shadow-lg cursor-default transition-all py-10 px-10 text-center">
              <p className="text-font font-light text-base tracking-wide md:h-54">
                I had always have trouble finding korean products all sorts and
                I found this website I was so blown away how I finally found
                korean products that ships to Australia perth. I'm couldn't be
                more happy 😌 ☺️ and the products are welled packed and the
                website is so easy to use.
              </p>

              <div className="flex items-center md:mt-0 mt-4 justify-center mx-auto text-center">
                <BsStarFill color="#f0871f" className="mx-0.5" />
                <BsStarFill color="#f0871f" className="mx-0.5" />
                <BsStarFill color="#f0871f" className="mx-0.5" />
                <BsStarFill color="#f0871f" className="mx-0.5" />
                <BsStarFill color="#f0871f" className="mx-0.5" />
              </div>
            </div>
          </div>

          <div className="mx-4 md:h-80 h-auto w-full mb-4">
            <div className="bg-white h-full flex flex-col justify-between rounded-lg shadow-lg hover:bg-zinc-50 hover:shadow-lg cursor-default transition-all py-10 px-10 text-center">
              <p className="text-font font-light text-base tracking-wide md:h-54">
                I bought 3 products by Beauty of Joseon. The Revive Eye Serum
                Ginseng + Retinal, which was out of stock everywhere else, the
                Calming Serum Green Tea + Panthenol and the Relief Sun Rice +
                Probiotics Sun Block SPF 50+. The sunblock is a permanent
                fixture in my routine. Love them all. Great service by
                Arktastic. The range of products is excellent. Will purchase
                again.
              </p>

              <div className="flex items-center md:mt-0 mt-4 justify-center mx-auto text-center">
                <BsStarFill color="#f0871f" className="mx-0.5" />
                <BsStarFill color="#f0871f" className="mx-0.5" />
                <BsStarFill color="#f0871f" className="mx-0.5" />
                <BsStarFill color="#f0871f" className="mx-0.5" />
                <BsStarFill color="#f0871f" className="mx-0.5" />
              </div>
            </div>
          </div>
        </div> */}

        <div className="mx-auto flex items-center justify-center flex-col mt-4">
          <Image
            src="/assets/trustpilot.png"
            alt="trustpilot"
            height={30}
            width={90}
            objectFit="contain"
            quality={98}
            className="h-6 md:h-7  object-center opacity-75"
          />
          <p className="text-zinc-500 mt-3 font-medium">
            TrustScore{" "}
            <span className="text-zinc-700 ">4.8 | 300+ reviews</span>
          </p>
          <a
            target="_blank"
            rel="noreferrer"
            href="https://www.trustpilot.com/review/arktastic.com"
            className="btn bg-green-200 text-green-700 py-4 px-6 mx-auto mt-8 font-bold rounded"
          >
            see all reviews
          </a>
        </div>
      </section>
    </div>
  );
};

export default Testimony;
