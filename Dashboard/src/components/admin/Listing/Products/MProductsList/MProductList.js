import { useEffect, useState, lazy } from "react";
import { withRouter } from "../../../../../middleware/withRouter";
import { FiX } from "react-icons/fi";

// import Loader from "../../../../Layout/Loader";
import ReactPaginate from "react-paginate";
// redux
import { useDispatch, useSelector } from "react-redux";
import { deleteProduct, listProducts } from "../../../../../redux/products/productActions";
import { listMerchants, viewMerchant } from "../../../../../redux/merchant/merchantActions";
import { IMAGES_UPLOAD_RESET } from "../../../../../redux/image/imageTypes";
import {
  MERCHANT_PRODUCT_DETAILS_RESET,
  MERCHANT_PRODUCT_UPDATE_RESET,
} from "../../../../../redux/products/productTypes";
import _ from "lodash";
// import ProductHeader from "../../../../reusable/ProductHeader/ProductHeader";
// import ProductFilterAdmin from "../../../../reusable/ProductFiltersAdmin/ProductFilterAdmin";
import ProductHeaderAdmin from "../../../../reusable/ProductHeader/ProductHeaderAdmin";
// import PermissionWrapper from "../../../../../config/PermissionWrapper";
import FilterProduct from "../../../../reusable/reuseableComponents/FilterProduct";
import { useLocation, useNavigate } from "react-router-dom";
import Loader from "../../../../Layout/Loader";
const ProductTable = lazy(() => import("../../../../reusable/reuseableComponents/ProductTable"));

const ProductList = () => {
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();

  let query = new URLSearchParams(location.search);
  const mid = query.get("mid");
  const category = query.get("category");
  const subcategory = query.get("subcategory");
  const department = query.get("department");
  let draft = query.get("draft");
  let status = query.get("status");
  const brandSlug = query.get("brandSlug");
  const type = query.get("type");
  const sortby = query.get("sortby");
  const sortdir = query.get("sortdir");
  const itemType = query.get("itemType");
  const productcategory = query.get("productcategory");
  const producttype = query.get("producttype");
  const ingredient = query.get("ingredient");
  const strap = query.get("strap");
  const skin = query.get("skin");
  const tag = query.get("tag");
  const params = new URLSearchParams();

  const [action, setaction] = useState("");
  const [productCheckList, setproductCheckList] = useState([]);

  const productList = useSelector((state) => state.productList);
  const { loading, products, total } = productList;

  const [pagesize, setpagesize] = useState(30);
  const [search, setsearch] = useState("");
  const [gtin, setgtin] = useState("");
  const [pagenumber, setpagenumber] = useState(1);
  let [selectedmerchant, setselectedmerchant] = useState("");
  const [openNav, setopenNav] = useState(false);
  const [price, setprice] = useState(0);
  const [tempPage, settempPage] = useState(0);

  // const [brandSlug, setbrandSlug] = useState("");

  const [isOpenTrigger, setisOpenTrigger] = useState(false);

  const merchantState = useSelector((state) => state.merchantState);
  const { merchant, merchants } = merchantState;

  const productApprove = useSelector((state) => state.productApprove);
  const { success } = productApprove;

  const productDelete = useSelector((state) => state.productDelete);
  const { success: successDelete } = productDelete;

  const productBulk = useSelector((state) => state.productBulk);
  const { success: successBulk } = productBulk;

  const userState = useSelector((state) => state.userState);
  const { userInfo } = userState;

  const isAdmin = userInfo?.role === "ROLE_ADMIN" || false;

  // state
  const [openProduct, setopenProduct] = useState(false);
  const [productDetail, setproductDetail] = useState(false);
  const [imageEnlarge, setimageEnlarge] = useState(null);

  // query
  function handlePageClick({ selected: selectedPage }) {
    setpagenumber(selectedPage + 1);
  }

  // const handleMerchant = (m) => {
  //   setselectedmerchant(m);
  //   navigate({
  //     pathname: "/merchant/products",
  //     search: `?mid=${m._id}`,
  //   });
  // };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    dispatch({ type: IMAGES_UPLOAD_RESET });
    dispatch({ type: MERCHANT_PRODUCT_UPDATE_RESET });
    dispatch({ type: MERCHANT_PRODUCT_DETAILS_RESET });
    if (!mid || isAdmin) {
      dispatch(listMerchants());
    }
    if (mid) {
      dispatch(viewMerchant(mid));
    }
    dispatch(
      listProducts(
        search.length > 0 && search,
        pagesize,
        pagenumber,
        mid,
        (draft = !draft ? "all" : draft),
        brandSlug,
        subcategory,
        type,
        status,
        category,
        department,
        null,
        tag,
        sortby,
        sortdir,
        itemType,
        productcategory,
        producttype,
        ingredient,
        strap,
        skin,
        gtin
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
    pagenumber,
    search,
    success,
    brandSlug,
    successDelete,
    type,
    subcategory,
    draft,
    status,
    tag,
    category,
    successBulk,
    sortdir,
    sortby,
    department,
    producttype,
    productcategory,
    itemType,
    ingredient,
    skin,
    gtin,
  ]);

  // const approveProductHandler = (id) => {
  //   if (price.length > 0) {
  //     dispatch(approveProduct(id, price, mrp));
  //   }
  // };

  const enlargeImage = (img) => {
    setimageEnlarge(img?.url);
  };

  const deleteHandler = (id) => {
    if (window.confirm("Are you sure ?")) {
      dispatch(deleteProduct(id, mid));
    }
  };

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
    brandSlug && params.append("brandSlug", brandSlug);
    sortby && params.append("sortby", sortby);
    department && params.append("department", department);
    params.delete(name);

    navigate({
      pathname: "/merchant/products",
      search: "mid=" + merchant._id + "&" + params.toString(),
    });
  };

  const handleChecked = (id, url) => {
    if (productCheckList.find((item) => item.id === id)) {
      let filteredList = productCheckList.filter((item) => item.id != id);
      setproductCheckList(filteredList);
    } else {
      setproductCheckList([...productCheckList, { id, url }]);
    }
  };

  const selectAll = () => {
    let parent = document.getElementById("checkparent");
    if (parent.checked == true) {
      let ele = document.getElementsByName("check");
      for (var i = 0; i < ele.length; i++) {
        if (ele[i].type == "checkbox") ele[i].checked = true;
      }
      let productList = [];
      for (let product of products) {
        productList.push({ id: product._id, url: product.images[0] ? product.images[0].url : "" });
      }
      setproductCheckList(productList);
    } else {
      let ele = document.getElementsByName("check");
      for (var i = 0; i < ele.length; i++) {
        if (ele[i].type == "checkbox") ele[i].checked = false;
      }
      setproductCheckList([]);
    }
  };

  const goToPage = (e) => {
    e.preventDefault();
    if (Number(tempPage) > Math.floor(total / 30)) {
      setpagenumber(Math.floor(total / 30) + 1);
    } else if (Number(tempPage) < 1) {
      setpagenumber(1);
    } else {
      setpagenumber(tempPage);
    }
  };

  return (
    <section className={` ${isOpenTrigger ? "no-y" : ""}`}>
      {/* ACTIONS */}
      <ProductHeaderAdmin merchant={merchant && merchant} status={status} />
      <FilterProduct
        selects={selects}
        openNav={openNav}
        setopenNav={setopenNav}
        isOpenTrigger={isOpenTrigger}
        setisOpenTrigger={setisOpenTrigger}
        productCheckList={productCheckList}
        setproductCheckList={setproductCheckList}
        handleChecked={handleChecked}
        // applyBulkHandler={applyBulkHandler}
        setaction={setaction}
        setpagenumber={setpagenumber}
        setsearch={setsearch}
        search={search}
        merchant={merchant}
        merchantsList={merchants}
        setgtin={setgtin}
      />
      {/* <ProductFilterAdmin
        selects={selects}
        openNav={openNav}
        // closeNav={closeNav}
        isOpenTrigger={isOpenTrigger}
        setisOpenTrigger={setisOpenTrigger}
        applyBulkHandler={applyBulkHandler}
        setaction={setaction}
        setsearch={setsearch}
        search={search}
        merchant={merchant}
      /> */}
      <div className="flex items-center">
        {/* {status && <button className="btn btn--font">{status}</button>} */}
        {brandSlug && (
          <button className="flex uppercase bg-zinc-100 rounded-sm mr-2 px-4 py-1 text-xxs">
            {brandSlug?.split("-").join(" ")}
            <span
              onClick={() => clearTags("brandSlug")}
              style={{ position: "relative", top: "1.2px", right: "-2px" }}
            >
              <FiX size={12} />
            </span>
          </button>
        )}
        {category && (
          <button className="flex uppercase bg-zinc-100 rounded-sm mr-2 px-4 py-1 text-xxs">
            {category?.split("-").join(" ")}
            <span
              onClick={() => clearTags("category")}
              style={{ position: "relative", top: "1.2px", right: "-2px" }}
            >
              <FiX size={12} />
            </span>
          </button>
        )}
        {draft && (
          <button className="flex uppercase bg-zinc-100 rounded-sm mr-2 px-4 py-1 text-xxs">
            {draft?.split("-").join(" ")}
            <span
              onClick={() => clearTags("draft")}
              style={{ position: "relative", top: "1.2px", right: "-2px" }}
            >
              <FiX size={12} />
            </span>
          </button>
        )}
        {subcategory && (
          <button className="flex uppercase bg-zinc-100 rounded-sm mr-2 px-4 py-1 text-xxs">
            {subcategory?.split("-").join(" ")}
            <span
              onClick={() => clearTags("subcategory")}
              style={{ position: "relative", top: "1.2px", right: "-2px" }}
            >
              <FiX size={12} />
            </span>
          </button>
        )}
        {itemType && (
          <button className="flex uppercase bg-zinc-100 rounded-sm mr-2 px-4 py-1 text-xxs">
            {itemType?.split("-").join(" ")}
            <span
              onClick={() => clearTags("itemType")}
              style={{ position: "relative", top: "1.2px", right: "-2px" }}
            >
              <FiX size={12} />
            </span>
          </button>
        )}
        {productcategory && (
          <button className="flex uppercase bg-zinc-100 rounded-sm mr-2 px-4 py-1 text-xxs">
            {productcategory?.split("-").join(" ")}
            <span
              onClick={() => clearTags("productcategory")}
              style={{ position: "relative", top: "1.2px", right: "-2px" }}
            >
              <FiX size={12} />
            </span>
          </button>
        )}{" "}
        {producttype && (
          <button className="flex uppercase bg-zinc-100 rounded-sm mr-2 px-4 py-1 text-xxs">
            {producttype?.split("-").join(" ")}
            <span
              onClick={() => clearTags("producttype")}
              style={{ position: "relative", top: "1.2px", right: "-2px" }}
            >
              <FiX size={12} />
            </span>
          </button>
        )}
        {tag && (
          <button className="flex uppercase bg-zinc-100 rounded-sm mr-2 px-4 py-1 text-xxs">
            {tag?.split("-").join(" ")}
            <span
              onClick={() => clearTags("tag")}
              style={{ position: "relative", top: "1.2px", right: "-2px" }}
            >
              <FiX size={12} />
            </span>
          </button>
        )}
        {ingredient && (
          <button className="flex uppercase bg-zinc-100 rounded-sm mr-2 px-4 py-1 text-xxs">
            {ingredient?.split("-").join(" ")}
            <span
              onClick={() => clearTags("ingredient")}
              style={{ position: "relative", top: "1.2px", right: "-2px" }}
            >
              <FiX size={12} />
            </span>
          </button>
        )}
        {skin && (
          <button className="flex uppercase bg-zinc-100 rounded-sm mr-2 px-4 py-1 text-xxs">
            {skin?.split("-").join(" ")}
            <span
              onClick={() => clearTags("skin")}
              style={{ position: "relative", top: "1.2px", right: "-2px" }}
            >
              <FiX size={12} />
            </span>
          </button>
        )}
        {sortby && (
          <button className="flex uppercase bg-zinc-100 rounded-sm mr-2 px-4 py-1 text-xxs">
            {sortby?.split("-").join(" ") + " - SORT"}
            <span
              onClick={() => clearTags("sortby")}
              style={{ position: "relative", top: "1.2px", right: "-2px" }}
            >
              <FiX size={12} />
            </span>
          </button>
        )}
        {department && (
          <button className="flex uppercase bg-zinc-100 rounded-sm mr-2 px-4 py-1 text-xxs">
            {department?.split("-").join(" ")}
            <span
              onClick={() => clearTags("department")}
              style={{ position: "relative", top: "1.2px", right: "-2px" }}
            >
              <FiX size={12} />
            </span>
          </button>
        )}
        {mid && (
          <button className="flex uppercase bg-zinc-50 ml-2 rounded-sm mr-2 px-4 py-1 text-xxs">
            {merchants?.find((merchant) => merchant._id === mid).name}
          </button>
        )}
      </div>

      <div className="products mt-4">
        {loading ? (
          <div className="relative bg-white h-screen">
            <Loader />
          </div>
        ) : products && products.length > 0 ? (
          <>
            <ProductTable
              selectall={selectAll}
              checked={handleChecked}
              titles={[
                "image",
                "name",
                "stock",
                "inventory",
                "raw price",
                "status",
                "price",
                "Tag",
                "brandSlug",
                "action",
              ]}
              products={products}
            />
            {mid && (
              <>
                <ReactPaginate
                  previousLabel={"previous"}
                  nextLabel={"next"}
                  breakLabel={"..."}
                  breakClassName={"break-me"}
                  pageCount={Math.ceil(total / pagesize)}
                  marginPagesDisplayed={2}
                  pageRangeDisplayed={5}
                  onPageChange={handlePageClick}
                  containerClassName={"pagination"}
                  subContainerClassName={"pages pagination"}
                  activeClassName={"active"}
                  forcePage={pagenumber - 1}
                />
                <div className="bg-white mx-auto w-32 px-4 py-2">
                  <form className=" flex items-center" onSubmit={(e) => goToPage(e)}>
                    <input
                      onChange={(e) => settempPage(e.target.value)}
                      type="number"
                      className="border border-solid bg-zinc-100 w-12"
                    />
                    <button type="submit" className="btn">
                      GO
                    </button>
                  </form>
                </div>
              </>
            )}
          </>
        ) : (
          <h1 className="text-center mt-5 mb-5">No products found</h1>
        )}
      </div>
    </section>
  );
};

export default withRouter(ProductList);
