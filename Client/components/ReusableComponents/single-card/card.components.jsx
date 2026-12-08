// import { addItemWishlist, deleteItemWishlist } from "../../../redux/profile/profile.actions";
import { useDispatch, useSelector } from "react-redux";
import Image from "next/image";
// import { isEmpty } from "../../../helpers/lodash";
// import "animate.css";
import { AiTwotoneHeart, AiOutlineHeart, AiTwotoneStar } from "react-icons/ai";

// import { useState } from "react";
const Card = ({ singleProduct, full }) => {
  const dispatch = useDispatch();
  // const [switchIcon, setSwitchIcon] = useState(false);
  // const auth = useSelector((state) => state.auth);
  // const { customerInfo } = auth;

  // const profileState = useSelector((state) => state.profileState);
  // const { profile } = profileState;

  // const handleWishlist = (id) => {
  //   dispatch(addItemWishlist(id));
  // };
  // const handleRemoveBtn = (id) => {
  //   dispatch(deleteItemWishlist(id));
  // };
  return (
    <div
      className={`w-full cursor-pointer ${
        full ? "mb-2 m-0 border-r border-solid border-gray-100" : "md:mb-8 mb-2"
      }  animate__animated animate__fadeIn`}
    >
      <div className="relative overflow-hidden">
        <div className="absolute top-1 right-1 bg-white rounded-full p-2"></div>
        <a href={`/details/${singleProduct.slug}`}>
          <div className="w-full h-full overflow-hidden cursor-pointer">
            {singleProduct.images[0] && singleProduct.images[0].url && (
              <Image
                src={singleProduct.images[0] && singleProduct.images[0].url}
                alt={singleProduct.name}
                width="350"
                height={
                  singleProduct.brand === "AQUA & ROCK"
                    ? "520"
                    : singleProduct.brand === "KAPRAAHA"
                    ? "570"
                    : singleProduct.brand === "NIGH NIGH"
                    ? "520"
                    : "440"
                }
                // priority="true"
              />
            )}
            {singleProduct?.mrp != singleProduct?.price && (
              <div className="absolute top-2 right-2 whitespace-nowrap bg-off-tag text-white text-xxs md:md:text-sm text-xs h-6 px-1 flex items-center justify-center">
                {Math.round((1 - singleProduct?.price / singleProduct?.mrp) * 100)}% OFF
              </div>
            )}
          </div>
        </a>
        <div className="absolute top-2 left-2 flex-col flex items-start">
          {singleProduct?.rating > 0 && (
            <div className="pl-1 pr-2 py-1 mb-2 whitespace-nowrap flex items-center bg-zinc-100  rounded-full">
              <AiTwotoneStar size={14} className="text-yellow-400 mr-1" />
              <span className="md:text-xs text-xxs"> {singleProduct?.rating.toFixed(1)}</span>
            </div>
          )}
          {/* {!isEmpty(customerInfo) && (
            <div
              className="p-1.5 whitespace-nowrap bg-white rounded-full"
              onClick={() =>
                profile.wishlist?.find((x) => x._id === singleProduct._id)
                  ? handleRemoveBtn(singleProduct._id)
                  : handleWishlist(singleProduct._id)
              }
              onMouseEnter={() => setSwitchIcon(true)}
              onMouseLeave={() => setSwitchIcon(false)}
            >
              <span>
                {profile.wishlist?.find((x) => x._id === singleProduct._id) || switchIcon ? (
                  <AiTwotoneHeart size={17} color="#FF5C58" />
                ) : (
                  <AiOutlineHeart size={17} color="#FF5C58" />
                )}
              </span>
            </div>
          )} */}
        </div>
      </div>
      <div className={`py-1.5 ${full ? "px-1" : "px-0"}`}>
        <div className="flex justify-between items-center mb-1">
          <div className="text-zinc-600 text-xxs">{singleProduct.brand}</div>
          <div className="flex md:text-sm text-xs items-center">
            {singleProduct?.mrp != singleProduct?.price ? (
              <>
                <div className="line-through text-zinc-600">${singleProduct.mrp.toFixed(2)}</div>
                <div className="ml-1 text-red-600">${singleProduct.price.toFixed(2)}</div>
              </>
            ) : (
              <div className="text-zinc-800">${singleProduct.price.toFixed(2)}</div>
            )}
          </div>
        </div>

        <a href={`/details/${singleProduct.slug}`}>
          <h3 className="text-sm leading-5 cursor-pointer text-zinc-800 mb-1">
            {singleProduct.name}
          </h3>
        </a>
        <div className="flex justify-between items-end">
          <div
            style={{
              color: singleProduct?.productTag?.color,
            }}
            className="text-xxs mt-1"
          >
            {singleProduct?.productTag?.name}
          </div>
          <div className="flex justify-between items-center">
            {singleProduct?.productTag?.tagType === "CHECKOUT" &&
              singleProduct?.productTag?.checkoutOff && (
                <div className="text-xxs text-green-600 font-semibold">
                  EXTRA {singleProduct?.productTag?.checkoutOff}% AT CHECKOUT
                </div>
              )}
          </div>
        </div>
      </div>
    </div>
  );
};

// export default Card;
export default Card;
