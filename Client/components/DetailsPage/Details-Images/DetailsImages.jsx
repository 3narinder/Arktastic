import Lightbox from "react-image-lightbox";
import Image from "next/future/image";
const DetailsImages = ({ singleProduct, useState, images }) => {
  const [imageIndex, setimageIndex] = useState(0);
  const [isOpen, setisOpen] = useState(false);
  const [photoIndex, setphotoIndex] = useState(0);

  // Trigger - lightbox
  const openLightbox = (i) => {
    setisOpen(true);
    setphotoIndex(i);
  };

  return (
    <div className="flex md:flex-row flex-col-reverse mb-6 md:mb-0">
      {isOpen && (
        <Lightbox
          mainSrc={images[photoIndex]}
          nextSrc={images[photoIndex + 1]}
          prevSrc={images[photoIndex - 1]}
          onCloseRequest={() => setisOpen(false)}
          onMovePrevRequest={() => setphotoIndex(photoIndex - 1)}
          onMoveNextRequest={() => setphotoIndex(photoIndex + 1)}
        />
      )}
      <div className="flex md:flex-col flex-row md:mt-4">
        {singleProduct?.images.length > 1 &&
          singleProduct?.images.map(function (object, i) {
            return (
              <div
                className={`mr-2.5 md:mt-0 mt-2.5 mb-2.5 w-12 h-auto cursor-pointer ${
                  i === imageIndex && "filter	brightness-90"
                }`}
                key={i}
              >
                <Image
                  src={singleProduct.images[i] && singleProduct.images[i].url}
                  className="w-full h-full"
                  alt={singleProduct.name}
                  width={40}
                  height={70}
                  onMouseEnter={() => setimageIndex(i)}
                />
              </div>
            );
          })}
      </div>
      <div className="relative mx-auto lg:w-11/12 md:w-11/12 w-auto h-full cursor-pointer">
        <img
          className="w-full h-full"
          src={singleProduct.images[imageIndex] && singleProduct.images[imageIndex].url}
          alt={singleProduct.name}
          onClick={() => openLightbox(imageIndex)}
        />
        {singleProduct?.productTag?.name && (
          <h3
            className="absolute top-4 left-4  flex items-center whitespace-nowrap my-1 md:m-0 py-1 px-2 mr-5 uppercase font-bold md:text-sm text-xs md:md:text-base text-sm text-white "
            style={{ backgroundColor: singleProduct?.productTag?.color }}
          >
            {singleProduct?.productTag?.name}
          </h3>
        )}
        {singleProduct.productTag == "NORMAL" && (
          <span
            style={{
              color: "white",
              position: "absolute",
              top: 10,
              right: 10,
              background: "#54bf86",
              fontSize: "14px",
              padding: "1px 6px",
            }}
            className={singleProduct.productTag?.toLowerCase().split(" ").join("-")}
          >
            {singleProduct.productTag == "NORMAL"
              ? ""
              : singleProduct.productTag == "OFF"
              ? singleProduct.discountDisplayLabel
              : singleProduct.productTag}
          </span>
        )}
      </div>
    </div>
  );
};

export default DetailsImages;
