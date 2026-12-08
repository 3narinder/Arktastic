import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import _ from "lodash";
import {
  viewCollection,
  removeProductsFromCollection,
  removeAllProductFromCollection,
} from "../../../../../redux/collection/collectionActions";
import Loader from "../../../../Layout/Loader";

import { listProducts } from "../../../../../redux/products/productActions";
import ReactPaginate from "react-paginate";
import { FiX } from "react-icons/fi";
import { AiOutlineDelete } from "react-icons/ai";
import { FcEmptyTrash } from "react-icons/fc";
import { MdKeyboardArrowDown, MdClose, MdImage, MdRemoveCircle } from "react-icons/md";

import { Table } from "../../../../reusable/reuseableComponents/Table";
import TableData from "../../../../reusable/reuseableComponents/TableData";
import { useParams } from "react-router-dom";
import MyModal from "../../../../reusable/reuseableComponents/MyModal";
const CollectionView = ({ cid }) => {
  // hooks
  const dispatch = useDispatch();
  const collectionState = useSelector((state) => state.collectionState);
  const { collection, loading, success, error, removeLoader } = collectionState;

  const productList = useSelector((state) => state.productList);
  const { loading: productLoading, products, total } = productList;

  const [perPage, setPerPage] = useState(30);
  const [openRemoveModal, setopenRemoveModal] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const [productCheckList, setproductCheckList] = useState([]);

  useEffect(() => {
    if (_.isEmpty(collection)) {
      dispatch(viewCollection(cid));
      fetchProducts();
    }

    if (success) {
      setopenRemoveModal(false);
      let ele = document.getElementsByName("check");
      for (var i = 0; i < ele.length; i++) {
        if (ele[i].type === "checkbox") ele[i].checked = false;
      }
      setproductCheckList([]);
      document.getElementById("checkparent").checked = false;
      fetchProducts();
    }
  }, [collection, currentPage, success]);

  // query
  function handlePageClick({ selected: selectedPage }) {
    setCurrentPage(selectedPage + 1);
  }

  const fetchProducts = () => {
    dispatch(
      listProducts(null, perPage, currentPage, null, null, null, null, null, null, null, null, cid)
    );
  };

  const removeProductHandler = (id) => {
    dispatch(removeProductsFromCollection(cid, [id], null, null));
    fetchProducts();
  };

  const handleChecked = (id, url) => {
    if (productCheckList.find((item) => item.id === id)) {
      let filteredList = productCheckList.filter((item) => item.id !== id);
      setproductCheckList(filteredList);
    } else {
      setproductCheckList([...productCheckList, { id, url }]);
    }
  };

  const selectAll = () => {
    let parent = document.getElementById("checkparent");
    if (parent.checked === true) {
      let ele = document.getElementsByName("check");
      for (let i = 0; i < ele.length; i++) {
        if (ele[i].type === "checkbox") ele[i].checked = true;
      }
      let productList = [];
      for (let product of products) {
        productList.push({ id: product._id, url: product.images[0] ? product.images[0].url : "" });
      }
      setproductCheckList(productList);
    } else {
      let ele = document.getElementsByName("check");
      for (let i = 0; i < ele.length; i++) {
        if (ele[i].type === "checkbox") ele[i].checked = false;
      }
      setproductCheckList([]);
    }
  };

  const handleRemoveAllProduct = () => {
    if (window.confirm("Are you sure ?")) {
      dispatch(removeAllProductFromCollection(cid));
    }
  };
  const handleRemoveProduct = () => {
    let productIds = productCheckList.map((prod) => {
      return prod.id;
    });
    // console.log(productCheckList);
    dispatch(removeProductsFromCollection(cid, productIds, null, null));
  };

  return (
    <div className="bg-white py-4">
      <div className="flex justify-between items-center px-4 pb-4">
        <div>
          <div className="flex justify-between items-center">
            <h1 className="text-2xl mr-6">{collection?.name}</h1>
          </div>
          <h1 className="text-sm text-zinc-500">{collection?.collectionType} Collection</h1>
        </div>
        <img className="h-16 w-48 object-contain rounded" src={collection?.poster} alt="" />
      </div>
      <hr />
      {loading ? (
        <div className="w-full h-full relative">
          <Loader />
        </div>
      ) : (
        <>
          {products?.length >= 1 ? (
            <div>
              <div className="flex items-center justify-end m-4 ">
                <button
                  disabled={productCheckList.length === 0 && true}
                  className="btn bg-blue-100 text-blue-700 mr-4"
                  onClick={() => setopenRemoveModal(true)}
                >
                  Remove Products
                </button>

                <button
                  className="btn relative bg-red-100 lowercase text-sm text-red-700 "
                  onClick={() => handleRemoveAllProduct()}
                >
                  <AiOutlineDelete size={16} className="mr-1" /> all
                </button>
                <MyModal
                  // title={`Add To Collection`}
                  isOpen={openRemoveModal}
                  setIsOpen={setopenRemoveModal}
                >
                  <div className="w-104 ">
                    <div>
                      {/* {success && (
                        <p className="bg-green-50 flex font-medium items-center text-green-700 text-xs capitalize p-3 rounded-md">
                          <AiOutlineCheckCircle size={20} className="mr-2" />
                          products Added to Collection SuccessFully
                        </p>
                      )} */}

                      <section className="mt-3 p-2 ">
                        <div className="flex items-center justify-between">
                          <h5 className="text-xs capitalize font-medium">
                            Product Selected To Remove
                          </h5>
                        </div>
                        {productCheckList.length <= 0 ? (
                          <div className="grid place-items-center h-36">
                            {/* <MdImage size={50} className=" text-blue-200" /> */}
                            <p className="capitalize text-zinc-400 font-normal">
                              No products Selected
                            </p>
                          </div>
                        ) : (
                          <div className="grid grid-cols-6 gap-2 items-center mt-4 overflow-y-auto max-h-60">
                            {productCheckList.map((prod) => (
                              <div className="relative">
                                {prod.url ? (
                                  <img
                                    src={prod.url}
                                    alt="product"
                                    className="h-16 relative  object-contain rounded-sm"
                                  />
                                ) : (
                                  <MdImage size={30} className="my-auto text-blue-200" />
                                )}
                                {/* <MdRemoveCircle
                                  onClick={() => handleChecked(prod.id)}
                                  className="absolute right-6 text-zinc-300 hover:text-red-500 cursor-pointer top-0"
                                /> */}
                              </div>
                            ))}
                          </div>
                        )}
                      </section>
                    </div>
                    <button
                      disabled={productCheckList.length === 0 && true}
                      className="btn--primary ml-auto mt-2"
                      onClick={() => handleRemoveProduct()}
                    >
                      Submit
                    </button>
                  </div>
                </MyModal>
              </div>
              <div
                className={`grid grid-cols-1 ${
                  (removeLoader || productLoading) && "cursor-wait"
                } mt-3`}
              >
                <div className="w-full relative">
                  <input
                    name="checkparent"
                    id="checkparent"
                    type="checkbox"
                    onClick={() => selectAll()}
                    className="px-5 py-2 h-3 w-10 absolute top-4 left-3 border-gray-300 rounded text-indigo-600 focus:ring-indigo-500"
                  />
                  <Table titles={["", "Image", "Name", "Brand", "price"]}>
                    {products &&
                      products?.length > 0 &&
                      products.map((product, i) => (
                        <TableData>
                          <td className="px-5 py-2 text-xs w-10">
                            <input
                              name="check"
                              id="check"
                              type="checkbox"
                              onClick={() =>
                                handleChecked(
                                  product._id,
                                  product.images[0] && product.images[0].url
                                )
                              }
                              className="h-3 w-3 border-gray-300 rounded text-indigo-600 focus:ring-indigo-500"
                            />
                          </td>
                          <td className="px-2 py-2">
                            <img
                              className="w-14"
                              src={product.images[0] && product.images[0].url}
                              alt=""
                            />
                          </td>
                          <td className="px-5 py-2 text-xs">{product.name}</td>
                          <td className="px-5 py-2 text-xs">{product.brand}</td>
                          <td className="px-5 py-2 text-xs">{product.price}</td>
                          <td
                            className={`px-5 py-2 text-xs ${
                              removeLoader ? "cursor-wait" : "cursor-pointer"
                            }  `}
                            onClick={() => removeProductHandler(product._id)}
                          >
                            <FiX size={16} />
                          </td>
                        </TableData>
                      ))}
                  </Table>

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
                </div>
              </div>
            </div>
          ) : (
            <div className="h-96 grid place-content-center place-items-center">
              <FcEmptyTrash size={100} className="opacity-10" />
              <h1 className="capitalize font-light text-lg text-zinc-400 mt-4">
                Collection Is Empty
              </h1>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default CollectionView;
