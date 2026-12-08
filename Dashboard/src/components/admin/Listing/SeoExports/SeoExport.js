import _ from "lodash";
import { useState, useEffect, useCallback, lazy } from "react";
import { useSelector, useDispatch } from "react-redux";
import Loader from "../../../Layout/Loader";
import { listCategories, listDepartments } from "../../../../redux/category/categoryActions";
import { listMerchants, searchBrand } from "../../../../redux/merchant/merchantActions";
import ReactPaginate from "react-paginate";
import { debounce } from "lodash";
import { SearchInputField } from "../../../reusable/InputField/InputField";
// import { seoProducts } from "../../../../redux/products/productActions";
import { facebookExport, googleExport } from "../../../../redux/seoexport/seoExportActions";
import { debounceDelay } from "../../../../config/Reusable";
import { FiUpload } from "react-icons/fi";

const ProductTable = lazy(() => import("../../../reusable/reuseableComponents/ProductTable"));

const SeoExport = ({ location }) => {
  const dispatch = useDispatch();

  const [category, setcategory] = useState("");
  const [subcategory, setsubcategory] = useState("");
  const [department, setdepartment] = useState("");
  const [merchant, setmerchant] = useState("");
  const [productType, setproductType] = useState("");
  const [brand, setbrand] = useState("");
  const [searchkeyword, setsearchkeyword] = useState(null);
  const [showBrand, setShowBrand] = useState(true);
  const [exportDisable, setexportDisable] = useState(false);

  const [perPage, setPerPage] = useState(30);
  const [currentPage, setCurrentPage] = useState(1);

  const cat = useSelector((state) => state.departmentState);
  const { categories } = cat;

  // const subcat = useSelector((state) => state.categoryState);
  // const { subcategories } = subcat;

  const merchantState = useSelector((state) => state.merchantState);
  const { search, merchants } = merchantState;

  const productList = useSelector((state) => state.productList);
  const { loading, products, total } = productList;

  useEffect(() => {
    if (categories.length < 1) {
      dispatch(listDepartments());
    }
    if (merchants.length < 1) {
      dispatch(listMerchants());
    }

    // dispatch(
    //   seoProducts(
    //     null,
    //     perPage,
    //     currentPage,
    //     merchant,
    //     null,
    //     brand,
    //     subcategory,
    //     productType,
    //     null,
    //     category,
    //     department,
    //     null
    //   )
    // );
  }, [category, subcategory, department, merchant, brand, currentPage, productType]);

  const getfinalFields = () => {
    setexportDisable(true);
    const finalFields = {
      category,
      subcategory,
      department,
      merchant,
      brand,
      productType,
    };

    setTimeout(() => {
      setexportDisable(false);
    }, 10000);

    return finalFields;
  };
  const googleExportHandler = () => {
    dispatch(googleExport(getfinalFields()));
  };
  const facebookExportHandler = () => {
    dispatch(facebookExport(getfinalFields()));
  };
  // console.log("products", products)
  // console.log("page", perPage, currentPage)

  function handlePageClick({ selected: selectedPage }) {
    setCurrentPage(selectedPage + 1);
  }

  const setcategoryHandler = (category) => {
    setcategory(category);
    dispatch(listCategories(category));
    setCurrentPage(1);
  };

  const setsubcategoryHandler = (subcategory) => {
    setsubcategory(subcategory);
    setCurrentPage(1);
  };
  const setbrandHandler = (brand) => {
    setbrand(brand);
    setShowBrand(true);
    setsearchkeyword("");
    setCurrentPage(1);
  };
  const removebrandHandler = (brand) => {
    setbrand("");
  };

  const searchBrandHandler = (e) => {
    debounceBrandSearch(e);
    setsearchkeyword(e);
    setShowBrand(false);
    searchkeyword?.length < 2 && setShowBrand(true);
  };

  const debounceBrandSearch = useCallback(
    debounce((e) => {
      dispatch(searchBrand(e));
    }, debounceDelay),
    []
  );

  return (
    <div onClick={() => setShowBrand(true)}>
      <section>
        <header className="mb-2">
          <div className="flex items-center justify-center my-2">
            <div className="mr-4">
              <SearchInputField
                type="text"
                placeholder="enter brand name"
                value={searchkeyword}
                onChange={(e) => searchBrandHandler(e.target.value)}
              />
            </div>
            {showBrand ? null : (
              <div onClick={() => setbrandHandler(search?.name)} className="autocomplete-hint">
                {search?.name}
              </div>
            )}
            <div className=" flex items-end">
              <button
                className="btn--primary flex items-center h-10 ml-2"
                disabled={exportDisable && true}
                onClick={() => googleExportHandler()}
              >
                <FiUpload size={14} />
                Google
              </button>
              <button
                className="btn--primary flex items-center h-10 ml-2"
                disabled={exportDisable && true}
                onClick={() => facebookExportHandler()}
              >
                <FiUpload size={14} />
                Facebook
              </button>
            </div>
          </div>

          <div className="w-full flex items-center justify-center mt-4 mb-6">
            <div className="mr-2">
              <select
                className="btn btn--simple"
                value={category}
                onChange={(e) => setcategoryHandler(e.target.value)}
                name="category"
                id=""
              >
                <option value="" aria-readonly={true} disabled selected>
                  category
                </option>
                {categories?.map((category) => (
                  <option value={category.name}>{category.name}</option>
                ))}
              </select>
            </div>
            <div className="mr-2">
              <select
                className="btn btn--simple"
                value={subcategory}
                onChange={(e) => setsubcategoryHandler(e.target.value)}
                name="subcategory"
                id=""
              >
                <option value="" aria-readonly={true} disabled selected>
                  subcategory
                </option>
                {categories?.map((subcategories) => (
                  <option value={subcategories.name}>{subcategories.name}</option>
                ))}
              </select>
            </div>
            <div className="mr-2">
              <select
                className="btn btn--simple"
                value={merchant}
                onChange={(e) => setmerchant(e.target.value)}
                name="department"
                id=""
              >
                <option value="" aria-readonly={true} selected disabled>
                  merchant
                </option>
                {merchants?.map((merchantSingle) => (
                  <option value={merchantSingle._id}>{merchantSingle.name}</option>
                ))}
              </select>
            </div>
            <div className="mr-2">
              <select
                className="btn btn--simple"
                value={productType}
                onChange={(e) => setproductType(e.target.value)}
                name="productype"
                id=""
              >
                <option value="" aria-readonly={true} selected disabled>
                  select type
                </option>
                <option value="LIFESTYLE">lifestyle</option>
                <option value="LUXURY">luxury</option>
              </select>
            </div>
            <div className="mr-2">
              <select
                className="btn btn--simple"
                value={department}
                onChange={(e) => setdepartment(e.target.value)}
                name="department"
                id=""
              >
                <option value="" aria-readonly={true} selected disabled>
                  department
                </option>
                <option value="men">men</option>
                <option value="women">women</option>
                <option value="unisex">unisex</option>
              </select>
            </div>
          </div>
        </header>

        <hr />

        <div className="my-2">
          {category && (
            <span className="bg-zinc-200 rounded-lg text-xs text-center py-2 px-4 mr-2 cursor-pointer">
              {category} <span onClick={() => setcategory("")}>X</span>
            </span>
          )}
          {subcategory && (
            <span className="bg-zinc-200 rounded-lg text-xs text-center py-2 px-4 mr-2 cursor-pointer">
              {subcategory} <span onClick={() => setsubcategory("")}>X</span>
            </span>
          )}
          {department && (
            <span className="bg-zinc-200 rounded-lg text-xs text-center py-2 px-4 mr-2 cursor-pointer">
              {department} <span onClick={() => setdepartment("")}>X</span>
            </span>
          )}
          {brand && (
            <span className="bg-zinc-200 rounded-lg text-xs text-center py-2 px-4 mr-2 cursor-pointer">
              {brand} <span onClick={() => removebrandHandler(brand)}>X</span>
            </span>
          )}
          {merchant && (
            <span className="bg-zinc-200 rounded-lg text-xs text-center py-2 px-4 mr-2 cursor-pointer">
              {merchant} <span onClick={() => setmerchant("")}>X</span>
            </span>
          )}
          {productType && (
            <span className="bg-zinc-200 rounded-lg text-xs text-center py-2 px-4 mr-2 cursor-pointer">
              {productType} <span onClick={() => setproductType("")}>X</span>
            </span>
          )}
        </div>

        <div>
          {loading ? (
            <Loader />
          ) : products && products.length > 0 ? (
            <ProductTable
              titles={[
                "image",
                "name",
                "stock",
                "inventory",
                "raw price",
                "status",
                "price",
                "brand",
                "action",
              ]}
              products={products}
            />
          ) : (
            <h1 className="text-center mt-5 mb-5">No products found</h1>
          )}
        </div>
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
      </section>
    </div>
  );
};

export default SeoExport;
