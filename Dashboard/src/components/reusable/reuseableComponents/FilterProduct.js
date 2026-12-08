/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-unused-vars */
/* eslint-disable jsx-a11y/anchor-is-valid */
// import $ from "jquery";
import { useEffect, useState, useCallback, Fragment } from "react";
import { useSelector, useDispatch } from "react-redux";
import { listDepartments } from "../../../redux/category/categoryActions";
import { useLocation, useNavigate } from "react-router-dom";
import { withRouter } from "../../../middleware/withRouter";
import { debounce } from "lodash";
import { Menu, Dialog, Transition } from "@headlessui/react";
// icons
import { debounceDelay } from "../../../config/Reusable";
import { BiSearch, BiSortAlt2, BiPlus, BiSort, BiDownArrow } from "react-icons/bi";
import {
  BsFillCaretDownFill,
  BsFillCaretUpFill,
  BsFilterLeft,
  BsPlusSquareDotted,
} from "react-icons/bs";
import { AiOutlineCheckCircle } from "react-icons/ai";
import { MdKeyboardArrowDown, MdClose, MdImage, MdRemoveCircle } from "react-icons/md";
import MyModal from "./MyModal";
import {
  listCollections,
  addProductsToCollection,
  removeProductsFromCollection,
} from "../../../redux/collection/collectionActions";
import { addTagToProducts, removeProductFromTag, tagList } from "../../../redux/tag/tagActions";

import Loader from "../../Layout/Loader";
import { bulkApplyUnlimitedStock } from "../../../redux/products/productActions";

const FilterProduct = ({
  isOpenTrigger,
  setisOpenTrigger,
  pathname,

  openNav,
  setopenNav,
  productCheckList,
  setproductCheckList,
  handleChecked,
  setsearch,
  setpagenumber,
  merchant,
  merchantsList,
  setgtin,
}) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const [collectionAddModal, setcollectionAddModal] = useState(false);
  const [collectionSelected, setcollectionSelected] = useState("");
  const [collectionMenu, setcollectionMenu] = useState([false, ""]);

  const [offerTagAddModal, setofferTagAddModal] = useState(false);
  const [offerTagSelected, setofferTagSelected] = useState("");
  const [offerTagExclude, setofferTagExclude] = useState([]);

  const [successMsg, setsuccessMsg] = useState("");

  //[0] for isOpen [1] for menu type
  const [offerTagMenu, setofferTagMenu] = useState([false, ""]);

  const [unlimitedStockModal, setunlimitedStockModal] = useState(false);
  const [unlimitedStockMenu, setunlimitedStockMenu] = useState([false, ""]);

  const [allPagesChecked, setallPagesChecked] = useState(false);

  const [isSearchMode, setisSearchMode] = useState(true);

  /*** Merchant ****/
  // const [category, setCategory] = useState("");

  let querym = new URLSearchParams(location?.search);
  let status = querym.get("status");
  const brandSlug = querym.get("brandSlug");

  const params = new URLSearchParams();

  const productList = useSelector((state) => state.productList);
  const {
    loading,
    category_filters,
    brands_filters,
    tags_filters,
    itemType_filters,
    strap_filters,
    skin_filters,
    ingredient_filters,
    productcategory_filters,
  } = productList;

  const userState = useSelector((state) => state.userState);
  const { userInfo, userData } = userState;

  const collectionState = useSelector((state) => state.collectionState);
  const { collections, loading: collectionLoading, message } = collectionState;

  const tagState = useSelector((state) => state.tagState);
  const { tags, loading: tagsLoading } = tagState;

  const isAdmin = userInfo?.role === "ROLE_ADMIN" || false;

  useEffect(() => {
    dispatch(listDepartments());
  }, []);

  const queryHandler = (names, val) => {
    let url = new URLSearchParams(location?.search);
    let newFilters = JSON.parse(
      '{"' + decodeURI(url).replace(/"/g, '\\"').replace(/&/g, '","').replace(/=/g, '":"') + '"}'
    );

    for (let i = 0; i < names.length; i++) {
      delete newFilters[names[i]];
      params.append(names[i], val[i]);
    }

    Object.keys(newFilters).forEach(function (key) {
      params.append(key, newFilters[key]);
    });
    navigate({
      pathname: pathname,
      search: params.toString(),
    });
  };

  const merchantSelector = (merchant) => {
    params.append("mid", merchant);

    if (isAdmin) {
      status && params.append("status", status);
      navigate({
        pathname: pathname,
        search: `${params.toString()}`,
      });
    } else {
      navigate({
        pathname: pathname,
        search: "mid=" + userData._id + "&" + params.toString(),
      });
    }

    closeFilters();
  };

  const closeFilters = () => {
    setisOpenTrigger(false);
  };

  /** admin ***/
  const clearAllFilters = () => {
    if (isAdmin) {
      navigate({
        pathname: pathname,
        search: "mid=" + merchant?._id,
      });
    } else {
      navigate({
        pathname: pathname,
        search: "mid=" + userData._id,
      });
    }
  };

  const debouncesearch = useCallback(
    debounce((e) => {
      setgtin("");
      setsearch(e);
      setpagenumber(1);
    }, debounceDelay),
    []
  );

  function classNames(...classes) {
    return classes.filter(Boolean).join(" ");
  }

  const handleOpenAddToCol = () => {
    dispatch(listCollections("GROUP"));
    setcollectionAddModal(true);
  };
  const handleOpenAddToOfferTag = () => {
    dispatch(tagList());
    setofferTagAddModal(true);
  };

  const getAppliedFilters = () => {
    var search = location.search.substring(1);
    let filterQuery = JSON.parse(
      '{"' + search.replace(/&/g, '","').replace(/=/g, '":"') + '"}',
      function (key, value) {
        return key === "" ? value : decodeURIComponent(value);
      }
    );
    const { sortby, sortdir, ...restFilters } = filterQuery;
    return restFilters;
  };

  const successMessageHandler = (msg) => {
    setsuccessMsg(msg);
    setTimeout(() => {
      setsuccessMsg(null);
    }, 1000);
  };

  const collectionAddSubmit = () => {
    let productsIds = productCheckList.map((p) => p.id);
    // CASE OF ALL PAGES
    if (document.getElementById("allPages").checked) {
      const appliedFilters = getAppliedFilters();

      dispatch(
        addProductsToCollection(collectionSelected, null, appliedFilters, successMessageHandler)
      );
    } else {
      dispatch(
        addProductsToCollection(collectionSelected, productsIds, null, successMessageHandler)
      );
    }
  };

  const collectionRemoveSubmit = () => {
    let productsIds = productCheckList.map((p) => p.id);
    // CASE OF ALL PAGES
    if (document.getElementById("allPages").checked) {
      const appliedFilters = getAppliedFilters();
      dispatch(
        removeProductsFromCollection(
          collectionSelected,
          null,
          appliedFilters,
          successMessageHandler
        )
      );
    } else {
      dispatch(removeProductsFromCollection(collectionSelected, productsIds, null, null));
    }
  };

  const offerTagAddSubmit = () => {
    let productsIds = productCheckList.map((p) => p.id);

    // CASE OF ALL PAGES
    if (document.getElementById("allPages").checked) {
      const appliedFilters = getAppliedFilters();
      let TagExclude = null;

      // if (offerTagExclude?.includes(offerTagSelected)) {
      //   window.alert("you have selected and excluded same tag");
      //   return;
      // }

      if (offerTagExclude.length > 0) {
        TagExclude = offerTagExclude;
      }
      dispatch(
        addTagToProducts(offerTagSelected, null, appliedFilters, TagExclude, successMessageHandler)
      );
    } else {
      dispatch(addTagToProducts(offerTagSelected, productsIds, null, null, successMessageHandler));
    }
  };

  const offerTagRemoveSubmit = () => {
    let productsIds = productCheckList.map((p) => p.id);
    // CASE OF ALL PAGES
    if (document.getElementById("allPages").checked) {
      const appliedFilters = getAppliedFilters();
      dispatch(removeProductFromTag(offerTagSelected, null, null, appliedFilters));
    } else {
      dispatch(removeProductFromTag(offerTagSelected, productsIds));
    }
  };

  const setGtinHandler = (e) => {
    setgtin(e);
    setsearch("");
    setpagenumber(1);
  };

  const unlimitedStockUpdate = (type) => {
    let products = productCheckList.map((p) => p.id);

    // CASE OF ALL PAGES
    if (document.getElementById("allPages").checked) {
      const appliedFilters = getAppliedFilters();
      dispatch(bulkApplyUnlimitedStock({ appliedFilters, type }));
    } else {
      dispatch(bulkApplyUnlimitedStock({ products, type }));
    }

    setunlimitedStockModal(false);
  };

  return (
    <>
      <div className="mx-1 flex flex-col md:flex-row items-center justify-between mt-6 mb-4 max-w-full">
        <div className="relative mr-2 w-full overflow-hidden ">
          <BiSearch className="absolute left-2 top-1/2 transform -translate-y-1/2 text-zinc-400" />
          <input
            className={`placeholder-opacity-75 focus:outline-none w-full text-sm text-black placeholder-gray-500 border ${
              isSearchMode ? "border-gray-200" : "border-red-200"
            } rounded-md py-2 pl-10`}
            type="text"
            placeholder={`${isSearchMode ? "Search with product name, sku, brand" : "GTIN Match"}`}
            onChange={(e) =>
              isSearchMode ? debouncesearch(e.target.value) : setGtinHandler(e.target.value)
            }
          />
          {isAdmin && (
            <span
              className="bg-zinc-200 absolute top-1/2 -right-4 transform -translate-y-1/2 -translate-x-1/2 cursor-pointer py-2.5 px-2"
              onClick={() => setisSearchMode((isSearchMode) => !isSearchMode)}
            >
              {isSearchMode ? <BsFillCaretDownFill /> : <BsFillCaretUpFill />}
            </span>
          )}
        </div>
        <div>
          {productCheckList.length >= 1 && (
            <div className="whitespace-nowrap mr-2">
              {/* <BiPlus size={19} className="mr-2 text-zinc-600" /> Add To */}
              <Menu as="div" className="relative inline-block text-left ">
                <div>
                  <Menu.Button className="btn--outline outline--green ">
                    <BiPlus size={17} className="mr-2" />
                    Update
                  </Menu.Button>
                </div>

                <Transition
                  as={Fragment}
                  enter="transition ease-out duration-100"
                  enterFrom="transform opacity-0 scale-95"
                  enterTo="transform opacity-100 scale-100"
                  leave="transition ease-in duration-75"
                  leaveFrom="transform opacity-100 scale-100"
                  leaveTo="transform opacity-0 scale-95"
                >
                  <Menu.Items className="z-40 origin-top-right absolute -right-20 md:right-0 mt-2 w-56 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 focus:outline-none">
                    <div className="overflow-y-scroll max-h-60 px-2 py-4">
                      <Menu.Item>
                        {({ active }) => (
                          <div>
                            <p
                              href="#"
                              onClick={() => {
                                setunlimitedStockMenu([true, "add"]);
                                setunlimitedStockModal(true);
                              }}
                              className="text-zinc-700 cursor-pointer
                                block px-4 py-2 text-sm capitalize hover:bg-zinc-100 rounded-md mx-2"
                            >
                              Manage Unlimited Stock
                            </p>
                          </div>
                        )}
                      </Menu.Item>
                    </div>
                  </Menu.Items>
                </Transition>
              </Menu>
            </div>
          )}

          <MyModal
            // title={`Add To Collection`}
            isOpen={unlimitedStockModal}
            setIsOpen={(close) => {
              setunlimitedStockModal(close);
              setallPagesChecked(false);
            }}
          >
            <div className="w-104 ">
              <div>
                {successMsg && (
                  <p className="bg-green-50 flex font-medium items-center text-green-700 text-xs capitalize p-3 rounded-md">
                    <AiOutlineCheckCircle size={20} className="mr-2" />
                    {successMsg}
                  </p>
                )}

                <section className="mt-3 p-2 ">
                  <div className="flex items-center justify-between">
                    <h5 className="text-xs capitalize font-medium">Product Selected</h5>

                    <div className="flex items-center">
                      <input
                        id="allPages"
                        className="check"
                        type="checkbox"
                        onClick={() => setallPagesChecked(!allPagesChecked)}
                      />
                      <p className="text-xs ml-2 font-medium">All Pages</p>
                    </div>
                  </div>
                  {productCheckList.length <= 0 ? (
                    <div className="grid place-items-center h-36">
                      <MdImage size={50} className=" text-blue-200" />
                      <p className="capitalize text-zinc-400 font-normal">No products Selected</p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-6 gap-2 items-center mt-4 overflow-y-auto max-h-60">
                      {productCheckList.map((prod) => (
                        <div key={prod.url} className="relative">
                          {prod.url ? (
                            <img
                              src={prod.url}
                              alt="product"
                              className="h-16 relative  object-contain rounded-sm"
                            />
                          ) : (
                            <MdImage size={30} className="my-auto text-blue-200" />
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </section>
              </div>

              <div className="w-full flex items-center justify-between">
                <button
                  disabled={productCheckList.length === 0 && true}
                  className="btn--primary mt-2"
                  onClick={() => unlimitedStockUpdate("add")}
                >
                  Unlimited Stock
                </button>
                <button
                  disabled={productCheckList.length === 0 && true}
                  className="btn bg-red-50 text-red-700 mt-2"
                  onClick={() => unlimitedStockUpdate("remove")}
                >
                  Regular Stock
                </button>
              </div>
            </div>
          </MyModal>
        </div>

        {isAdmin && (
          <div>
            {productCheckList.length >= 1 && (
              <div className="whitespace-nowrap mr-2">
                {/* <BiPlus size={19} className="mr-2 text-zinc-600" /> Add To */}
                <Menu as="div" className="relative inline-block text-left ">
                  <div>
                    <Menu.Button className="btn--outline outline--green ">
                      <BiPlus size={17} className="mr-2" />
                      Add To
                    </Menu.Button>
                  </div>

                  {!collectionAddModal && !offerTagAddModal && (
                    <Transition
                      as={Fragment}
                      enter="transition ease-out duration-100"
                      enterFrom="transform opacity-0 scale-95"
                      enterTo="transform opacity-100 scale-100"
                      leave="transition ease-in duration-75"
                      leaveFrom="transform opacity-100 scale-100"
                      leaveTo="transform opacity-0 scale-95"
                    >
                      <Menu.Items className="z-40 origin-top-right absolute -right-20 md:right-0 mt-2 w-56 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 focus:outline-none">
                        <div className="overflow-y-scroll max-h-60 px-2 py-4">
                          <Menu.Item>
                            {({ active }) => (
                              <>
                                <div>
                                  <p
                                    href="#"
                                    onClick={() => setcollectionMenu([!offerTagMenu[0], ""])}
                                    className="text-zinc-700 cursor-pointer
                                block px-4 py-2 text-sm capitalize hover:bg-zinc-100 rounded-md mx-2"
                                  >
                                    Collection
                                  </p>
                                  {collectionMenu[0] && (
                                    <>
                                      <span
                                        className="text-zinc-500 cursor-pointer
                                block px-4 py-2 text-xs capitalize hover:bg-blue-50 rounded-sm ml-4"
                                        onClick={() => {
                                          setcollectionMenu([true, "add"]);
                                          handleOpenAddToCol();
                                        }}
                                      >
                                        add Collection
                                      </span>
                                      <span
                                        className="text-zinc-500 cursor-pointer
                                block px-4 py-2 text-xs capitalize hover:bg-blue-50 rounded-sm ml-4"
                                        onClick={() => {
                                          setcollectionMenu([true, "remove"]);
                                          handleOpenAddToCol();
                                        }}
                                      >
                                        remove Collection
                                      </span>
                                    </>
                                  )}
                                </div>
                                <div>
                                  <p
                                    href="#"
                                    onClick={() => setofferTagMenu([!offerTagMenu[0], ""])}
                                    className="text-zinc-700 cursor-pointer
                                block px-4 py-2 text-sm capitalize hover:bg-zinc-100 rounded-md mx-2"
                                  >
                                    Tags
                                  </p>
                                  {offerTagMenu[0] && (
                                    <>
                                      <span
                                        className="text-zinc-500 cursor-pointer
                                block px-4 py-2 text-xs capitalize hover:bg-blue-50 rounded-sm ml-4"
                                        onClick={() => {
                                          setofferTagMenu([true, "add"]);
                                          handleOpenAddToOfferTag();
                                        }}
                                      >
                                        add tag
                                      </span>
                                      <span
                                        className="text-zinc-500 cursor-pointer
                                block px-4 py-2 text-xs capitalize hover:bg-blue-50 rounded-sm ml-4"
                                        onClick={() => {
                                          setofferTagMenu([true, "remove"]);
                                          handleOpenAddToOfferTag();
                                        }}
                                      >
                                        remove tag
                                      </span>
                                    </>
                                  )}
                                </div>
                              </>
                            )}
                          </Menu.Item>
                        </div>
                      </Menu.Items>
                    </Transition>
                  )}
                </Menu>
              </div>
            )}

            {/* unlimited Stock Modal */}

            <MyModal
              // title={`Add To Collection`}
              isOpen={collectionAddModal}
              setIsOpen={setcollectionAddModal}
            >
              {collectionLoading ? (
                <div className="relative w-104 h-96">
                  <Loader />
                </div>
              ) : (
                <div className="w-104 ">
                  <div>
                    {successMsg && (
                      <p className="bg-green-50 flex font-medium items-center text-green-700 text-xs capitalize p-3 rounded-md">
                        <AiOutlineCheckCircle size={20} className="mr-2" />
                        {successMsg}
                      </p>
                    )}
                    <h5 className="text-base capitalize font-semibold my-3">
                      available collection
                    </h5>
                    <div className="grid grid-cols-4 gap-y-4 gap-x-3">
                      {collections.map((col) => (
                        <div key={col._id}>
                          <div
                            onClick={() => setcollectionSelected(col._id)}
                            className={` rounded-smn border-2 border-transparent relative cursor-pointer p-1 ${
                              collectionSelected === col._id &&
                              "border-solid border-2 border-blue-700 p-1 shadow-none"
                            }`}
                          >
                            <img
                              src={col.poster}
                              alt={col.name}
                              className="h-16 w-40 object-cover rounded-sm "
                            />
                            <p className="text-xxs whitespace-nowrap mt-2 lowercase opacity-80 text-center">
                              {col.name}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                    <section className="mt-3 p-2 ">
                      <div className="flex items-center justify-between">
                        <h5 className="text-xs capitalize font-medium">Product Selected</h5>

                        <div className="flex items-center">
                          <input id="allPages" className="check" type="checkbox" />
                          <p className="text-xs ml-2 font-medium">All Pages</p>
                        </div>
                      </div>
                      {productCheckList.length <= 0 ? (
                        <div className="grid place-items-center h-36">
                          <MdImage size={50} className=" text-blue-200" />
                          <p className="capitalize text-zinc-400 font-normal">
                            No products Selected
                          </p>
                        </div>
                      ) : (
                        <div className="grid grid-cols-6 gap-2 items-center mt-4 overflow-y-auto max-h-60">
                          {productCheckList.map((prod) => (
                            <div key={prod.url} className="relative">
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

                  {collectionMenu[1] === "add" ? (
                    <button
                      disabled={(productCheckList.length === 0 || !collectionSelected) && true}
                      className="btn--primary ml-auto mt-2"
                      onClick={collectionAddSubmit}
                    >
                      Add to Collection
                    </button>
                  ) : (
                    <button
                      disabled={(productCheckList.length === 0 || !collectionSelected) && true}
                      className="btn--primary ml-auto mt-2"
                      onClick={collectionRemoveSubmit}
                    >
                      Remove from collection
                    </button>
                  )}
                </div>
              )}
            </MyModal>
            <MyModal
              // title={`Add To Collection`}
              isOpen={offerTagAddModal}
              setIsOpen={(close) => {
                setofferTagExclude([]);
                setofferTagAddModal(close);
                setallPagesChecked(false);
                setofferTagSelected(null);
              }}
            >
              {tagsLoading && !offerTagMenu[0] ? (
                <div className="relative w-104 h-96">
                  <Loader />
                </div>
              ) : (
                <div className="w-104 ">
                  <div>
                    {successMsg && (
                      <p className="bg-green-50 flex font-medium items-center text-green-700 text-xs capitalize p-3 rounded-md">
                        <AiOutlineCheckCircle size={20} className="mr-2" />
                        {successMsg}
                      </p>
                    )}
                    <h5 className="text-base capitalize font-semibold my-3">available Tags</h5>
                    <div className="grid grid-cols-4 gap-y-4 gap-x-3">
                      {tags?.map((tag) => (
                        <div key={tag._id}>
                          <div
                            onClick={() => setofferTagSelected(tag._id)}
                            // style={{
                            //   backgroundColor: tag.color,
                            // }}
                            className={`bg-zinc-100 rounded-md h-10 border-2 border-transparent flex items-center justify-center relative cursor-pointer p-1 ${
                              offerTagSelected === tag._id &&
                              "border-solid border-2 border-blue-600 p-1 shadow-none"
                            }`}
                          >
                            {/* <img
                              src={col.poster}
                              alt={col.name}
                              className="h-16 w-40 object-cover rounded-sm "
                            /> */}
                            <p className="text-sm text-black font-base capitalize h-full whitespace-nowrap mt-2 opacity-80 text-center">
                              {tag.name}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                    {offerTagExclude.length > 0 && (
                      <section className="mt-3 p-2 ">
                        <h5 className="text-xs capitalize font-medium">Excluded Tags</h5>
                        <div className="grid grid-cols-5 gap-y-2 mt-1 gap-x-1">
                          {offerTagExclude?.map((tag) => (
                            <p
                              key={tag}
                              className="text-xs bg-zinc-100 rounded w-28 flex items-center justify-center text-black font-base capitalize h-full whitespace-nowrap mt-2 opacity-80 text-center"
                            >
                              {tag}
                            </p>
                          ))}
                        </div>
                      </section>
                    )}
                    <section className="mt-3 p-2 ">
                      <div className="flex items-center justify-between">
                        <h5 className="text-xs capitalize font-medium">Product Selected</h5>

                        <div className="flex items-center">
                          <input
                            id="allPages"
                            className="check"
                            type="checkbox"
                            onClick={() => setallPagesChecked(!allPagesChecked)}
                          />
                          <p className="text-xs ml-2 font-medium">All Pages</p>
                        </div>
                      </div>
                      {productCheckList.length <= 0 ? (
                        <div className="grid place-items-center h-36">
                          <MdImage size={50} className=" text-blue-200" />
                          <p className="capitalize text-zinc-400 font-normal">
                            No products Selected
                          </p>
                        </div>
                      ) : (
                        <div className="grid grid-cols-6 gap-2 items-center mt-4 overflow-y-auto max-h-60">
                          {productCheckList.map((prod) => (
                            <div key={prod.url} className="relative">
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
                  <div className="w-full flex items-center justify-between">
                    {offerTagMenu[1] === "add" ? (
                      <>
                        {allPagesChecked && (
                          <select
                            onChange={(e) => {
                              !offerTagExclude?.includes(e.target.value) &&
                                setofferTagExclude([...offerTagExclude, e.target.value]);
                            }}
                            className="btn--simple block text-center"
                            name="type"
                            label="type"
                          >
                            <option value="" selected disabled>
                              Exclude Tag
                            </option>
                            {tags?.map((tag) => (
                              <option key={tag.name} className="text-center" value={tag.name}>
                                {tag.name}
                              </option>
                            ))}
                          </select>
                        )}
                        <button
                          disabled={(productCheckList.length === 0 || !offerTagSelected) && true}
                          className="btn--primary mt-2"
                          onClick={offerTagAddSubmit}
                        >
                          Add Tag
                        </button>
                      </>
                    ) : (
                      <button
                        disabled={(productCheckList.length === 0 || !offerTagSelected) && true}
                        className="btn bg-red-50 text-red-700 mt-2"
                        onClick={offerTagRemoveSubmit}
                      >
                        Remove Tag
                      </button>
                    )}
                  </div>
                </div>
              )}
            </MyModal>
          </div>
        )}
        <div className="mt-2 md:mt-0 flex items-center caret-transparent">
          <div>
            <Menu as="div" className="relative inline-block text-left mr-2">
              <div>
                <Menu.Button className="btn--outline outline--green">
                  Brands <MdKeyboardArrowDown size={19} className="ml-2" />
                </Menu.Button>
              </div>

              <Transition
                as={Fragment}
                enter="transition ease-out duration-100"
                enterFrom="transform opacity-0 scale-95"
                enterTo="transform opacity-100 scale-100"
                leave="transition ease-in duration-75"
                leaveFrom="transform opacity-100 scale-100"
                leaveTo="transform opacity-0 scale-95"
              >
                <Menu.Items className="z-40 origin-top-right absolute -right-20 md:right-0 mt-2 w-56 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 focus:outline-none">
                  <div className="py-1 overflow-y-scroll max-h-60">
                    {brands_filters
                      ?.sort((a, b) => (a._id > b._id ? 1 : b._id > a._id ? -1 : 0))
                      ?.map((brandItem) => (
                        <Menu.Item>
                          {({ active }) => (
                            <p
                              key={brandItem._id}
                              onClick={() => queryHandler(["brandSlug"], [brandItem._id])}
                              className={classNames(
                                active || brandItem._id == brandSlug
                                  ? "bg-zinc-100 text-zinc-900"
                                  : "text-zinc-600 font-extralight",
                                "block px-4 py-2 text-sm cursor-pointer"
                              )}
                            >
                              {brandItem._id}
                            </p>
                          )}
                        </Menu.Item>
                      ))}
                  </div>
                </Menu.Items>
              </Transition>
            </Menu>
          </div>

          <div>
            <Menu as="div" className="relative inline-block text-left ">
              <div>
                <Menu.Button className="btn--outline outline--green ">
                  Sort
                  <BiSort size={17} className="ml-2" />
                </Menu.Button>
              </div>

              <Transition
                as={Fragment}
                enter="transition ease-out duration-100"
                enterFrom="transform opacity-0 scale-95"
                enterTo="transform opacity-100 scale-100"
                leave="transition ease-in duration-75"
                leaveFrom="transform opacity-100 scale-100"
                leaveTo="transform opacity-0 scale-95"
              >
                <Menu.Items className="z-40 origin-top-right absolute -right-20 md:right-0 mt-2 w-56 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 focus:outline-none">
                  <div className="py-1 overflow-y-scroll max-h-60">
                    <Menu.Item>
                      {({ active }) => (
                        <>
                          <p
                            href="#"
                            onClick={() => queryHandler(["sortby", "sortdir"], ["createdAt", "1"])}
                            className={classNames(
                              active ? "bg-zinc-100 text-zinc-900" : "text-zinc-700",
                              "block px-4 py-2 text-sm capitalize cursor-pointer "
                            )}
                          >
                            Default (Newest)
                          </p>
                          <p
                            href="#"
                            onClick={() => queryHandler(["sortby", "sortdir"], ["name", "1"])}
                            className={classNames(
                              active ? "bg-zinc-100 text-zinc-900" : "text-zinc-700",
                              "block px-4 py-2 text-sm capitalize cursor-pointer "
                            )}
                          >
                            Alphabet A-Z
                          </p>
                          <p
                            href="#"
                            onClick={() => queryHandler(["sortby", "sortdir"], ["name", "-1"])}
                            className={classNames(
                              active ? "bg-zinc-100 text-zinc-900" : "text-zinc-700",
                              "block px-4 py-2 text-sm capitalize cursor-pointer "
                            )}
                          >
                            Alphabet Z-A
                          </p>
                          <p
                            href="#"
                            onClick={() => queryHandler(["sortby", "sortdir"], ["price", "-1"])}
                            className={classNames(
                              active ? "bg-zinc-100 text-zinc-900" : "text-zinc-700",
                              "block px-4 py-2 text-sm capitalize cursor-pointer "
                            )}
                          >
                            price low to high
                          </p>
                          <p
                            href="#"
                            onClick={() => queryHandler(["sortby", "sortdir"], ["price", "1"])}
                            className={classNames(
                              active ? "bg-zinc-100 text-zinc-900" : "text-zinc-700",
                              "block px-4 py-2 text-sm capitalize cursor-pointer "
                            )}
                          >
                            price high to low
                          </p>
                          <p
                            href="#"
                            onClick={() =>
                              queryHandler(["sortby", "sortdir"], ["totalStockCount", "-1"])
                            }
                            className={classNames(
                              active ? "bg-zinc-100 text-zinc-900" : "text-zinc-700",
                              "block px-4 py-2 text-sm capitalize cursor-pointer "
                            )}
                          >
                            Highest stock
                          </p>
                          <p
                            href="#"
                            onClick={() =>
                              queryHandler(["sortby", "sortdir"], ["totalStockCount", "1"])
                            }
                            className={classNames(
                              active ? "bg-zinc-100 text-zinc-900" : "text-zinc-700",
                              "block px-4 py-2 text-sm capitalize cursor-pointer "
                            )}
                          >
                            Lowest stock
                          </p>
                        </>
                      )}
                    </Menu.Item>
                  </div>
                </Menu.Items>
              </Transition>
            </Menu>
          </div>

          <span className="ml-3 mr-2 ">
            <button
              type="button"
              onClick={() => setopenNav(true)}
              className="btn--outline outline--green"
            >
              <BsFilterLeft className="mr-2" />
              Filters
            </button>
          </span>
        </div>
      </div>
      <Transition.Root show={openNav} as={Fragment}>
        <Dialog as="div" className="z-50 fixed inset-0 overflow-hidden" onClose={setopenNav}>
          <div className="absolute inset-0 overflow-hidden">
            <Transition.Child
              as={Fragment}
              enter="ease-in-out duration-500"
              enterFrom="opacity-0"
              enterTo="opacity-100"
              leave="ease-in-out duration-500"
              leaveFrom="opacity-100"
              leaveTo="opacity-0"
            >
              <Dialog.Overlay className="absolute inset-0 bg-zinc-500 bg-opacity-75 transition-opacity" />
            </Transition.Child>

            <div className="fixed inset-y-0 right-0 pl-10 max-w-full flex">
              <Transition.Child
                as={Fragment}
                enter="transform transition ease-in-out duration-500 sm:duration-700"
                enterFrom="translate-x-full"
                enterTo="translate-x-0"
                leave="transform transition ease-in-out duration-500 sm:duration-700"
                leaveFrom="translate-x-0"
                leaveTo="translate-x-full"
              >
                <div className="w-screen max-w-sm caret-transparent">
                  <div className="h-full flex flex-col bg-white shadow-xl overflow-y-scroll">
                    <div className="flex-1 py-6 overflow-y-auto overflow-x-hidden px-4 sm:px-6">
                      <div className="flex items-start justify-between relative">
                        <Dialog.Title className="text-lg font-medium text-zinc-900">
                          Product Filters
                        </Dialog.Title>
                        <div className="h-7 flex items-center justify-end absolute -right-4">
                          <button
                            type="button"
                            className="p-3 mr-1 text-zinc-400 hover:text-zinc-500"
                            onClick={() => setopenNav(false)}
                          >
                            <span className="sr-only">Close panel</span>
                            <MdClose size={22} />
                          </button>
                        </div>
                      </div>

                      <div className="mt-8">
                        <div className="flow-root">
                          <div className="sidenav__options">
                            {/* Department */}
                            <div className="producttype">
                              <div className="font-semibold text-zinc-700 flex items-center justify-between">
                                <h4 className="font-semibold ">Department</h4>
                                <MdKeyboardArrowDown color="#9CA3AF" size={25} />
                              </div>
                              <div className="list-none my-4 ">
                                <li onClick={() => queryHandler(["department"], ["MEN"])}>
                                  <h5 className="p-1 capitalize text-zinc-500 font-small text-sm cursor-pointer">
                                    men
                                  </h5>
                                </li>
                                <li onClick={() => queryHandler(["department"], ["WOMEN"])}>
                                  <h5 className="p-1 capitalize text-zinc-500 font-small text-sm cursor-pointer">
                                    women
                                  </h5>
                                </li>
                              </div>
                            </div>

                            {/* Category  */}
                            <div className="producttype mt-2">
                              <div className="font-semibold text-zinc-700 flex items-center justify-between">
                                <h4 className="font-semibold ">Unlimited Stock?</h4>
                                <MdKeyboardArrowDown color="#9CA3AF" size={25} />
                              </div>
                              <div className="list-none my-4 ">
                                <li onClick={() => queryHandler(["isUnlimitedStock"], [true])}>
                                  <h5 className="p-1 capitalize text-zinc-800 font-small text-sm cursor-pointer">
                                    True
                                  </h5>
                                </li>
                                <li onClick={() => queryHandler(["isUnlimitedStock"], [false])}>
                                  <h5 className="p-1 capitalize text-zinc-800 font-small text-sm cursor-pointer">
                                    False
                                  </h5>
                                </li>
                              </div>
                            </div>

                            {/* Category  */}
                            <div className="producttype mt-2">
                              <div className="font-semibold text-zinc-700 flex items-center justify-between">
                                <h4 className="font-semibold ">Categories</h4>
                                <MdKeyboardArrowDown color="#9CA3AF" size={25} />
                              </div>
                              <div className="list-none my-4 ">
                                {category_filters?.length > 0 &&
                                  category_filters?.map((cat) => (
                                    <li
                                      onClick={() => queryHandler(["category"], [cat._id])}
                                      key={cat._id}
                                    >
                                      <h5 className="p-1 capitalize text-zinc-800 font-small text-sm cursor-pointer">
                                        {cat._id}
                                      </h5>
                                    </li>
                                  ))}
                              </div>
                            </div>

                            {/* Brands  */}
                            {brands_filters?.length > 1 && (
                              <div className="mt-2">
                                <div className="font-semibold text-zinc-700 flex items-center justify-between">
                                  <h4 className="font-semibold ">Brands</h4>
                                  <MdKeyboardArrowDown color="#9CA3AF" size={25} />
                                </div>
                                {
                                  <div className="list-none my-4">
                                    {brands_filters
                                      ?.sort((a, b) => (a._id > b._id ? 1 : b._id > a._id ? -1 : 0))
                                      .map((brandSlug) => (
                                        <ul className="flex items-center" key={brandSlug._id}>
                                          <li
                                            onClick={() =>
                                              queryHandler(["brandSlug"], [brandSlug._id])
                                            }
                                            className="input__label"
                                            for={brandSlug._id}
                                          >
                                            <h5 className="p-1 capitalize text-zinc-500 font-small text-sm cursor-pointer">
                                              {brandSlug._id}
                                            </h5>
                                          </li>
                                        </ul>
                                      ))}
                                  </div>
                                }
                              </div>
                            )}
                            {/* Tags  */}
                            {isAdmin && tags_filters?.length > 0 && (
                              <div className="mt-2">
                                <div className="font-semibold text-zinc-700 flex items-center justify-between">
                                  <h4 className="font-semibold ">Tags</h4>
                                  <MdKeyboardArrowDown color="#9CA3AF" size={25} />
                                </div>
                                {
                                  <div className="list-none my-4">
                                    {tags_filters
                                      ?.sort((a, b) => (a._id > b._id ? 1 : b._id > a._id ? -1 : 0))
                                      .map((tag) => (
                                        <ul className="flex items-center" key={tag._id}>
                                          <li
                                            onClick={() => queryHandler(["tag"], [tag._id])}
                                            className="input__label"
                                            for={tag._id}
                                          >
                                            <h5 className="p-1 capitalize text-zinc-500 font-small text-sm cursor-pointer">
                                              {tag._id}
                                            </h5>
                                          </li>
                                        </ul>
                                      ))}
                                  </div>
                                }
                              </div>
                            )}

                            {/* itemType  */}
                            {isAdmin && itemType_filters?.length > 1 && (
                              <div className="mt-2">
                                <div className="font-semibold text-zinc-700 flex items-center justify-between">
                                  <h4 className="font-semibold ">ItemType</h4>
                                  <MdKeyboardArrowDown color="#9CA3AF" size={25} />
                                </div>
                                {
                                  <div className="list-none my-4">
                                    {itemType_filters
                                      ?.sort((a, b) => (a._id > b._id ? 1 : b._id > a._id ? -1 : 0))
                                      .map((itemType) => (
                                        <ul className="flex items-center" key={itemType._id}>
                                          <li
                                            onClick={() =>
                                              queryHandler(["itemType"], [itemType._id])
                                            }
                                            className="input__label"
                                            for={itemType._id}
                                          >
                                            <h5 className="p-1 capitalize text-zinc-500 font-small text-sm cursor-pointer">
                                              {itemType._id}
                                            </h5>
                                          </li>
                                        </ul>
                                      ))}
                                  </div>
                                }
                              </div>
                            )}

                            {/* productcategory  */}
                            {isAdmin && productcategory_filters?.length > 1 && (
                              <div className="mt-2">
                                <div className="font-semibold text-zinc-700 flex items-center justify-between">
                                  <h4 className="font-semibold ">productcategory</h4>
                                  <MdKeyboardArrowDown color="#9CA3AF" size={25} />
                                </div>
                                {
                                  <div className="list-none my-4">
                                    {productcategory_filters
                                      ?.sort((a, b) => (a._id > b._id ? 1 : b._id > a._id ? -1 : 0))
                                      .map((productcategory) => (
                                        <ul className="flex items-center" key={productcategory._id}>
                                          <li
                                            onClick={() =>
                                              queryHandler(
                                                ["productcategory"],
                                                [productcategory._id]
                                              )
                                            }
                                            className="input__label"
                                            for={productcategory._id}
                                          >
                                            <h5 className="p-1 capitalize text-zinc-500 font-small text-sm cursor-pointer">
                                              {productcategory._id}
                                            </h5>
                                          </li>
                                        </ul>
                                      ))}
                                  </div>
                                }
                              </div>
                            )}

                            {/* producttype  */}
                            {/* {isAdmin && producttype_filters?.length > 1 && (
                              <div className="mt-2">
                                <div className="font-semibold text-zinc-700 flex items-center justify-between">
                                  <h4 className="font-semibold ">producttype</h4>
                                  <MdKeyboardArrowDown color="#9CA3AF" size={25} />
                                </div>
                                {
                                  <div className="list-none my-4">
                                    {producttype_filters
                                      ?.sort((a, b) => (a._id > b._id ? 1 : b._id > a._id ? -1 : 0))
                                      .map((producttype) => (
                                        <ul className="flex items-center" key={producttype._id}>
                                          <li
                                            onClick={() =>
                                              queryHandler(["producttype"], [producttype._id])
                                            }
                                            className="input__label"
                                            for={producttype._id}
                                          >
                                            <h5 className="p-1 capitalize text-zinc-500 font-small text-sm cursor-pointer">
                                              {producttype._id}
                                            </h5>
                                          </li>
                                        </ul>
                                      ))}
                                  </div>
                                }
                              </div>
                            )} */}

                            {/* strap  */}
                            {isAdmin && strap_filters?.length > 1 && (
                              <div className="mt-2">
                                <div className="font-semibold text-zinc-700 flex items-center justify-between">
                                  <h4 className="font-semibold ">strap</h4>
                                  <MdKeyboardArrowDown color="#9CA3AF" size={25} />
                                </div>
                                {
                                  <div className="list-none my-4">
                                    {strap_filters
                                      ?.sort((a, b) => (a._id > b._id ? 1 : b._id > a._id ? -1 : 0))
                                      .map((strap) => (
                                        <ul className="flex items-center" key={strap._id}>
                                          <li
                                            onClick={() => queryHandler(["strap"], [strap._id])}
                                            className="input__label"
                                            for={strap._id}
                                          >
                                            <h5 className="p-1 capitalize text-zinc-500 font-small text-sm cursor-pointer">
                                              {strap._id}
                                            </h5>
                                          </li>
                                        </ul>
                                      ))}
                                  </div>
                                }
                              </div>
                            )}

                            {/* skin  */}
                            {isAdmin && skin_filters?.length > 1 && (
                              <div className="mt-2">
                                <div className="font-semibold text-zinc-700 flex items-center justify-between">
                                  <h4 className="font-semibold ">skin</h4>
                                  <MdKeyboardArrowDown color="#9CA3AF" size={25} />
                                </div>
                                {
                                  <div className="list-none my-4">
                                    {skin_filters
                                      ?.sort((a, b) => (a._id > b._id ? 1 : b._id > a._id ? -1 : 0))
                                      .map((skin) => (
                                        <ul className="flex items-center" key={skin._id}>
                                          <li
                                            onClick={() => queryHandler(["skin"], [skin._id])}
                                            className="input__label"
                                            for={skin._id}
                                          >
                                            <h5 className="p-1 capitalize text-zinc-500 font-small text-sm cursor-pointer">
                                              {skin._id}
                                            </h5>
                                          </li>
                                        </ul>
                                      ))}
                                  </div>
                                }
                              </div>
                            )}

                            {/* ingredient  */}
                            {isAdmin && ingredient_filters?.length > 1 && (
                              <div className="mt-2">
                                <div className="font-semibold text-zinc-700 flex items-center justify-between">
                                  <h4 className="font-semibold ">ingredient</h4>
                                  <MdKeyboardArrowDown color="#9CA3AF" size={25} />
                                </div>
                                {
                                  <div className="list-none my-4">
                                    {ingredient_filters
                                      ?.sort((a, b) => (a._id > b._id ? 1 : b._id > a._id ? -1 : 0))
                                      .map((ingredient) => (
                                        <ul className="flex items-center" key={ingredient._id}>
                                          <li
                                            onClick={() =>
                                              queryHandler(["ingredient"], [ingredient._id])
                                            }
                                            className="input__label"
                                            for={ingredient._id}
                                          >
                                            <h5 className="p-1 capitalize text-zinc-500 font-small text-sm cursor-pointer">
                                              {ingredient._id}
                                            </h5>
                                          </li>
                                        </ul>
                                      ))}
                                  </div>
                                }
                              </div>
                            )}

                            {/* --------- Other Filters -------- */}

                            {isAdmin && (
                              <div>
                                <div className="font-semibold text-zinc-700 flex items-center justify-between">
                                  <h4 className="font-semibold ">Status</h4>
                                  <MdKeyboardArrowDown color="#9CA3AF" size={25} />
                                </div>

                                <ul className="list-none my-4">
                                  <li
                                    onClick={() => queryHandler(["status"], ["active"])}
                                    className="flex items-center"
                                  >
                                    <h5 className="p-1 capitalize text-zinc-500 font-small text-sm cursor-pointer">
                                      In Stock
                                    </h5>
                                  </li>
                                  <li
                                    onClick={() => queryHandler(["status"], ["draft"])}
                                    className="flex items-center"
                                  >
                                    <h5 className="p-1 capitalize text-zinc-500 font-small text-sm cursor-pointer">
                                      Out of Stock
                                    </h5>
                                  </li>
                                  <li
                                    onClick={() => queryHandler(["status"], ["all"])}
                                    className="flex items-center"
                                  >
                                    <h5 className="p-1 capitalize text-zinc-500 font-small text-sm cursor-pointer">
                                      All
                                    </h5>
                                  </li>
                                </ul>
                              </div>
                            )}

                            <div className=" ">
                              <div className="font-semibold text-zinc-700 flex items-center justify-between">
                                <h4 className="font-semibold ">Type</h4>
                                <MdKeyboardArrowDown color="#9CA3AF" size={25} />
                              </div>

                              <ul className="list-none my-4">
                                <li
                                  onClick={() => queryHandler(["draft"], ["all"])}
                                  className="flex items-center"
                                >
                                  <h5 className="p-1 capitalize text-zinc-500 font-small text-sm cursor-pointer">
                                    All
                                  </h5>
                                </li>
                                <li
                                  onClick={() =>
                                    queryHandler(
                                      ["draft"],
                                      isAdmin ? ["UNAPPROVED_BY_MERCHANT"] : ["Draft"]
                                    )
                                  }
                                  className="flex items-center"
                                >
                                  <h5 className="p-1 capitalize text-zinc-500 font-small text-sm cursor-pointer">
                                    {isAdmin ? "UNAPPROVED_BY_MERCHANT" : "Draft"}
                                  </h5>
                                </li>

                                {isAdmin && (
                                  <>
                                    <li
                                      onClick={() => queryHandler(["draft"], ["approved"])}
                                      className="flex items-center"
                                    >
                                      <h5 className="p-1 capitalize text-zinc-500 font-small text-sm cursor-pointer">
                                        Approved
                                      </h5>
                                    </li>
                                    <li
                                      onClick={() => queryHandler(["draft"], ["NEWLY_CREATED"])}
                                      className="flex items-center"
                                    >
                                      <h5 className="p-1 capitalize text-zinc-500 font-small text-sm cursor-pointer">
                                        New Added
                                      </h5>
                                    </li>
                                    <li
                                      onClick={() => queryHandler(["draft"], ["RAW_PRICE_CHANGED"])}
                                      className="flex items-center"
                                    >
                                      <h5 className="p-1 capitalize text-zinc-500 font-small text-sm cursor-pointer">
                                        Price Modified
                                      </h5>
                                    </li>
                                    <li
                                      onClick={() => queryHandler(["draft"], ["RAW_PRICE_REMOVED"])}
                                      className="flex items-center"
                                    >
                                      <h5 className="p-1 capitalize text-zinc-500 font-small text-sm cursor-pointer">
                                        Price Removed
                                      </h5>
                                    </li>
                                    <li
                                      onClick={() =>
                                        queryHandler(["draft"], ["PROBLEM_WITH_PRODUCT_IMAGES"])
                                      }
                                      className="flex items-center"
                                    >
                                      <h5 className="p-1 capitalize text-zinc-500 font-small text-sm cursor-pointer">
                                        Broken Images
                                      </h5>
                                    </li>
                                    <li
                                      onClick={() =>
                                        queryHandler(["draft"], ["PROBLEM_WITH_PRODUCT_METADATA"])
                                      }
                                      className="flex items-center"
                                    >
                                      <h5 className="p-1 capitalize text-zinc-500 font-small text-sm cursor-pointer">
                                        Broken Content
                                      </h5>
                                    </li>
                                    <li
                                      onClick={() => queryHandler(["draft"], ["TO_BE_PROVED"])}
                                      className="flex items-center"
                                    >
                                      <h5 className="p-1 capitalize text-zinc-500 font-small text-sm cursor-pointer">
                                        Ready to be approved
                                      </h5>
                                    </li>{" "}
                                    <li
                                      onClick={() => queryHandler(["draft"], ["MARK_DUPLICATE"])}
                                      className="flex items-center"
                                    >
                                      <h5 className="p-1 capitalize text-zinc-500 font-small text-sm cursor-pointer">
                                        Mark Duplicate
                                      </h5>
                                    </li>
                                    <li
                                      onClick={() => queryHandler(["draft"], ["CHEAPER_IN_MARKET"])}
                                      className="flex items-center"
                                    >
                                      <h5 className="p-1 capitalize text-zinc-500 font-small text-sm cursor-pointer">
                                        Very cheaper elsewhere
                                      </h5>
                                    </li>
                                  </>
                                )}
                              </ul>
                            </div>

                            {isAdmin && (
                              <div>
                                <div className="font-semibold text-zinc-700 flex items-center justify-between">
                                  <h4 className="font-semibold ">Merchant</h4>
                                  <MdKeyboardArrowDown color="#9CA3AF" size={25} />
                                </div>

                                <ul className="list-none my-4">
                                  {merchantsList?.map((merchant) => (
                                    <li
                                      key={merchant._id}
                                      onClick={() => merchantSelector(merchant._id)}
                                      className="flex items-center"
                                    >
                                      <h5 className="p-1 capitalize text-zinc-500 font-small text-sm cursor-pointer">
                                        {merchant.name}
                                      </h5>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}
                            {/* <div className="availability">
              <button className="font-semibold text-zinc-700 flex items-center justify-between">
                <h4 className="font-semibold">availability</h4>
                <Icon.ChevronDown size={14} />
              </button>
              <div className="list-none my-4">
                <div className="flex items-center">
                  <input className="input__radio" type="radio" id="option1" name="" id="" />
                  <label className="input__label" for="option1">
                    Available on Dayrize Direct Intergration
                  </label>
                </div>

                <div className="flex items-center">
                  <input className="input__radio" type="radio" id="option1" name="" id="" />
                  <label className="input__label" for="option1">
                    Unavailable on Dayrize Direct Intergration
                  </label>
                </div>

                <div className="flex items-center">
                  <input className="input__radio" type="radio" id="option1" name="" id="" />
                  <label className="input__label" for="option1">
                    Available on Facebook
                  </label>
                </div>

                <div className="flex items-center">
                  <input className="input__radio" type="radio" id="option1" name="" id="" />
                  <label className="input__label" for="option1">
                    Unavailable on Facebook
                  </label>
                </div>

                <div className="flex items-center">
                  <input className="input__radio" type="radio" id="option1" name="" id="" />
                  <label className="input__label" for="option1">
                    Available on Google
                  </label>
                </div>

                <div className="flex items-center">
                  <input className="input__radio" type="radio" id="option1" name="" id="" />
                  <label className="input__label" for="option1">
                    Unavailable on Google
                  </label>
                </div>

                <div className="flex items-center">
                  <input className="input__radio" type="radio" id="option1" name="" id="" />
                  <label className="input__label" for="option1">
                    Available on Instagram (discontinued)
                  </label>
                </div>

                <div className="flex items-center">
                  <input className="input__radio" type="radio" id="option1" name="" id="" />
                  <label className="input__label" for="option1">
                    Unavailable on Instagram (discontinued)
                  </label>
                </div>
                <div className="flex items-center">
                  <input className="input__radio" type="radio" id="option1" name="" id="" />
                  <label className="input__label" for="option1">
                    Available on Online Store
                  </label>
                </div>
                <div className="flex items-center">
                  <input className="input__radio" type="radio" id="option1" name="" id="" />
                  <label className="input__label" for="option1">
                    Unavailable on Online Store
                  </label>
                </div>
                <p>clear</p>
              </div>
            </div> */}
                            {/* 
            <div className="collection">
              <button className="font-semibold text-zinc-700 flex items-center justify-between">
                <h4 className="font-semibold">collection</h4>
                <Icon.ChevronDown size={14} />
              </button>
              <div className="dropdown-container">
                <div className="collection__input">
                  <input
                    className="sidenav__input"
                    type="text"
                    id="option1"
                    name=""
                    id=""
                    placeholder="search for collection"
                  />
                  <i className="fa fa-search collection__searchicon" aria-hidden="true"></i>
                </div>
                <div className="flex items-center">
                  <input className="input__radio" type="radio" id="option1" name="" id="" />
                  <label className="input__label" for="option1">
                    Gift Card
                  </label>
                </div>

                <div className="flex items-center">
                  <input className="input__radio" type="radio" id="option1" name="" id="" />
                  <label className="input__label" for="option1">
                    Home Range
                  </label>
                </div>

                <div className="flex items-center">
                  <input className="input__radio" type="radio" id="option1" name="" id="" />
                  <label className="input__label" for="option1">
                    Jacket
                  </label>
                </div>

                <div className="flex items-center">
                  <input className="input__radio" type="radio" id="option1" name="" id="" />
                  <label className="input__label" for="option1">
                    Jeans
                  </label>
                </div>

                <div className="flex items-center">
                  <input className="input__radio" type="radio" id="option1" name="" id="" />
                  <label className="input__label" for="option1">
                    Jumper
                  </label>
                </div>
                <div className="flex items-center">
                  <input className="input__radio" type="radio" id="option1" name="" id="" />
                  <label className="input__label" for="option1">
                    Ladies Bag
                  </label>
                </div>
                <p>clear</p>
              </div>
            </div> */}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="border-t border-gray-200 py-4 px-4 sm:px-6">
                      <div className=" flex items-center justify-between">
                        <a href="#" className="btn--secondary" onClick={clearAllFilters}>
                          Clear All
                        </a>
                        <a href="#" className="btn--primary" onClick={() => setopenNav(false)}>
                          Done
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </Transition.Child>
            </div>
          </div>
        </Dialog>
      </Transition.Root>
    </>
  );
};

export default withRouter(FilterProduct);
