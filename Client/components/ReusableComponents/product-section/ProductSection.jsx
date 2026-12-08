import { useState, useEffect } from "react";
import Link from "next/link";
// import Cardnew from "../single-card/cardnew.component";
import Card from "../single-card/card.components";
import { Swiper, SwiperSlide } from "swiper/react";
import SwiperCore, { Navigation, Autoplay } from "swiper";

SwiperCore.use([Navigation, Autoplay]);
import { CgArrowLongLeft, CgArrowLongRight } from "react-icons/cg";

import axios from "axios";
import { BACK_URI } from "../../../config/keys";
import { FiArrowRight } from "react-icons/fi";
import { productsUrlParser } from "../../../helpers/productsUrlParser";

const ProductSection = ({ col }) => {
  const { collectionId, grid } = col;
  const [products, setproducts] = useState([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const ProductsTitle = () => {
    return (
      <div className="flex items-center justify-between w-full py-2">
        <h3 className="text-lg capitalize text-zinc-900">
          {collectionId?.posterSettings.posterTitle}
        </h3>

        <Link
          href={{
            pathname: collectionId.posterSettings?.targetLocation,
            query: {
              ...collectionId.productFilters,
            },
          }}
          prefetch={false}
        >
          <span className="cursor-pointer flex items-center">
            See all products <FiArrowRight size={12} className="ml-1" />
          </span>
        </Link>
      </div>
    );
  };

  function objectToQueryString(obj) {
    var str = [];
    for (var p in obj)
      if (obj.hasOwnProperty(p)) {
        if (obj[p]) {
          str.push(encodeURIComponent(p) + "=" + encodeURIComponent(obj[p]));
        }
      }
    return str.join("&");
  }

  const fetchProducts = async () => {
    let query = objectToQueryString(collectionId.productFilters);
    let category = productsUrlParser(collectionId.posterSettings?.targetLocation).category;
    let subcategory = productsUrlParser(collectionId.posterSettings?.targetLocation).subcategory;
    let brand = productsUrlParser(collectionId.posterSettings?.targetLocation).brand;
    let department = productsUrlParser(collectionId.posterSettings?.targetLocation).department;

    const { data } = await axios.get(
      `${BACK_URI}/api/product/search/search?pagesize=${
        collectionId.productSettings.useSlider == "YES"
          ? 10
          : collectionId.productSettings.useSlider == "NO" &&
            collectionId.productSettings.useGrid == "1"
          ? 6
          : 12
      }${query ? "&" + query : ""}&${category ? `category=${category}` : ""}${
        subcategory ? `&subcategory=${subcategory}` : ""
      }${brand ? `&brand=${brand}` : ""}${department ? `&department=${department}` : ""}`
    );
    data && setproducts(data.products);
  };

  return (
    <>
      {collectionId.productSettings?.useSlider == "YES" ? (
        <div className={`relative px-1 ${grid}`}>
          {collectionId?.posterSettings?.posterTitle.length > 3 && <ProductsTitle />}
          <Swiper
            slidesPerView={5}
            // slidesPerGroup={4}
            style={{ padding: 0 }}
            spaceBetween={0}
            autoplay={true}
            // navigation
            breakpoints={{
              0: {
                slidesPerView: 2,
              },
              1024: {
                slidesPerView: 3,
              },

              1366: {
                slidesPerView: 5,
              },
              1460: {
                slidesPerView: 6,
              },
              1600: {
                slidesPerView: 8,
              },
            }}
            navigation={{
              nextEl: "#js-next",
              prevEl: "#js-prev",
            }}
          >
            <div className="absolute text-2xl top-1/3 left-0 -translate-y-1/2 w-full z-10 flex justify-between items-center">
              <div
                className="bg-cream border border-solid border-gray-100 p-3 cursor-pointer"
                id="js-prev"
              >
                <CgArrowLongLeft />
              </div>
              <div
                className="bg-cream border border-solid border-gray-100 p-3 cursor-pointer"
                id="js-next"
              >
                <CgArrowLongRight />
              </div>
            </div>
            {products?.map((singleProduct) => (
              <SwiperSlide className="px-0.5" key={singleProduct._id}>
                <Card singleProduct={singleProduct} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      ) : (
        <div className={`px-1 ${grid} flex flex-wrap `}>
          {collectionId?.posterSettings.posterTitle.length > 3 && <ProductsTitle />}

          {products?.map((singleProduct) => (
            <div key={singleProduct._id} className="w-1/2 md:w-2/12">
              <Card singleProduct={singleProduct} full={true} />
            </div>
          ))}
        </div>
      )}
    </>
  );
};

export default ProductSection;
