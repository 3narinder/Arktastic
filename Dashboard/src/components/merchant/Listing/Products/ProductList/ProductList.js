import { useEffect, useState, lazy } from "react";
import { withRouter } from "../../../../../middleware/withRouter";
import { useNavigate, useLocation } from "react-router-dom";
import Loader from "../../../../Layout/Loader";
import ReactPaginate from "react-paginate";
// redux
import { useDispatch, useSelector } from "react-redux";
import {
  listProducts,
  deleteProduct,
  stockChange,
} from "../../../../../redux/products/productActions";
import { IMAGES_UPLOAD_RESET } from "../../../../../redux/image/imageTypes";
import {
  MERCHANT_PRODUCT_DETAILS_RESET,
  MERCHANT_PRODUCT_UPDATE_RESET,
} from "../../../../../redux/products/productTypes";
import ProductHeader from "../../../../reusable/ProductHeader/ProductHeader";
import _ from "lodash";
import FilterProduct from "../../../../reusable/reuseableComponents/FilterProduct";
import { FiX } from "react-icons/fi";
const ProductTable = lazy(() => import("../../../../reusable/reuseableComponents/ProductTable"));

const ProductList = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  let query = new URLSearchParams(location.search);
  const department = query.get("department");
  const category = query.get("category");
  const subcategory = query.get("subcategory");
  let draft = query.get("draft");
  let status = query.get("status");
  const brandSlug = query.get("brandSlug");
  const type = query.get("type");
  const tag = query.get("tag");
  const isUnlimitedStock = query.get("isUnlimitedStock");
  const sortby = query.get("sortby");
  const sortdir = query.get("sortdir");
  const params = new URLSearchParams();

  const userState = useSelector((state) => state.userState);
  const { userData } = userState;

  const productList = useSelector((state) => state.productList);
  const { loading, products, total } = productList;

  const productBulk = useSelector((state) => state.productBulk);
  const { success: successBulk } = productBulk;

  const sizesCreate = useSelector((state) => state.sizesCreate);
  const { success } = sizesCreate;

  const productDelete = useSelector((state) => state.productDelete);
  const { success: successDelete } = productDelete;

  const [modal, setModal] = useState("");
  const [product, setProduct] = useState("");
  const [productCheckList, setproductCheckList] = useState([]);

  const [action, setaction] = useState("");

  const [pagesize, setpagesize] = useState(30);
  const [search, setsearch] = useState("");
  const [pagenumber, setpagenumber] = useState(1);

  const [isOpenTrigger, setisOpenTrigger] = useState(false);
  const [openNav, setopenNav] = useState(false);

  const offset = pagenumber * pagesize;
  const pageCount = Math.ceil(total / pagesize);

  // query
  function handlePageClick({ selected: selectedPage }) {
    setpagenumber(selectedPage + 1);
  }

  const fetchData = () => {
    dispatch(
      listProducts(
        search.length > 0 && search,
        pagesize,
        pagenumber,
        null,
        (draft = !draft ? "all" : draft),
        brandSlug,
        subcategory,
        null,
        status,
        category,
        department, //department
        null,
        tag,
        sortby,
        sortdir,
        null,
        null,
        null,
        null,
        null,
        null,
        null,
        isUnlimitedStock
      )
    );
    // document.getElementById("checkparent").checked = false;
    // var ele = document.getElementsByName("check");
    // for (var i = 0; i < ele.length; i++) {
    //   if (ele[i].type == "checkbox") ele[i].checked = false;
    // }
    setproductCheckList([]);
  };

  const openModal = (e) => {
    if (modal == "a") {
      setProduct(e);
      setModal("b");
    } else {
      setModal("a");
      setProduct(e);
    }
  };
  const deleteHandler = (id) => {
    if (window.confirm("Are you sure ?")) {
      dispatch(deleteProduct(id));
    }
  };

  const stockHandler = (id) => {
    dispatch(stockChange(id));
  };

  useEffect(() => {
    //********** side-nav MAIN***********/

    //********** side-nav Dropdown ***********/

    // var dropdown = document.getElementsByClassName("dropdown-btn");
    // var i;

    // for (i = 0; i < dropdown.length; i++) {
    //   dropdown[i].addEventListener("click", function () {
    //     this.classList.toggle("active");
    //     var dropdownContent = this.nextElementSibling;
    //     if (dropdownContent.style.display === "block") {
    //       dropdownContent.style.display = "none";
    //     } else {
    //       dropdownContent.style.display = "block";
    //     }
    //   });
    // }

    //******* Check-Box ************/

    // document.querySelector(".select--dropdown").addEventListener("click", () => {
    //   // console.log(checkbox)
    //   var elems = document.querySelectorAll(".product__checkbox");
    //   // console.log(elems);
    //   [].forEach.call(elems, function (el) {
    //     el.classList.toggle("active");
    //   });
    // });

    dispatch({ type: IMAGES_UPLOAD_RESET });
    dispatch({ type: MERCHANT_PRODUCT_UPDATE_RESET });
    dispatch({ type: MERCHANT_PRODUCT_DETAILS_RESET });
    fetchData();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [
    successDelete,
    search,
    pagenumber,
    success,
    successBulk,
    brandSlug,
    subcategory,
    draft,
    status,
    tag,
    category,
    sortdir,
    sortby,
    department,
    isUnlimitedStock,
  ]);

  function selects() {
    var ele = document.getElementsByName("chk");
    for (var i = 0; i < ele.length; i++) {
      if (ele[i].type == "checkbox") ele[i].checked = true;
    }
  }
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
    params.delete(name);

    navigate({
      pathname: "/products",
      search: "mid=" + userData._id + "&" + params.toString(),
    });
  };
  return (
    <section className={` ${isOpenTrigger ? "no-y" : ""}`}>
      {/* <ModalSize productId={product} show={modal} /> */}
      <ProductHeader status={status} />
      <FilterProduct
        selects={selects}
        openNav={openNav}
        setopenNav={setopenNav}
        productCheckList={productCheckList}
        isOpenTrigger={isOpenTrigger}
        setisOpenTrigger={setisOpenTrigger}
        setaction={setaction}
        setpagenumber={setpagenumber}
        setsearch={setsearch}
        search={search}
      />
      <div className="flex">
        {status && (
          <button className="flex uppercase bg-zinc-100 rounded-sm mr-2 px-4 py-1 text-xxs">
            {status}
          </button>
        )}
        {brandSlug && (
          <button className="flex uppercase bg-zinc-100 rounded-sm mr-2 px-4 py-1 text-xxs">
            {brandSlug.split("-").join(" ")}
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
          <button className="flex uppercase bg-zinc-100 rounded-sm mr-2 px-4 py-1 text-xxs">
            {draft}
            <span
              onClick={() => clearTags("draft")}
              style={{ position: "relative", top: "1.2px", right: "-2px" }}
            >
              <FiX size={12} />
            </span>
          </button>
        )}
        {sortby && (
          <button className="flex uppercase bg-zinc-100 rounded-sm mr-2 px-4 py-1 text-xxs">
            {sortby.split("-").join(" ") + " - SORT"}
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
            {department.split("-").join(" ")}
            <span
              onClick={() => clearTags("department")}
              style={{ position: "relative", top: "1.2px", right: "-2px" }}
            >
              <FiX size={12} />
            </span>
          </button>
        )}
      </div>
      <div className="products mt-4">
        {loading ? (
          <div className="h-full w-full relative">
            <Loader />
          </div>
        ) : products && products.length > 0 ? (
          <>
            <ProductTable
              selectall={selectAll}
              checked={handleChecked}
              titles={["image", "name", "status", "inventory", "sku", "price", "brand", "action"]}
              products={products}
            />
            <ReactPaginate
              previousLabel={"previous"}
              nextLabel={"next"}
              breakLabel={"..."}
              breakClassName={"break-me"}
              pageCount={Math.ceil(pageCount)}
              marginPagesDisplayed={2}
              pageRangeDisplayed={5}
              onPageChange={handlePageClick}
              containerClassName={"pagination"}
              subContainerClassName={"pages pagination"}
              activeClassName={"active"}
              forcePage={pagenumber - 1}
            />
          </>
        ) : (
          <h1 className="text-center mt-5 mb-5">No products found</h1>
        )}
      </div>
    </section>
  );
};

export default withRouter(ProductList);
