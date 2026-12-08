import _ from "lodash";
import { useEffect, useState, lazy, useCallback } from "react";
import { FiX } from "react-icons/fi";
import ReactPaginate from "react-paginate";
import { useDispatch, useSelector } from "react-redux";
import { listProducts } from "../../../../../redux/products/productActions";
import { debounce } from "lodash";
import { FcEmptyTrash } from "react-icons/fc";

import {
  addProductsToTag,
  // addProductToTag,
  removeProductFromTag,
  tagReadAction,
  clearTagFromAllProducts,
} from "../../../../../redux/tag/tagActions";
import Loader from "../../../../Layout/Loader";
import Back from "../../../../reusable/Back/Back";

import { debounceDelay } from "../../../../../config/Reusable";
const ProductTable = lazy(() => import("../../../../reusable/reuseableComponents/ProductTable"));
const TagAddProducts = ({ name, id }) => {
  // Hooks
  const dispatch = useDispatch();
  const [perPage, setPerPage] = useState(30);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    dispatch(
      listProducts(
        null,
        perPage,
        currentPage,
        null,
        null,
        null,
        null,
        null,
        null,
        null,
        null,
        null,
        name
      )
    );
  }, [dispatch, name]);

  // useEffect(() => {
  //   debounceSearch(searchQuery);
  // }, [searchQuery, currentPage]);

  // const debounceSearch = useCallback(
  //   debounce((searchQuery) => {
  //     fetchProducts(searchQuery);
  //   }, debounceDelay)
  // );

  // useEffect(() => {
  //   if (singleTag) {
  //     setTimeout(() => {
  //       debounceSearch(searchQuery);
  //     }, 500);
  //   }
  // }, [singleTag]);

  const tagState = useSelector((state) => state.tagState);
  const { singleTag, loading } = tagState;

  const productList = useSelector((state) => state.productList);
  const { loading: productLoading, products, total } = productList;

  // query
  function handlePageClick({ selected: selectedPage }) {
    setCurrentPage(selectedPage + 1);
  }

  const singleProductDelete = (product) => {
    dispatch(removeProductFromTag(id, [product?._id], fetchProducts, null));
  };

  const removeTagFromAll = () => {
    if (window.confirm("Are you sure ?")) {
      dispatch(clearTagFromAllProducts(id));
    }
  };

  const fetchProducts = (searchQuery) => {
    dispatch(
      listProducts(
        (searchQuery = searchQuery?.length > 1 ? searchQuery : null),
        perPage,
        currentPage,
        null,
        null,
        null,
        null,
        null,
        null,
        null,
        null,
        null,
        singleTag?.name
      )
    );
  };

  return (
    <div className="p-2">
      <Back to="/tags" />
      {loading ? (
        <Loader />
      ) : (
        <div className="bg-white p-2 ">
          <div className="mt-5">
            <div className="flex items-start ml-4 mb-4 justify-between">
              <div>
                <h5 className="text-sm text-zinc-600">
                  <span className="text-zinc-500 text-xs">name :</span> {singleTag?.name}
                </h5>
              </div>
              <button
                disabled={loading}
                onClick={() => removeTagFromAll()}
                className="btn bg-red-100 text-red-700"
              >
                remove all
              </button>
            </div>
            {productLoading ? (
              <div className="relative h-40">
                <Loader />
              </div>
            ) : products?.length > 0 ? (
              <>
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
                  tagProductDel={singleProductDelete}
                />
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
              </>
            ) : (
              <div className="h-96 grid place-content-center place-items-center">
                <FcEmptyTrash size={100} className="opacity-10" />
                <h1 className="capitalize font-light text-lg text-zinc-400 mt-4">Tag Is Empty</h1>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default TagAddProducts;
