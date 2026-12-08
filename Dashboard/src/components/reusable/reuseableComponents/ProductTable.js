import moment from "moment";
import PermissionWrapper from "../../../config/PermissionWrapper";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import {
  AiOutlineCloseSquare,
  AiOutlineCheck,
  AiOutlineUser,
} from "react-icons/ai";
import { RiEditBoxLine } from "react-icons/ri";
import { FcRefresh } from "react-icons/fc";
import { useState, lazy } from "react";
import { deleteProduct } from "../../../redux/products/productActions";
import { MArktasticWatcherId } from "../../../config/Reusable";

const MyModal = lazy(() => import("./MyModal"));
const ProductTable = ({
  children,
  titles,
  products,
  selectall,
  checked,
  productCheckList,
  tagChange,
  tagProductDel,
}) => {
  const userState = useSelector((state) => state.userState);
  const { userInfo } = userState;
  const dispatch = useDispatch();

  const [openModal, setOpenModal] = useState(false);
  const [checkedBox, setcheckedBox] = useState([]);
  const [allChecked, setallChecked] = useState(false);

  const [modalIndex, setModalIndex] = useState("");
  const isAdmin = userInfo?.role === "ROLE_ADMIN" || false;

  const handleModal = (index) => {
    setOpenModal(true);
    setModalIndex(index);
  };

  const deleteHandler = (id) => {
    if (!isAdmin) {
      if (window.confirm("Are you sure ?")) {
        dispatch(deleteProduct(id, userInfo.id));
      }
    }
  };

  const handleCheck = (index) => {
    if (checkedBox?.includes(index)) {
      setcheckedBox([...checkedBox.filter((i) => i !== index)]);
    } else {
      setcheckedBox([...checkedBox, index]);
    }
  };

  const handleAllCheck = () => {
    //Used only for UI
    if (allChecked) {
      setcheckedBox([]);
      setallChecked(false);
    } else {
      setallChecked(true);
    }
  };

  console.log(products);

  return (
    <div className="flex flex-col">
      <div className="-my-1 md:overflow-x-auto overflow-x-hidden md:max-w-[100%] max-w-none">
        <div className="py-2 align-middle inline-block min-w-full sm:px-1 lg:px-4">
          <div className="overflow-hidden">
            <table className="divide-y divide-gray-200 min-w-full">
              <thead className="bg-white d product-table-header min-w-full">
                <tr>
                  {checked && (
                    <th
                      scope="col"
                      className="px-2 py-3 text-xs text-center  text-zinc-500 capitalize tracking-wider"
                    >
                      <input
                        name="checkparent"
                        id="checkparent"
                        type="checkbox"
                        onClick={() => {
                          selectall();
                          handleAllCheck();
                        }}
                        className="h-4 w-4 border-gray-300 rounded text-indigo-600 focus:ring-indigo-500"
                      />
                    </th>
                  )}
                  {titles.map((title) => (
                    <th
                      scope="col"
                      className="px-4 py-3 whitespace-nowrap  text-xs text-center font-semibold text-zinc-500 capitalize tracking-wider"
                      key={title}
                    >
                      {title}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200 text-center min-w-full">
                {products?.map((product, index) => (
                  <tr key={product._id} className="product-table">
                    {checked && (
                      <td>
                        <label className="flex relative items-center justify-center check-box">
                          <input
                            name="check"
                            type="checkbox"
                            className={`check appearance-none w-4 h-4 ${
                              allChecked || checkedBox?.includes(index)
                                ? "bg-green-200 border border-green-200"
                                : "bg-zinc-200 border"
                            } `}
                            onClick={() => {
                              checked(
                                product._id,
                                product.images[0] && product.images[0].url
                              );
                              handleCheck(index);
                            }}
                          />
                          {(allChecked || checkedBox?.includes(index)) && (
                            <AiOutlineCheck
                              size={13}
                              className="text-green-900 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
                            />
                          )}
                        </label>
                      </td>
                    )}
                    <td className="px-0 w-32 py-2 whitespace-nowrap ">
                      <div
                        className="flex items-center justify-center"
                        onClick={() => handleModal(index)}
                      >
                        {product?.images?.length > 0 ? (
                          <img
                            className="h-24 px-0 max-h-24 object-contain rounded cursor-pointer"
                            src={
                              product?.images &&
                              product?.images[0] &&
                              product.images[0]?.url
                            }
                            alt=""
                          />
                        ) : (
                          <div></div>
                        )}

                        {modalIndex === index && (
                          <MyModal
                            scrollTo={window.scrollY}
                            title={`Product Details`}
                            isOpen={openModal}
                            setIsOpen={setOpenModal}
                          >
                            <div
                              style={{ width: "38rem" }}
                              className=" max-w-full min-h-48 max-h-96 overflow-y-auto p-1 flex items-center flex-wrap"
                            >
                              {product.images.map((img) => (
                                <img
                                  className="h-36 px-0 mr-2 mb-2 max-h-36 object-contain rounded "
                                  src={img.url}
                                  alt=""
                                />
                              ))}
                              <div className="">
                                <p className="my-3">Title</p>

                                <h4 className="text-zinc-500">
                                  {product.name}
                                </h4>
                                <p className="my-3">Description</p>
                                {/* {product.description.replace(/&nbsp;/," ").replace(/<[^>]+>/ig, "").split('.').map(d=>(
                                  <h4 className="text-zinc-500 mb-2">{d}</h4>
                                ))} */}

                                <h4 className="text-zinc-500 mb-2 text-sm">
                                  {product.description
                                    .replace(/&nbsp;/g, " ")
                                    .replace(/<[^>]+>/gi, "")}
                                </h4>
                              </div>
                            </div>
                          </MyModal>
                        )}
                      </div>
                    </td>

                    <td className="w-44">
                      <div className="px-2 mt-1 ">
                        <div className="text-sm font-normal capitalize  text-zinc-600">
                          {product?.name}
                        </div>
                        <div className="text-sm text-zinc-500">
                          {product?.color}
                        </div>
                        {isAdmin && (
                          <div>
                            <div className="text-xxs text-zinc-400 mt-1">
                              {moment(product?.updatedAt)
                                .startOf("hour")
                                .fromNow()}
                            </div>
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="px-2 py-2  w-20">
                      {isAdmin ? (
                        <span
                          className={`px-2 inline-flex whitespace-nowrap text-xs leading-5 font-medium rounded-full ${
                            product.isActive
                              ? "bg-green-100 text-green-800"
                              : "bg-yellow-100 text-yellow-600"
                          }`}
                        >
                          {product.isActive ? "In Stock" : "Out Of Stock"}
                        </span>
                      ) : (
                        <div>
                          {product?.isDraft ||
                          product?.isDraftReason ===
                            "UNAPPROVED_BY_MERCHANT" ? (
                            <span
                              className="px-2 inline-flex whitespace-nowrap text-xs leading-5 font-semibold rounded-full  ${
                             text-red-800 bg-red-100
                           "
                            >
                              Draft
                            </span>
                          ) : (
                            <span
                              className="px-2 inline-flex whitespace-nowrap text-xs leading-5 font-semibold rounded-full  ${
                           bg-green-100 text-green-800
                          "
                            >
                              {product?.isActive ? "Active" : "N/A"}
                            </span>
                          )}
                        </div>
                      )}
                      {isAdmin && product?.isActiveFalseDate && (
                        <div className="text-xxs text-zinc-400 ">
                          {moment(product?.isActiveFalseDate).format("llll")}
                        </div>
                      )}
                    </td>

                    <td className="px-2 py-2 whitespace-nowrap">
                      {product.sizes &&
                        product.sizes.length > 0 &&
                        product.sizes.map((size) => (
                          <div key={size._id}>
                            <span className="px-2 inline-flex text-xxs leading-5 font-medium rounded-full bg-zinc-50 text-zinc-700">
                              {size.name.endsWith("SIZE")
                                ? size.quantity
                                : size.name + "-" + size.quantity}
                            </span>
                            {product.isUnlimitedStock && (
                              <span className="text-blue-600 text-xs font-bold ml-1">
                                U
                              </span>
                            )}
                          </div>
                        ))}
                    </td>

                    {!isAdmin && (
                      <td className="px-2 py-2 whitespace-nowrap">
                        <div>
                          <span className="px-2 inline-flex text-xs leading-5 font-medium rounded-full bg-zinc-100 text-zinc-500">
                            {product?.productSku || "--"}
                          </span>
                        </div>
                      </td>
                    )}

                    {
                      <td className="px-2 py-2 w-24 whitespace-nowrap text-sm font-medium text-zinc-600">
                        {product.rawPrice.toFixed(2)}
                        {product.merchant === MArktasticWatcherId && (
                          <div className="text-sm">
                            {(product?.rawPrice * 1.65 + 70).toFixed(2)} AUD
                          </div>
                        )}
                      </td>
                    }
                    {isAdmin && (
                      <td className="px-2 py-2 w-28">
                        {product.isDraft ? (
                          <div className="">
                            <span className=" relative whitespace-nowrap px-2 inline-flex text-xs leading-5 font-medium rounded-full bg-red-100 text-red-800">
                              Not Approved
                            </span>
                            <div className="text-xs text-zinc-400 whitespacewrap bottom-5">
                              {product &&
                                product.isDraftReason
                                  ?.split("_")
                                  .join(" ")
                                  .toLowerCase()}
                            </div>
                          </div>
                        ) : (
                          <span className="px-2 inline-flex text-xs leading-5 font-medium rounded-full bg-green-100 text-green-800">
                            Approved
                          </span>
                        )}

                        <div className="mt-2 text-xxs text-zinc-600">
                          <span className="mr-0.5">Sold</span>
                          <b>{product?.soldCount}</b> Times
                        </div>
                      </td>
                    )}

                    {isAdmin && (
                      <td className="px-2 py-2 w-24 whitespace-nowrap text-sm font-medium text-zinc-600">
                        {product.price !== product?.originalPrice ? (
                          <>
                            <span className="line-through mr-1 text-zinc-500">
                              {product?.originalPrice?.toFixed(2)}
                            </span>
                            <span className="font-semibold text-zinc-800">
                              {product.price?.toFixed(2)}
                            </span>
                          </>
                        ) : (
                          product.price?.toFixed(2)
                        )}
                      </td>
                    )}
                    {isAdmin && (
                      <td
                        style={{ color: product?.productTag?.color }}
                        className="px-2 py-2  text-xxs text-zinc-800"
                      >
                        {product?.productTag?.name || "-"}
                      </td>
                    )}

                    <td className="px-2 py-2 text-xxs w-20">{product.brand}</td>
                    <td className="px-2 py-2 mx-auto edit-icon flex lg:mt-7  whitespace-nowrap text-center text-sm font-medium">
                      <div
                        className="flex items-center justify-between mx-auto
                      "
                      >
                        <Link
                          to={`/merchant/product/customer/${
                            product?._id
                          }?name=${product.name}&image=${
                            product?.images &&
                            product?.images[0] &&
                            product?.images[0].url
                          }`}
                          target="_blank"
                        >
                          <AiOutlineUser className="text-blue-400 text-base mb-1 cursor-pointer" />
                        </Link>

                        <div className="flex">
                          {isAdmin ? (
                            <>
                              <PermissionWrapper allowance="W_PRODUCTS">
                                <Link
                                  target="_blank"
                                  to={`/edit/${product._id}?mid=${product.merchant}`}
                                >
                                  <RiEditBoxLine
                                    size={22}
                                    className="lg:ml-5 text-center text-indigo-600 hover:text-indigo-900"
                                  />
                                </Link>
                              </PermissionWrapper>

                              {tagChange && (
                                <FcRefresh
                                  size={20}
                                  className=""
                                  onClick={() => tagChange(product)}
                                />
                              )}

                              {tagProductDel && (
                                <AiOutlineCloseSquare
                                  size={20}
                                  className=""
                                  onClick={() => tagProductDel(product)}
                                />
                              )}
                            </>
                          ) : (
                            !isAdmin && (
                              <>
                                <Link
                                  className="success "
                                  to={`/edit/${product._id}`}
                                  target="_blank"
                                >
                                  <RiEditBoxLine
                                    size={22}
                                    className="lg:ml-5 text-indigo-600 hover:text-indigo-900"
                                  />
                                </Link>
                                <AiOutlineCloseSquare
                                  size={22}
                                  onClick={() => deleteHandler(product?._id)}
                                  className="lg:ml-5 text-center text-red-400 hover:text-red-900"
                                />
                              </>
                            )
                          )}
                        </div>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductTable;
