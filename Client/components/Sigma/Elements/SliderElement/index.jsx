import { Swiper, SwiperSlide } from "swiper/react";
import SwiperCore, { Navigation, Autoplay, Pagination } from "swiper";
import Image from "next/image";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { BiChevronLeft, BiChevronRight } from "react-icons/bi";
import Link from "next/link";

const SliderElement = ({ element }) => {
  SwiperCore.use([Navigation, Pagination, Autoplay]);

  // replace - img with Image tag
  return (
    <div style={{ ...element.styling.div }} className={`relative w-full`}>
      <Swiper
        // slidesPerView={1}
        style={{ padding: 0 }}
        spaceBetween={0}
        slidesPerView="auto"
        // pagination={element.settings.pagination === "ON" ? { clickable: true } : false}
        scrollbar={{ draggable: true }}
        autoplay={true}
        loop={true}
        breakpoints={{
          0: {
            slidesPerView: element.settings.slidesSm,
          },
          720: {
            slidesPerView: element.settings.slidesLg,
          },
          1366: {
            slidesPerView: element.settings.slidesLg,
          },
        }}
        navigation={{
          nextEl: "#js-next",
          prevEl: "#js-prev",
        }}
      >
        <div
          style={{ ...element.styling.arrowsContainer }}
          className="absolute text-2xl -translate-y-1/2 w-full z-10 flex justify-between items-center"
        >
          <div
            style={{ ...element.styling.arrows }}
            className="flex justify-center items-center cursor-pointer"
            id="js-prev"
          >
            <BiChevronLeft />
          </div>
          <div
            style={{ ...element.styling.arrows }}
            className="flex justify-center items-center cursor-pointer"
            id="js-next"
          >
            <BiChevronRight />
          </div>
        </div>
        {element.content.images.length === 0 ? (
          <div className="w-full h-80 bg-zinc-50 flex justify-center items-center">
            <div className="font-light text-lg">Slider</div>
          </div>
        ) : (
          element.content.images?.map((image, i) => (
            <SwiperSlide key={i} className="px-1">
              <div style={{ ...element.styling.main }}>
                <Link href={image?.link || "#!"}>
                  <div className="relative">
                    <Image
                      width={image?.imageSettings.width}
                      height={image?.imageSettings.height}
                      className="overflow-hidden inherit-radius"
                      src={image?.url}
                      alt={image?.alt}
                    />
                  </div>
                </Link>
              </div>
            </SwiperSlide>
          ))
        )}
      </Swiper>
    </div>
  );
};

export default SliderElement;
