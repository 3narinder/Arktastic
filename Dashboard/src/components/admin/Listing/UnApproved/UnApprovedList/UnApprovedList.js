import React, { useEffect, useState } from "react";
import { FiEye } from "react-icons/fi";

import { useDispatch, useSelector } from "react-redux";
import {
  listUnapprovedProducts,
  // approveProduct,
} from "../../../../../redux/products/productActions";
import Loader from "../../../../Layout/Loader";

const UnApprovedList = () => {
  const [price, setprice] = useState(0);

  // hooks
  const dispatch = useDispatch();
  const productList = useSelector((state) => state.productList);
  const { loading, products, total } = productList;

  const productApprove = useSelector((state) => state.productApprove);
  const { loading: loadingSuccess, success } = productApprove;

  // state
  const [openProduct, setopenProduct] = useState(false);
  const [productDetail, setproductDetail] = useState(false);
  const [imageEnlarge, setimageEnlarge] = useState(null);

  useEffect(() => {
    dispatch(listUnapprovedProducts());
  }, [dispatch, success]);

  // const approveProductHandler = (id) => {
  //   if (price.length > 0) {
  //     dispatch(approveProduct(id, price));
  //   }
  // };
  const openProductHandler = (product) => {
    setopenProduct(true);
    setimageEnlarge(null);
    setproductDetail(product);
  };
  const closeProductHandler = (product) => {
    setopenProduct(false);
    setimageEnlarge(null);
    setproductDetail(null);
  };

  const enlargeImage = (img) => {
    setimageEnlarge(img?.url);
  };
  return (
    <div className="unapproved-list">
      <div className={`draw-card ${openProduct ? "opened" : ""}`}>
        <div onClick={closeProductHandler} className="draw-card--x">
          x
        </div>

        <div className="draw-card__container">
          <div>
            <h2 className="draw-card--title">{productDetail?.name}</h2>
            <h5>{productDetail?.brand}</h5>
            <h5>Category: {productDetail?.category}</h5>
            <h5>Subcat: {productDetail?.subcategory}</h5>
            <h5>Raw Price: {productDetail?.rawPrice}</h5>
            <div className="mt-2">
              <input
                value={price}
                onChange={(e) => setprice(e.target.value)}
                type="text"
                style={{ width: "100%", padding: "1rem 2rem" }}
              />
              <button
                className="btn mt-2"
                onClick={() => approveProductHandler(productDetail?._id)}
              >
                Approve
              </button>
            </div>

            <div className="mt-2">
              {productDetail &&
                productDetail?.images.map((img, i) => (
                  <div onClick={() => enlargeImage(img)} className="img-res">
                    <img src={img.url} alt="" />
                  </div>
                ))}
            </div>
          </div>
          <div>
            <p className="draw-card--para">
              {productDetail?.additionProduct?.description?.replace(/(<([^>]+)>)/gi, "")}
            </p>
            <div className={`mt-2 ${imageEnlarge ? "d-block" : "d-none"}`}>
              <div onClick={() => enlargeImage(null)} className="img-large">
                <img src={imageEnlarge} alt="" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="mytable-container">
        <div className="mytable__head">
          <div style={{ maxWidth: 40 }} className="mytable--item mytable__row--checkbox">
            <input type="checkbox" name="" id="" />
          </div>
          <div style={{ maxWidth: 100 }} className="mytable--item mytable__row--image">
            image
          </div>
          <div style={{ minWidth: 450 }} className="mytable--item mytable__row--name">
            name
          </div>
          <div className="mytable--item mytable__row--categories">category</div>
          <div className="mytable--item mytable__row--stock">inventory</div>
          <div className="mytable--item mytable__row--ucode">Sku</div>
          <div style={{ maxWidth: 80 }} className="mytable--item mytable__row--price">
            raw
          </div>
          <div style={{ maxWidth: 80 }} className="mytable--item mytable__row--price">
            price
          </div>
          <div className="mytable--item mytable__row--actions">Actions</div>
        </div>
        <div className="mytable__body">
          {loading ? (
            <Loader />
          ) : products && products.length > 0 ? (
            products.map((product) => (
              <div key={product._id} className="mytable__row">
                <div style={{ maxWidth: 40 }} className="mytable--item mytable__row--checkbox">
                  <input type="checkbox" name="" id="" />
                </div>

                <div style={{ maxWidth: 100 }} className="mytable--item mytable__row--image">
                  <div className="img-form">
                    {product.images[0] && <img src={product.images[0].url} alt="image" />}
                  </div>
                </div>
                <div style={{ minWidth: 450 }} className="mytable--item mytable__row--name">
                  {product.name}
                </div>
                <div className="mytable--item mytable__row--categories">{product.category}</div>
                <div className="mytable--item mytable__row--stock">
                  <span className="bg-danger text-white p-2">
                    {product.isDraft && "Not Approved"}
                  </span>
                </div>
                <div className="mytable--item mytable__row--ucode">{product.productSku}</div>
                <div style={{ maxWidth: 80 }} className="mytable--item mytable__row--price">
                  ${product.rawPrice}
                </div>
                <div style={{ maxWidth: 80 }} className="mytable--item mytable__row--price">
                  ${product.price}
                </div>

                <div className="mytable--item mytable__row--actions">
                  <span onClick={() => openProductHandler(product)} className="mr-2 cursor">
                    <FiEye size={22} />
                  </span>

                  {/* <span onClick={() => deleteHandler(product._id)}>
                    <Icon.Trash size={22} />
                  </span> */}
                </div>
              </div>
            ))
          ) : (
            <div>No Products</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UnApprovedList;
