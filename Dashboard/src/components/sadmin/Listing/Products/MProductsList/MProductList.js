import { useEffect, useState } from "react";
import { withRouter } from "../../../../../middleware/withRouter";

import Loader from "../../../../Layout/Loader";
import ReactPaginate from "react-paginate";
// redux
import { useDispatch, useSelector } from "react-redux";
import { deleteProduct, listProducts } from "../../../../../redux/products/productActions";
import { listMerchants, viewMerchant } from "../../../../../redux/merchant/merchantActions";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { IMAGES_UPLOAD_RESET } from "../../../../../redux/image/imageTypes";
import {
  MERCHANT_PRODUCT_DETAILS_RESET,
  MERCHANT_PRODUCT_UPDATE_RESET,
} from "../../../../../redux/products/productTypes";
import _ from "lodash";
import ProductFilterAdmin from "../../../../reusable/ProductFiltersAdmin/ProductFilterAdmin";
import ProductHeaderAdmin from "../../../../reusable/ProductHeader/ProductHeaderAdmin";
import moment from "moment";
import PermissionWrapper from "../../../../../config/PermissionWrapper";

import { FiEdit2, FiEdit3, FiEye, FiX } from "react-icons/fi";

const ProductList = () => {
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();

  let query = new URLSearchParams(location.search);
  const mid = query.get("mid");
  const category = query.get("category");
  const subcategory = query.get("subcategory");
  let draft = query.get("draft");
  let status = query.get("status");
  const brand = query.get("brand");
  const type = query.get("type");
  const params = new URLSearchParams();
  const [action, setaction] = useState("");
  const [productCheckList, setproductCheckList] = useState([]);

  const productList = useSelector((state) => state.productList);
  const { loading, products, total } = productList;
  const [perPage, setPerPage] = useState(30);
  const [search, setsearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  let [selectedmerchant, setselectedmerchant] = useState("");
  const [price, setprice] = useState(0);
  const [mrp, setmrp] = useState(0);
  const [isDraft, setisDraft] = useState("");
  // const [brand, setbrand] = useState("");

  const [isOpenTrigger, setisOpenTrigger] = useState(false);

  const merchantState = useSelector((state) => state.merchantState);
  const { merchants, merchant } = merchantState;

  const productApprove = useSelector((state) => state.productApprove);
  const { loading: loadingSuccess, success } = productApprove;

  const productDelete = useSelector((state) => state.productDelete);
  const { success: successDelete } = productDelete;

  const productBulk = useSelector((state) => state.productBulk);
  const { success: successBulk } = productBulk;

  // state
  const [openProduct, setopenProduct] = useState(false);
  const [productDetail, setproductDetail] = useState(false);
  const [imageEnlarge, setimageEnlarge] = useState(null);

  // query
  function handlePageClick({ selected: selectedPage }) {
    setCurrentPage(selectedPage + 1);
  }

  const handleMerchant = (m) => {
    setselectedmerchant(m);
    navigate({
      pathname: "/merchant/products",
      search: `?mid=${m._id}`,
    });
  };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    dispatch({ type: IMAGES_UPLOAD_RESET });
    dispatch({ type: MERCHANT_PRODUCT_UPDATE_RESET });
    dispatch({ type: MERCHANT_PRODUCT_DETAILS_RESET });
    if (!mid) {
      dispatch(listMerchants());
    }
    if (mid) {
      dispatch(viewMerchant(mid));
    }
    dispatch(
      listProducts(
        search.length > 0 && search,
        perPage,
        currentPage,
        mid,
        (draft = !draft ? "all" : draft),
        brand,
        subcategory,
        type,
        status,
        category
      )
    );
    if (success) {
      setprice(0);
      setopenProduct(false);
      setproductDetail(null);
      setimageEnlarge(null);
    }
  }, [
    mid,
    currentPage,
    search,
    success,
    brand,
    successDelete,
    type,
    brand,
    subcategory,
    draft,
    status,
    category,
    successBulk,
  ]);

  // const approveProductHandler = (id) => {
  //   if (price.length > 0) {
  //     dispatch(approveProduct(id, price, mrp));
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

  const deleteHandler = (id) => {
    if (window.confirm("Are you sure ?")) {
      dispatch(deleteProduct(id, mid));
    }
  };

  function openNav() {
    document.getElementById("mySidenav").style.width = "19rem";
    document.getElementsByClassName("sidenav__header")[0].style.width = "19rem";
    document.getElementsByClassName("sidenav__footer")[0].style.width = "19rem";
    document.getElementsByClassName("sidenav__footer")[0].style.opacity = "1";
    document.getElementsByClassName("sidenav__footer")[0].style.visibility = "visible";
  }

  function closeNav() {
    document.getElementById("mySidenav").style.width = "0";
    document.getElementsByClassName("sidenav__header")[0].style.width = "0";
    document.getElementsByClassName("sidenav__footer")[0].style.width = "0";
    document.getElementsByClassName("sidenav__footer")[0].style.opacity = "0";
    document.getElementsByClassName("sidenav__footer")[0].style.visibility = "hidden";
  }
  function selects() {
    var ele = document.getElementsByName("chk");
    for (var i = 0; i < ele.length; i++) {
      if (ele[i].type == "checkbox") ele[i].checked = true;
    }
  }

  // const applyBulkHandler = (action) => {
  //   if (_.isEmpty(productCheckList)) {
  //     return;
  //   }
  //   if (action !== "") {
  //     const obj = {
  //       productIds: productCheckList,
  //       action,
  //     };
  //     dispatch(bulkApplyProducts(obj));
  //     setproductCheckList([]);
  //   }
  // };
  const clearTags = (name) => {
    subcategory && params.append("subcategory", subcategory);
    category && params.append("category", category);
    draft && params.append("draft", draft);
    type && params.append("type", type);
    status && params.append("status", status);
    brand && params.append("brand", brand);
    params.delete(name);

    navigate({
      pathname: "/super/merchant/products",
      search: "mid=" + merchant._id + "&" + params.toString(),
    });
  };

  const handleChecked = (id) => {
    if (productCheckList.includes(id)) {
      let index = productCheckList.indexOf(id);
      if (index !== -1) {
        productCheckList.splice(index, 1);
      }
    } else {
      productCheckList.push(id);
    }
  };

  const selectAll = () => {
    let parent = document.getElementById("checkparent");
    if (parent.checked == true) {
      let ele = document.getElementsByName("check");
      for (var i = 0; i < ele.length; i++) {
        if (ele[i].type == "checkbox") ele[i].checked = true;
      }
      let ids = products.map((m) => m._id);
      setproductCheckList([...new Set(ids)]);
    } else {
      let ele = document.getElementsByName("check");
      for (var i = 0; i < ele.length; i++) {
        if (ele[i].type == "checkbox") ele[i].checked = false;
      }
      setproductCheckList([]);
    }
  };

  const date = new Date();
  const Yesterday = moment(date.setDate(date.getDate() - 1)).format("l");
  const Today = moment(date.setDate(date.getDate() + 1)).format("l");

  return (
    <section className={`hashtable ${isOpenTrigger ? "no-y" : ""}`}>
      <div className={`draw-card ${openProduct ? "opened" : ""}`}>
        <div className="draw-card-bg" onClick={closeProductHandler}></div>
        <div onClick={closeProductHandler} className="draw-card--x">
          <FiX size={18} />
        </div>
        <div className="draw-card-main">
          <div className="draw-card__container">
            <div>
              <h2 className="draw-card--title">
                {productDetail?.name}{" "}
                <PermissionWrapper allowance="W_PRODUCTS">
                  <Link
                    target="_blank"
                    to={`/edit/${productDetail?._id}?mid=${productDetail?.merchant}`}
                  >
                    <span className="cursor mr-2">
                      <FiEdit2 size={16} />
                    </span>
                  </Link>
                </PermissionWrapper>
              </h2>
              <h5>{productDetail?.brand}</h5>
              <h5>Category: {productDetail?.category}</h5>
              <h5>Subcat: {productDetail?.subcategory}</h5>
              <div className="flex items-center mt-2 mb-2">
                <h5>Raw Price: {productDetail?.rawPrice}</h5>
                <h5 className="ml-3">MRP: {productDetail?.mrp}</h5>
                <h5 className="ml-3">Price: {productDetail?.price}</h5>
              </div>
              <h5>sku: {productDetail?.productSku}</h5>

              <div className="mt-2">
                {productDetail &&
                  productDetail?.images.map((img, i) => (
                    <div key={img._id} onClick={() => enlargeImage(img)} className="img-res">
                      <img src={img.url} alt="" />
                    </div>
                  ))}
              </div>
            </div>
            <div>
              <p className="draw-card--para mt-2">
                {productDetail?.description?.replace(/(<([^>]+)>)/gi, "")}
              </p>
              <div className={`mt-2 ${imageEnlarge ? "d-block" : "d-none"}`}>
                <div onClick={() => enlargeImage(null)} className="img-large">
                  <img src={imageEnlarge} alt="" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ACTIONS */}
      <ProductHeaderAdmin merchant={merchant && merchant} status={status} />
      <ProductFilterAdmin
        selects={selects}
        openNav={openNav}
        closeNav={closeNav}
        isOpenTrigger={isOpenTrigger}
        setisOpenTrigger={setisOpenTrigger}
        setaction={setaction}
        setsearch={setsearch}
        search={search}
        merchant={merchant}
      />
      <div style={{ marginLeft: "25px" }}>
        {/* {status && <button className="btn btn--font">{status}</button>} */}
        {brand && (
          <button className="btn btn--font">
            {brand}
            <span
              onClick={() => clearTags("brand")}
              style={{ position: "relative", top: "1.2px", right: "-2px" }}
            >
              <FiX size={12} />
            </span>
          </button>
        )}
        {category && (
          <button className="btn btn--font">
            {category}
            <span
              onClick={() => clearTags("category")}
              style={{ position: "relative", top: "1.2px", right: "-2px" }}
            >
              <FiX size={12} />
            </span>
          </button>
        )}
        {draft && (
          <button className="btn btn--font">
            {draft}
            <span
              onClick={() => clearTags("draft")}
              style={{ position: "relative", top: "1.2px", right: "-2px" }}
            >
              <FiX size={12} />
            </span>
          </button>
        )}
        {subcategory && (
          <button className="btn btn--font">
            {subcategory}
            <span
              onClick={() => clearTags("subcategory")}
              style={{ position: "relative", top: "1.2px", right: "-2px" }}
            >
              <FiX size={12} />
            </span>
          </button>
        )}
      </div>

      <div className="products mt-4">
        <section className="hashtable__product hashtable__heading">
          <div className="p-2 hashtable__product--left hashtable__product--left--fix">
            <div className="product__checkbox">
              <input type="checkbox" name="checkparent" id="checkparent" onClick={selectAll} />
            </div>
            <div className="product__image product__image--img"></div>
          </div>

          <div className="hashtable__product--right flex justify-between items-center">
            <div className="hashtable__product--right--1 hashtable__product--right--name">
              <h5>Product</h5>
            </div>
            <div className="hashtable__product--right--2">
              <h5>stock</h5>
            </div>
            <div className="hashtable__product--right--2" style={{ minWidth: "200px" }}>
              <h5>approve</h5>
            </div>
            <div className="hashtable__product--right--3">
              <h5>inventory</h5>
            </div>
            <div className="hashtable__product--right--4">
              <h5>sku</h5>
            </div>
            <div className="hashtable__product--right--6">
              <h5>raw price</h5>
            </div>
            <div className="hashtable__product--right--7">
              <h5>approved on</h5>
            </div>
            <div className="hashtable__product--right--5 hashtable__product--right--brand">
              <h5>brand</h5>
            </div>
            <div className="hashtable__product--right--2 hashtable__product--right--actions">
              <h5>actions</h5>
            </div>
          </div>
        </section>
        <hr />
        {loading ? (
          <Loader />
        ) : products && products.length > 0 ? (
          products.map((product) => (
            <div key={product._id}>
              <article className="hashtable__product">
                {(moment(product?.createdAt).format("l") === Today ||
                  moment(product?.createdAt).format("l") === Yesterday) && (
                  <h1 className="new--tag">new</h1>
                )}
                <div className="p-2 hashtable__product--left hashtable__product--left--fix">
                  <div className="product__checkbox">
                    <input
                      type="checkbox"
                      name="check"
                      className="check"
                      onChange={() => handleChecked(product._id)}
                      id=""
                    />
                  </div>
                  <div className="product__image product__image--img">
                    <div className="product__image--small">
                      <img src={product.images[0] && product.images[0].url} alt="image" />
                    </div>
                  </div>
                </div>

                <div className="hashtable__product--right flex justify-between items-center">
                  <div
                    style={{ position: "relative" }}
                    className="hashtable__product--right--1 flex  hashtable__product--right--name"
                  >
                    <h5 style={{ position: "absolute", top: "-18px", left: "-8px" }}>
                      <span style={{ fontWeight: 400, fontSize: "10px" }}>
                        {moment(product?.updatedAt).format("DD-MM-YYYY h:mm")}
                      </span>
                    </h5>
                    <p className="__800">{product.name} </p>
                  </div>
                  <div className="hashtable__product--right--2 status">
                    {product.isActive ? (
                      <span className="text-primary">In Stock</span>
                    ) : (
                      <span className="text-red-400">
                        Out of stock{" "}
                        <span style={{ fontWeight: 400, fontSize: "12px" }}>
                          {moment(product?.isActiveFalseDate).format("h:mm:ss DD-MM-YYYY")}
                        </span>
                      </span>
                    )}
                  </div>
                  <div
                    className="hashtable__product--right--2 status"
                    style={{ minWidth: "200px" }}
                  >
                    {product.isDraft ? (
                      <>
                        <button className="drafted">Not approved</button>
                        <p>
                          {product && product.isDraftReason?.split("_").join(" ").toLowerCase()}
                        </p>
                      </>
                    ) : (
                      <button className="active">Approved</button>
                    )}
                  </div>

                  <div className="hashtable__product--right--3">
                    {product.sizes &&
                      product.sizes.length > 0 &&
                      product.sizes.map((size) => (
                        <div style={{ fontSize: "10px" }} key={size._id}>
                          <span>
                            {size.name} {size.quantity}
                          </span>
                        </div>
                      ))}
                  </div>
                  <div className="hashtable__product--right--4">
                    <h5>{product.productSku}</h5>
                  </div>
                  <div className="hashtable__product--right--6">
                    <h5>{`${product.rawPrice}${merchant?.name === "WWTech" ? "EUR" : ""}`}</h5>
                  </div>
                  <div className="hashtable__product--right--7">
                    <h5>{`${product.price} AUD`}</h5>
                  </div>
                  <div className="hashtable__product--right--5 hashtable__product--right--brand">
                    <h5>{product.brand}</h5>
                  </div>
                  <div className="hashtable__product--right--actions">
                    <Link target="_blank" to={`/super/edit/${product._id}?mid=${product.merchant}`}>
                      <span className="cursor mr-2">
                        <FiEdit3 />
                      </span>
                    </Link>
                    <span className="cursor mr-2" onClick={() => openProductHandler(product)}>
                      <FiEye />
                    </span>
                  </div>
                </div>
              </article>
              <hr />
            </div>
          ))
        ) : (
          <h1 className="text-center mt-5 mb-5">No products found</h1>
        )}
      </div>
      {mid && (
        <ReactPaginate
          previousLabel={"previous"}
          nextLabel={"next"}
          breakLabel={"..."}
          breakClassName={"break-me"}
          pageCount={total / perPage}
          marginPagesDisplayed={2}
          pageRangeDisplayed={5}
          onPageChange={handlePageClick}
          containerClassName={"pagination"}
          subContainerClassName={"pages pagination"}
          activeClassName={"active"}
          forcePage={currentPage - 1}
        />
      )}
    </section>
  );
};

export default withRouter(ProductList);
