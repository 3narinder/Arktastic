import { Swiper, SwiperSlide } from "swiper/react";
import SwiperCore, { Navigation, Autoplay, Pagination } from "swiper";
import { BiChevronRight, BiChevronLeft } from "react-icons/bi";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const SliderElement = ({ element }) => {
  SwiperCore.use([Navigation, Pagination, Autoplay]);

  // replace - img with Image tag
  return (
    <>
      <div style={{ ...element.styling.div }} className={`relative w-full`}>
        <Swiper
          slidesPerView={element.settings.slidesLg}
          style={{ padding: 0 }}
          spaceBetween={0}
          pagination={element.settings.pagination === "ON" ? { clickable: true } : false}
          scrollbar={{ draggable: true }}
          autoplay={true}
          loop={true}
          breakpoints={{
            0: {
              slidesPerView: element.settings.slidesSm,
            },
            1024: {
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
            element.content.images?.map((image) => (
              <SwiperSlide className="px-1" key={image._id}>
                <div style={{ ...element.styling.main }}>
                  <img
                    width="100%"
                    className="overflow-hidden inherit-radius"
                    src={image?.url}
                    alt={image?.alt}
                  />
                </div>
              </SwiperSlide>
            ))
          )}
        </Swiper>
      </div>
    </>
  );
};

export default SliderElement;
