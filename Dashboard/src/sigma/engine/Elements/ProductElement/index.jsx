import axios from "axios";
import { useEffect, useState } from "react";
import { BACK_URI } from "../../../../config/keys";
import Card from "../../Layout/Card";
import { Swiper, SwiperSlide } from "swiper/react";
import SwiperCore, { Navigation, Autoplay } from "swiper";

import "swiper/css";
import "swiper/css/navigation";

import { BiChevronRight, BiChevronLeft } from "react-icons/bi";
import isEmpty from "lodash/isEmpty";
const ProductElement = ({ element }) => {
  SwiperCore.use([Navigation, Autoplay]);

  const [products, setproducts] = useState([]);

  const fetchProducts = async () => {
    let { data } = await axios.get(
      `${BACK_URI}/product/search/search${parseQuery(element.content.query)}&pagesize=${
        Number(element.settings.rows) * Number(element.settings.columns)
      }`
    );
    setproducts(data.products);
  };

  useEffect(() => {
    console.log("re-rendered Products Element");
    fetchProducts();
  }, [element.content]);

  const parseQuery = (query) => {
    let output = "";
    Object.keys(query).forEach((key) => {
      if (query[key]?.value && query[key]?.value?.length > 0) {
        if (output.length === 0) {
          output += "?" + key + "=" + query[key].value;
        } else {
          output += "&" + key + "=" + query[key].value;
        }
      }
    });

    return output;
  };
  const parseColumnClasses = (cols) => {
    switch (cols) {
      case "4":
        return "w-1/2 lg:w-3/12 md:w-4/12";
      case "3":
        return "w-1/2 lg:w-4/12 md:w-4/12";
      case "2":
        return "w-1/2 lg:w-6/12 md:w-4/12";
      case "6":
        return "w-1/2 lg:w-2/12 md:w-4/12";

      default:
        return "w-1/2 lg:w-3/12 md:w-4/12";
    }
  };

  return (
    <>
      {element.settings.type == "normal" ? (
        <div
          style={{ ...element.styling.div }}
          className={`flex flex-row ${!products && products?.length === 0 ? "" : "flex-wrap"}`}
        >
          {isEmpty(products) ? (
            <div className="py-12 text-center w-full ">No Products Found</div>
          ) : (
            products &&
            products?.map((singleProduct) => (
              <div
                key={singleProduct._id}
                className={`${parseColumnClasses(element.settings.columns)} px-1 card-spacing`}
              >
                <Card singleProduct={singleProduct} key={singleProduct._id} />
              </div>
            ))
          )}
        </div>
      ) : (
        <div style={{ ...element.styling.div }} className={`relative w-full`}>
          <Swiper
            slidesPerView={element.settings.columns}
            // slidesPerGroup={4}
            style={{ padding: 0 }}
            spaceBetween={0}
            autoplay={true}
            breakpoints={{
              0: {
                slidesPerView: 2,
              },
              1024: {
                slidesPerView: element.settings.columns - 1,
              },

              1366: {
                slidesPerView: element.settings.columns,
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
            {products?.map((singleProduct) => (
              <SwiperSlide className="px-1" key={singleProduct._id}>
                <Card singleProduct={singleProduct} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      )}
    </>
  );
};

export default ProductElement;
