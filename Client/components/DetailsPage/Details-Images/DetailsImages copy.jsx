const DetailsImages = ({ singleProduct, useState, setimages, openLightbox }) => {
  const [imageIndex, setimageIndex] = useState(0);
  return (
    <div className="flex flex-col mb-6 md:mb-0">
      <div className="mb-1">
        <img
          src={singleProduct.images[imageIndex] && singleProduct.images[imageIndex].url}
          alt={singleProduct.name}
          width="500"
          height="500"
          priority="true"
          onClick={() => openLightbox(imageIndex)}
        />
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
      <div className="flex flex-wrap">
        {singleProduct?.images.length > 1 &&
          singleProduct?.images.map(function (object, i) {
            return (
              <div
                className={`mr-1 mb-1 ${
                  i === imageIndex && "border-b-2 border-gray-400 filter	brightness-90"
                }`}
                key={i}
              >
                <img
                  src={singleProduct.images[i] && singleProduct.images[i].url}
                  quality="60"
                  className="h-16 md:h-20 "
                  alt={singleProduct.name}
                  priority="true"
                  onMouseEnter={() => setimageIndex(i)}
                />
              </div>
            );
          })}
      </div>
    </div>
  );
};

export default DetailsImages;
