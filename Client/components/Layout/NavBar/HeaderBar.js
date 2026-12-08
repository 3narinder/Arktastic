import { Swiper, SwiperSlide } from "swiper/react";
import SwiperCore, { Autoplay } from "swiper";

SwiperCore.use([Autoplay]);

const HeaderBar = () => {
  return (
    <>
      {/* <div className="fixed md:top-[70px] top-[65px] left-0 right-0 flex h-6 md:h-10 text-xxs md:md:text-base text-sm bg-black text-white font-normal md:font-medium  uppercase">
        <Swiper
          loop={true}
          slidesPerView={1}
          loopedSlides={3}
          style={{ padding: 0 }}
          spaceBetween={0}
          autoplay={true}
          speed={1000}
        >
          <div className="flex items-center justify-between ">
            <SwiperSlide>
              <h4 className="flex md:items-center uppercase whitespace-nowrap font-light justify-center">
                <span className="hidden md:block">
                  enjoy free shipping australia-wide for order above $50 &nbsp;
                  - &nbsp;
                </span>
                <span className="uppercase">
                  free samples with every order!
                </span>
              </h4>
            </SwiperSlide>

            <SwiperSlide>
              <h4 className="flex md:items-center uppercase whitespace-nowrap font-light justify-center">
                <span className="hidden md:block">
                  enjoy free shipping australia-wide for order above $50 &nbsp;
                  - &nbsp;
                </span>
                <span className="uppercase">
                  free samples with every order!
                </span>
              </h4>
            </SwiperSlide>

            <SwiperSlide>
              <h4 className="flex md:items-center uppercase whitespace-nowrap font-light justify-center">
                <span className="hidden md:block">
                  enjoy free shipping australia-wide for order above $50 &nbsp;
                  - &nbsp;
                </span>
                <span className="uppercase">
                  free samples with every order!
                </span>
              </h4>
            </SwiperSlide>
          </div>
        </Swiper>
      </div> */}

      <div className="fixed z-20 md:top-14 top-[60px] left-0 right-0 flex items-center justify-center h-6 md:h-10 text-xxs md:text-base bg-zinc-900 text-white font-light md:font-medium  uppercase">
        <h4 className="flex md:flex-row flex-col items-center justify-center uppercase whitespace-nowrap font-normal">
          <span className="Uppercase tracking-wide">
            Orders Over $A45 Get Free Standard Shipping Australia-Wide &nbsp;
            &nbsp;
          </span>
          <span className="uppercase tracking-wide hidden md:block">
            Free Samples With Every Order!
          </span>
        </h4>
      </div>
    </>
  );
};

export default HeaderBar;
