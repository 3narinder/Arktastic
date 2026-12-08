import { useSelector, useDispatch } from "react-redux";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/router";

import { VscSettings } from "react-icons/vsc";
import { AiOutlineClose } from "react-icons/ai";
import { ActiveFilters, handleQuery } from "../Reusables/Reusables";
import { PRODUCTS_LIST_RESET } from "../../../redux/products/products.types";
import { productsUrlParser } from "../../../helpers/productsUrlParser";

const ProductsFilters = () => {
  const router = useRouter();
  const dispatch = useDispatch();

  var {
    catalogue,
    category,
    subcategory,
    brand,
    collection,
    sizes,
    sortby,
    sortdirection,
    page,
    pricemin,
    pricemax,
    q,
    department,
    type,
    brandview,
    tag,
    itemType,
    strap,
    skin,
    style,
    frameshape,
    frametype,
    lenseffect,
    ingredient,
    productcategory,
    producttype,
  } = router.query;

  var queryList = {};
  q && (queryList.q = q);
  category && (queryList.category = category);
  subcategory && (queryList.subcategory = subcategory);
  type && (queryList.type = type);
  department && (queryList.department = department);
  brand && (queryList.brand = brand);
  collection && (queryList.collection = collection);
  sizes && (queryList.sizes = sizes);
  tag && (queryList.tag = tag);
  strap && (queryList.strap = strap);
  skin && (queryList.skin = skin);
  style && (queryList.style = style);
  ingredient && (queryList.ingredient = ingredient);
  productcategory && (queryList.productcategory = productcategory);
  producttype && (queryList.producttype = producttype);
  frametype && (queryList.frametype = frametype);
  frameshape && (queryList.frameshape = frameshape);
  lenseffect && (queryList.lenseffect = lenseffect);
  itemType && (queryList.itemType = itemType);
  pricemin && (queryList.pricemin = pricemin);
  pricemax && (queryList.pricemax = pricemax);
  queryList.page = 1;

  let [brandItems, setbrandItems] = useState([]);
  let [sizeItems, setsizeItems] = useState([]);
  let [isOpen, setisOpen] = useState(false);
  let [box, setbox] = useState(catalogue?.includes("beauty") ? "type" : "category");

  let [offFilters, setoffFilters] = useState({});
  let [filterBody, setfilterBody] = useState("");

  useEffect(() => {
    setoffFilters({ ...queryList });
    catalogue?.includes("beauty") ? setbox("type") : setbox("category");
  }, [
    skin,
    style,
    ingredient,
    productcategory,
    tag,
    itemType,
    strap,
    pricemin,
    category,
    subcategory,
    catalogue,
  ]);

  const productsState = useSelector((state) => state.productsState);

  const {
    loading,
    category_filters,
    subcategory_filters,
    brands_filters,
    sizes_filters,
    prices_filters,
    collections_filters,
    itemType_filters,
    tags_filters,
    strap_filters,
    skin_filters,
    style_filters,
    ingredient_filters,
    productcategory_filters,
    producttype_filters,
    frameshape_filters,
    frametype_filters,
    lenseffect_filters,
  } = productsState;

  // useEffect(() => {
  //   // window.scrollTo({ top: 0 });

  // }, [dispatch, router.query]);

  // add brands to query
  const handleBrandsList = (brand) => {
    if (brandItems.includes(brand)) {
      let indexRemove = brandItems.indexOf(brand);
      if (indexRemove > -1) {
        brandItems.splice(indexRemove, 1);
      }
    } else {
      brandItems.push(brand);
    }
    queryList.brand = brandItems;

    setoffFilters({ ...offFilters, brand: brandItems });
    // router.push({
    //   pathname: `/${catalogue}`,
    //   query: queryList,
    // });
  };

  const handleSizesList = (size) => {
    if (sizeItems.includes(size)) {
      let indexRemove = sizeItems.indexOf(size);
      if (indexRemove > -1) {
        sizeItems.splice(indexRemove, 1);
      }
    } else {
      sizeItems.push(size);
    }
    queryList.sizes = sizeItems;

    setoffFilters({ ...offFilters, sizes: sizeItems });
  };

  // const handleSizesList = (size) => {
  //   if (sizesItems.includes(size)) {
  //     let indexRemove = sizesItems.indexOf(size);
  //     if (indexRemove > -1) {
  //       sizesItems.splice(indexRemove, 1);
  //     }
  //   } else {
  //     sizesItems.unshift(size);
  //   }

  //   setoffFilters({ ...offFilters, sizes: sizesItems });
  // };
  // const onPriceSliderMove = (e, value) => {
  //   setsliderValues(value);
  // };

  // const onPriceSliderMoveDone = (e, value) => {
  //   router.push({
  //     pathname: `/${catalogue}`,
  //     query: {
  //       ...queryList,
  //       pricemin: value[0],
  //       pricemax: value[1],
  //       page: 1,
  //     },
  //   });
  // };

  // const removeMinMaxPrice = () => {
  //   const { pricemin, pricemax, ...newQuery } = offFilters;
  //   setoffFilters({ ...newQuery });
  // };
  const catalogueUrlManager = (queryObj) => {
    if (catalogue?.includes("beauty")) {
      if (queryObj["itemType"]) {
        router.push({
          pathname: `/${"/beauty"}-${queryObj["itemType"]}`,
          query: {
            ...queryList,
          },
        });
        return;
      }
    }

    if (/shop|-men|-women|-all/.test(catalogue)) {
      if (queryObj["subcategory"]) {
        let dynamicUrl;

        if (catalogue?.includes("shop")) {
          // MANAGING BRAND SCENERIOS
          let matchedBrand = "";
          for (let brand of brandsList) {
            // Looping to check corrent brand in catalogue url
            if (catalogue?.includes(brand)) {
              matchedBrand = brand;

              if (!catalogue.endsWith(matchedBrand)) {
                dynamicUrl = catalogue
                  .split(" ")[0]
                  .split(catalogue.split(" ")[0].split(matchedBrand)[1])[0];
              } else {
                dynamicUrl = catalogue;
              }
            }
          }
        } else {
          if (catalogue.endsWith("men") || catalogue.endsWith("all")) {
            // TODO-All to men/women
            dynamicUrl = catalogue;
          } else {
            dynamicUrl = dynamicUrl = catalogue
              .split(" ")[0]
              .split(
                catalogue.split(" ")[0].split(catalogue.includes("men") ? "men" : "all")[1]
              )[0];
          }
        }
        router.push({
          pathname: `/${dynamicUrl}-${queryObj["subcategory"]}`,
          query: {
            ...queryList,
          },
        });
      }
      if (catalogue.includes("shop") && !catalogue.includes("department")) {
        if (queryObj["department"]) {
          router.push({
            pathname: `/shop-${queryObj["department"]}-${productsUrlParser(catalogue).brand}`,
            query: {
              ...queryList,
            },
          });
        }
      } else {
        if (queryObj["department"]) {
          router.push({
            pathname: `/${
              catalogue.includes("-all")
                ? catalogue.replace("-all", "-" + queryObj["department"])
                : queryObj["department"] === "women"
                ? catalogue.replace("-men", "-women")
                : catalogue.replace("-women", "-men")
            }`,
            query: {
              ...queryList,
            },
          });
        }
      }

      if (queryObj["itemType"]) {
        router.push({
          pathname: `${catalogue}`,
          query: {
            ...queryList,
            itemType: queryObj["itemType"],
          },
        });
        return;
      }
    }
    if (catalogue.includes("products")) {
      if (queryObj["department"]) {
        router.push({
          pathname: catalogue,
          query: {
            collection: collection,
            department: queryObj["department"],
          },
        });
      }
    }
  };

  const addToFilters = (name, val) => {
    // if (offFilters[name]) {
    //   const {
    //     name: [name],
    //     ...rest
    //   } = offFilters;
    // }
    setoffFilters({ ...offFilters, [name]: val });
  };

  const applyFilters = () => {
    queryList = { ...queryList, ...offFilters };
    router.push({
      pathname: `/${catalogue}`,
      query: queryList,
    });
    closeFilter();
  };

  const setMinMaxPrice = (min, max) => {
    setoffFilters({ ...offFilters, pricemin: min, pricemax: max });
  };

  const setbodyHandler = (body) => {
    filterBody == body ? setfilterBody("") : setfilterBody(body);
  };
  const openFilter = () => {
    setisOpen(true);
  };
  const closeFilter = () => {
    setisOpen(false);
    if (catalogue?.includes("beauty")) {
      if (productsUrlParser(catalogue).itemType) {
        setbox("productcategory");
      } else {
        setbox("type");
      }
    } else {
      setbox("category");
    }
  };

  const handleCategoryRoute = (data) => {
    if (String(category)?.toUpperCase() === String(data)?.toUpperCase()) {
      handleQuery(catalogue, queryList, router, "", "removecategory");
    } else {
      dispatch({ type: PRODUCTS_LIST_RESET });
      router.push(
        {
          pathname: `/${catalogue}`,
          query: {
            ...queryList,
            category: data?.toLowerCase(),
          },
        },
        undefined,
        { scroll: false }
      );
    }
  };

  const handleSort = (newQuery, type, dir) => {
    // window.scrollTo({ top: 0, behavior: "smooth" });
    if (type === "sortby") {
      if (newQuery === "price") {
        dir = "1";
      } else if (newQuery === "high") {
        dir = "-1";
        newQuery = "price";
      } else if (newQuery === "createdAt") {
        dir = "1";
      } else {
        dir = "-1";
      }
      router.push({
        pathname: `/${catalogue}`,
        query: { ...queryList, sortby: newQuery, sortdirection: dir },
      });
    }
  };

  const clearFilters = () => {
    handleQuery(catalogue, queryList, router, "", "removeall", setbrandItems);
    setoffFilters({});
    queryList = { page: 1 };
    closeFilter();
  };
  return (
    <>
      <div className="md:hidden fixed bottom-0 left-0 bg-white w-screen h-14 z-40 p-2 flex items-center">
        <div className="flex items-center">
          <div className="flex items-center">
            <div className="bg-zinc-100 mr-2 py-0.5 px-1 h-7 relative border-none outline-none flex items-center justify-around">
              <select
                onChange={(e) => {
                  handleSort(e.target.value, "sortby");
                }}
                className="outline-none text-center border-none bg-transparent text-xxs appearance-none mr-2"
              >
                <option defaultValue="" selected disabled>
                  Sort By
                </option>
                <option value="counter">Popular</option>
                <option value="createdAt">Newest</option>
                <option value="price">Low to High</option>
                <option value="high">High to Low</option>
                <option value="numReviews">Reviews</option>
              </select>
            </div>

            <button
              className="bg-zinc-100 py-0.5 text-xxs px-2 h-7 relative border-none outline-none flex items-center justify-around"
              onClick={openFilter}
            >
              <VscSettings size={12} />

              <span className="ml-0.5">Filters</span>
            </button>
          </div>
          <div style={{ maxWidth: "65vw" }} className="ml-2 pt-2 overflow-x-auto flex items-center">
            <ActiveFilters
              mobile={true}
              router={router}
              queryList={queryList}
              brandItems={brandItems}
              setoffFilters={setoffFilters}
            />
          </div>
        </div>
      </div>

      {/* filters */}
      <div
        className={`fixed z-40 w-full h-screen left-0 bg-white transition-all ${
          isOpen ? "top-0  font-normal" : "top-full"
        }`}
      >
        <div className="py-5 border-b border-solid border-gray-100 relative">
          <AiOutlineClose
            className="absolute top-2.5 right-2.5 md:text-base text-sm  cursor-pointer"
            size={22}
            onClick={closeFilter}
          />
        </div>
        <div className="flex h-full">
          <div className="border-r w-4/12 flex flex-col items-center justify-between bg-zinc-50 border-solid border-gray-200">
            <ul className="flex flex-col list-none text-right items-center w-full">
              <li
                onClick={() => setbox("store")}
                className={`cursor-pointer border-b border-solid border-gray-200 py-5 list-none uppercase w-full relative ${
                  box === "store" && "bg-white"
                }`}
              >
                <h5 className="text-xxs  font-medium relative -top-0.5 pr-6">
                  {type && (
                    <div className="absolute top-1.5 right-2.5 bg-blue-500 p-0.5 rounded"></div>
                  )}{" "}
                  store
                </h5>
              </li>
              {!catalogue?.includes("beauty") && !department && (
                <li
                  onClick={() => setbox("department")}
                  className={`cursor-pointer border-b border-solid border-gray-200 py-5 list-none uppercase w-full relative ${
                    box === "department" && "bg-white"
                  }`}
                >
                  <h5 className="text-xxs  font-medium relative -top-0.5 pr-6">
                    {department && <div className="filters-mobile__menu--dot"></div>} Gender
                  </h5>
                </li>
              )}
              {/shop|products|tops-|bottom-|accessories-|footwear-|ethnic-wear-|suiting-and-dresses-|home-and-decor-|sets-/.test(
                catalogue
              ) && (
                <li
                  onClick={() => setbox("category")}
                  className={`cursor-pointer border-b border-solid border-gray-200 py-5 list-none uppercase w-full relative ${
                    box === "category" && "bg-white"
                  }`}
                >
                  <h5 className="text-xxs  font-medium relative -top-0.5 pr-6">Category</h5>
                </li>
              )}
              {itemType_filters?.length > 0 && (
                <li
                  onClick={() => setbox("type")}
                  className={`cursor-pointer border-b border-solid border-gray-200 py-5 list-none uppercase w-full relative  ${
                    box === "type" && "bg-white"
                  }`}
                >
                  <h5 className="text-xxs  font-medium relative -top-0.5 pr-6">
                    {itemType && <div className="filters-mobile__menu--dot"></div>}shop by section
                  </h5>
                </li>
              )}
              {sizes_filters?.length > 1 && (
                <li
                  onClick={() => setbox("sizes")}
                  className={`cursor-pointer border-b border-solid border-gray-200 py-5 list-none uppercase w-full relative  ${
                    box === "sizes" && "bg-white"
                  }`}
                >
                  <h5 className="text-xxs  font-medium relative -top-0.5 pr-6">
                    {sizes && <div className="filters-mobile__menu--dot"></div>}shop by Sizes
                  </h5>
                </li>
              )}
              {productcategory_filters?.length > 0 && (
                <li
                  onClick={() => setbox("productcategory")}
                  className={`cursor-pointer border-b border-solid border-gray-200 py-5 list-none uppercase w-full relative  ${
                    box === "productcategory" && "bg-white"
                  }`}
                >
                  <h5 className="text-xxs  font-medium relative -top-0.5 pr-6">
                    {productcategory && <div className="filters-mobile__menu--dot"></div>}shop by
                    category
                  </h5>
                </li>
              )}
              {skin_filters?.length > 0 && (
                <li
                  onClick={() => setbox("skin")}
                  className={`cursor-pointer border-b border-solid border-gray-200 py-5 list-none uppercase w-full relative ${
                    box === "skin" && "bg-white"
                  }`}
                >
                  <h5 className="text-xxs  font-medium relative -top-0.5 pr-6">
                    {skin && <div className="filters-mobile__menu--dot text-danger"></div>}Shop by
                    skin Type
                  </h5>
                </li>
              )}
              {producttype_filters?.length > 0 && (
                <li
                  onClick={() => setbox("producttype")}
                  className={`cursor-pointer border-b border-solid border-gray-200 py-5 list-none uppercase w-full relative ${
                    box === "producttype" && "bg-white"
                  }`}
                >
                  <h5 className="text-xxs  font-medium relative -top-0.5 pr-6">
                    {producttype && <div className="filters-mobile__menu--dot"></div>}Shop by Type
                  </h5>
                </li>
              )}
              {ingredient_filters?.length > 0 && (
                <li
                  onClick={() => setbox("ingredient")}
                  className={`cursor-pointer border-b border-solid border-gray-200 py-5 list-none uppercase w-full relative  ${
                    box === "ingredient" && "bg-white"
                  }`}
                >
                  <h5 className="text-xxs  font-medium relative -top-0.5 pr-6">
                    {ingredient && <div className="filters-mobile__menu--dot"></div>}Shop by
                    ingredient
                  </h5>
                </li>
              )}
              {style_filters?.length > 0 && (
                <li
                  onClick={() => setbox("style")}
                  className={`cursor-pointer border-b border-solid border-gray-200 py-5 list-none uppercase w-full relative ${
                    box === "style" && "bg-white"
                  }`}
                >
                  <h5 className="text-xxs  font-medium relative -top-0.5 pr-6">
                    {style && (
                      <div className="absolute top-1.5 right-2.5 bg-blue-500 p-0.5 rounded"></div>
                    )}
                    Style
                  </h5>
                </li>
              )}
              {strap_filters?.length > 0 && (
                <li
                  onClick={() => setbox("strap")}
                  className={`cursor-pointer border-b border-solid border-gray-200 py-5 list-none uppercase w-full relative ${
                    box === "strap" && "bg-white"
                  }`}
                >
                  <h5 className="text-xxs  font-medium relative -top-0.5 pr-6">
                    {strap && (
                      <div className="absolute top-1.5 right-2.5 bg-blue-500 p-0.5 rounded"></div>
                    )}
                    Strap
                  </h5>
                </li>
              )}
              {frametype_filters?.length > 0 && (
                <li
                  onClick={() => setbox("frametype")}
                  className={`cursor-pointer border-b border-solid border-gray-200 py-5 list-none uppercase w-full relative ${
                    box === "frametype" && "bg-white"
                  }`}
                >
                  <h5 className="text-xxs  font-medium relative -top-0.5 pr-6">
                    {frametype && (
                      <div className="absolute top-1.5 right-2.5 bg-blue-500 p-0.5 rounded"></div>
                    )}
                    Frame Type
                  </h5>
                </li>
              )}
              {frameshape_filters?.length > 0 && (
                <li
                  onClick={() => setbox("frameshape")}
                  className={`cursor-pointer border-b border-solid border-gray-200 py-5 list-none uppercase w-full relative ${
                    box === "frameshape" && "bg-white"
                  }`}
                >
                  <h5 className="text-xxs  font-medium relative -top-0.5 pr-6">
                    {frameshape && (
                      <div className="absolute top-1.5 right-2.5 bg-blue-500 p-0.5 rounded"></div>
                    )}
                    Frame Shape
                  </h5>
                </li>
              )}
              {lenseffect_filters?.length > 0 && (
                <li
                  onClick={() => setbox("lenseffect")}
                  className={`cursor-pointer border-b border-solid border-gray-200 py-5 list-none uppercase w-full relative ${
                    box === "lenseffect" && "bg-white"
                  }`}
                >
                  <h5 className="text-xxs  font-medium relative -top-0.5 pr-6">
                    {lenseffect && (
                      <div className="absolute top-1.5 right-2.5 bg-blue-500 p-0.5 rounded"></div>
                    )}
                    Lens Effect
                  </h5>
                </li>
              )}
              <li
                onClick={() => setbox("brands")}
                className={`cursor-pointer border-b border-solid border-gray-200 py-5 list-none uppercase w-full relative ${
                  box === "brands" && "bg-white"
                }`}
              >
                <h5 className="text-xxs  font-medium relative -top-0.5 pr-6">
                  {brandItems?.length > 0 && (
                    <div className="absolute top-1.5 right-2.5 bg-blue-500 p-0.5 rounded"></div>
                  )}
                  brands
                </h5>
              </li>
              <li
                onClick={() => setbox("price")}
                className={`cursor-pointer border-b border-solid border-gray-200 py-5 list-none uppercase w-full relative ${
                  box === "price" && "bg-white"
                }`}
              >
                <h5 className="text-xxs  font-medium relative -top-0.5 pr-6">
                  {pricemin && (
                    <div className="absolute top-1.5 right-2.5 bg-blue-500 p-0.5 rounded"></div>
                  )}
                  price range
                </h5>
              </li>

              {tags_filters?.length > 0 && (
                <li
                  onClick={() => setbox("tags")}
                  className={`cursor-pointer border-b border-solid border-gray-200 py-5 list-none uppercase w-full relative ${
                    box === "tags" && "bg-white"
                  }`}
                >
                  <h5 className="text-xxs  font-medium relative -top-0.5 pr-6">
                    {tag && <div className="filters-mobile__menu--dot"></div>}Sale
                  </h5>
                </li>
              )}
            </ul>
          </div>
          <ul className="flex-1 p-2">
            {/* STORE */}
            {/* <div className={`${box === "store" ? "block" : "hidden"}`}> */}
            {/* STORE */}
            {/* {collection || brandview || q ? null : (
                <div className="mb-6">
                  <div>
                    <Link
                      href={{
                        pathname: `/${catalogue}`,
                        query: { page: 1, category, type: "lifestyle" },
                      }}
                    >
                      <h3
                        className={`font-thin md:text-base text-sm tracking-wide leading-9 capitalize cursor-pointer whitespace-nowrap ${
                          router.query.type === "lifestyle" && " font-normal"
                        }`}
                      >
                        lifestyle
                      </h3>
                    </Link>

                    <Link
                      href={{
                        pathname: `/${catalogue}`,
                        query: { page: 1, category, type: "luxury" },
                      }}
                    >
                      <h3
                        className={`font-thin md:text-base text-sm tracking-wide leading-9 capitalize cursor-pointer whitespace-nowrap ${
                          router.query.type === "luxury" && " font-normal"
                        }`}
                      >
                        luxury
                      </h3>
                    </Link>
                  </div>
                </div>
              )} */}
            {/* </div> */}
            {/* DEPARTMENT */}
            {(catalogue?.includes("men") || catalogue?.includes("all")) && (
              <div className={`${box === "department" ? "block" : "hidden"}`}>
                <div className="mb-6">
                  <div>
                    <h3
                      className={`font-extralight md:text-base text-sm tracking-wide leading-9 capitalize cursor-pointer whitespace-nowrap ${
                        productsUrlParser(catalogue)?.department === "women" && " font-medium"
                      }`}
                      onClick={() => catalogueUrlManager({ department: "women" })}
                    >
                      Women
                    </h3>
                    {(!catalogue?.includes("ethnic") ||
                      !catalogue?.includes("suiting-and-dresses-women")) && (
                      <div>
                        <h3
                          onClick={() => catalogueUrlManager({ department: "men" })}
                          className={`font-extralight md:text-base text-sm tracking-wide leading-9 capitalize cursor-pointer whitespace-nowrap ${
                            productsUrlParser(catalogue)?.department === "men" && " font-medium"
                          }`}
                        >
                          Men
                        </h3>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
            {/* CATEGORY */}
            <div className={`${box === "category" ? "block" : "hidden"}`}>
              <div className="ml-3 max-h-screen overflow-y-scroll">
                {subcategory_filters?.length > 0 &&
                  subcategory_filters
                    ?.sort((a, b) => (a._id > b._id ? 1 : b._id > a._id ? -1 : 0))
                    ?.map((subcategorydata) => (
                      <h4
                        className={`font-light md:text-base text-sm text-zinc-600 tracking-wide leading-9 capitalize cursor-pointer whitespace-nowrap ${
                          productsUrlParser(catalogue)?.subcategory ==
                            subcategorydata._id?.toLowerCase() && " font-normal"
                        }`}
                        onClick={() =>
                          catalogueUrlManager({ subcategory: subcategorydata._id?.toLowerCase() })
                        }
                      >
                        {subcategorydata._id?.toLowerCase().split("-").join(" ")}
                        <span className="ml-1 text-zinc-500">({subcategorydata.count})</span>
                      </h4>
                    ))}
              </div>
            </div>

            {!catalogue?.includes("beauty") && sizes_filters?.length > 1 && (
              <div
                className={`max-h-screen overflow-y-scroll ${box === "sizes" ? "block" : "hidden"}`}
              >
                <h4 className="ml-2 mb-3">Sizes</h4>
                <div className="ml-2 flex items-center flex-wrap" style={{ maxHeight: "70vh" }}>
                  {sizes_filters
                    ?.sort((a, b) => (a._id > b._id ? 1 : b._id > a._id ? -1 : 0))
                    ?.map((size) => (
                      <div
                        onClick={() => handleSizesList(size._id)}
                        key={size._id}
                        className={`${
                          size._id?.length > 5 ? "w-auto px-2" : "w-10"
                        } text-center mr-1.5 mb-1.5 py-0 border border-solid border-gray-200 font-light text-zinc-600 text-xxs tracking-wide leading-8 capitalize cursor-pointer whitespace-nowrap ${
                          offFilters["sizes"]?.includes(size._id) && "text-blue-500 font-normal"
                        }`}
                      >
                        {size._id}
                      </div>
                    ))}
                </div>
              </div>
            )}

            {/* BRANDS */}
            <div
              className={`max-h-screen overflow-y-scroll ${box === "brands" ? "block" : "hidden"}`}
            >
              {brands_filters?.length > 0 && (
                <div className="mb-6">
                  <div className="mb-6--brands" style={{ maxHeight: "70vh" }}>
                    {brands_filters
                      ?.sort((a, b) => (a._id > b._id ? 1 : b._id > a._id ? -1 : 0))
                      .map((brand) => (
                        <div
                          onClick={() => handleBrandsList(brand._id)}
                          key={brand._id}
                          className={`font-extralight md:text-base text-sm tracking-wide leading-9 capitalize cursor-pointer whitespace-nowrap ${
                            offFilters["brand"]?.includes(brand._id) && " font-normal"
                          }`}
                        >
                          <span
                            className={`w-2.5 h-2.5 rounded-sm border border-gray-600 border-solid inline-block mr-1.5 ${
                              offFilters["brand"]?.includes(brand._id) && "bg-zinc-900"
                            }`}
                          ></span>
                          {brand._id} ({brand.count})
                        </div>
                      ))}
                  </div>
                </div>
              )}
            </div>
            {/* PRICE RANGE */}
            <div className={`${box === "price" ? "block" : "hidden"}`}>
              {prices_filters?.length > 0 && (
                <div className="mb-6">
                  <div>
                    {prices_filters?.map((price) => (
                      <div
                        key={price._id.min}
                        onClick={() => setMinMaxPrice(price._id.min, price._id.max)}
                        className={`font-extralight md:text-base text-sm tracking-wide leading-9 capitalize cursor-pointer whitespace-nowrap ${
                          offFilters["pricemin"] == price._id.min && " font-medium"
                        }`}
                      >
                        <span
                          className={`w-2.5 h-2.5 rounded-sm border border-gray-600 border-solid inline-block mr-1.5 ${
                            offFilters["pricemin"] == price._id.min && "bg-zinc-900"
                          }`}
                        ></span>
                        ${price._id.min} - ${price._id.max}
                      </div>
                    ))}
                    {pricemin && (
                      <div
                        className="font-thin md:text-base text-sm tracking-wide leading-9 capitalize cursor-pointer whitespace-nowrap"
                        onClick={() =>
                          handleQuery(catalogue, queryList, router, pricemin, "removeprices")
                        }
                      >
                        All price ranges
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
            {/* ITEM TYPE */}
            <div
              className={`max-h-screen overflow-y-scroll ${box === "type" ? "block" : "hidden"}`}
            >
              {itemType_filters?.length > 0 && (
                <div className="mb-6">
                  <div>
                    {itemType_filters
                      ?.sort((a, b) => (a._id > b._id ? 1 : b._id > a._id ? -1 : 0))
                      ?.map((item) => (
                        <div
                          key={item._id}
                          onClick={() => catalogueUrlManager({ itemType: item._id })}
                          className={`font-extralight md:text-base text-sm tracking-wide leading-9 capitalize cursor-pointer whitespace-nowrap ${
                            (itemType == item._id || catalogue?.includes(item._id)) &&
                            " font-medium"
                          }`}
                        >
                          {item._id}
                          {item._id.length > 0 && (
                            <span className="text-xxs ml-2">({item.count})</span>
                          )}
                        </div>
                      ))}
                  </div>
                </div>
              )}
            </div>

            {/* Strap */}
            <div
              className={`max-h-screen overflow-y-scroll ${box === "strap" ? "block" : "hidden"}`}
            >
              {strap_filters?.length > 0 && (
                <div className="mb-6">
                  <div>
                    {strap_filters?.map((strapItem) => (
                      <div
                        key={strapItem._id}
                        onClick={() => addToFilters("strap", strapItem._id)}
                        className={`font-extralight md:text-base text-sm tracking-wide leading-9 capitalize cursor-pointer whitespace-nowrap ${
                          strapItem._id == offFilters["strap"] && " font-medium"
                        }`}
                      >
                        {strapItem._id}
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {strap && (
                <h5
                  className="font-thin md:text-base text-sm tracking-wide leading-9 capitalize cursor-pointer whitespace-nowrap"
                  onClick={() => handleQuery(catalogue, queryList, router, strap, "removestrap")}
                >
                  All straps
                </h5>
              )}
            </div>

            {/* Frame Shape */}
            <div
              className={`max-h-screen overflow-y-scroll ${
                box === "frameshape" ? "block" : "hidden"
              }`}
            >
              {frameshape_filters?.length > 0 && (
                <div className="mb-6">
                  <div>
                    {frameshape_filters?.map((frameshapeItem) => (
                      <div
                        key={frameshapeItem._id}
                        onClick={() => addToFilters("frameshape", frameshapeItem._id)}
                        className={`font-extralight md:text-base text-sm tracking-wide leading-9 capitalize cursor-pointer whitespace-nowrap ${
                          frameshapeItem._id == offFilters["frameshape"] && " font-medium"
                        }`}
                      >
                        {frameshapeItem._id}
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {frameshape && (
                <h5
                  className="font-thin md:text-base text-sm tracking-wide leading-9 capitalize cursor-pointer whitespace-nowrap"
                  onClick={() =>
                    handleQuery(catalogue, queryList, router, frameshape, "removeframeshape")
                  }
                >
                  All Frame Shapes
                </h5>
              )}
            </div>

            {/* Frame Type */}
            <div
              className={`max-h-screen overflow-y-scroll ${
                box === "frametype" ? "block" : "hidden"
              }`}
            >
              {frametype_filters?.length > 0 && (
                <div className="mb-6">
                  <div>
                    {frametype_filters?.map((frametypeItem) => (
                      <div
                        key={frametypeItem._id}
                        onClick={() => addToFilters("frametype", frametypeItem._id)}
                        className={`font-extralight md:text-base text-sm tracking-wide leading-9 capitalize cursor-pointer whitespace-nowrap ${
                          frametypeItem._id == offFilters["frametype"] && " font-medium"
                        }`}
                      >
                        {frametypeItem._id}
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {frametype && (
                <h5
                  className="font-thin md:text-base text-sm tracking-wide leading-9 capitalize cursor-pointer whitespace-nowrap"
                  onClick={() =>
                    handleQuery(catalogue, queryList, router, frametype, "removeframetype")
                  }
                >
                  All Frame Types
                </h5>
              )}
            </div>

            {/* Lens Effect */}
            <div
              className={`max-h-screen overflow-y-scroll ${
                box === "lenseffect" ? "block" : "hidden"
              }`}
            >
              {lenseffect_filters?.length > 0 && (
                <div className="mb-6">
                  <div>
                    {lenseffect_filters?.map((lenseffectItem) => (
                      <div
                        key={lenseffectItem._id}
                        onClick={() => addToFilters("lenseffect", lenseffectItem._id)}
                        className={`font-extralight md:text-base text-sm tracking-wide leading-9 capitalize cursor-pointer whitespace-nowrap ${
                          lenseffectItem._id == offFilters["lenseffect"] && " font-medium"
                        }`}
                      >
                        {lenseffectItem._id}
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {lenseffect && (
                <h5
                  className="font-thin md:text-base text-sm tracking-wide leading-9 capitalize cursor-pointer whitespace-nowrap"
                  onClick={() =>
                    handleQuery(catalogue, queryList, router, lenseffect, "removelenseffect")
                  }
                >
                  All Lens Effects
                </h5>
              )}
            </div>

            {/* Skin */}
            <div
              className={`max-h-screen overflow-y-scroll ${box === "skin" ? "block" : "hidden"}`}
            >
              {skin_filters?.length > 0 && (
                <div className="mb-6">
                  <div>
                    {skin_filters
                      ?.sort((a, b) => (a._id > b._id ? 1 : b._id > a._id ? -1 : 0))
                      ?.map((skinItem) => (
                        <div
                          key={skinItem._id}
                          onClick={() => addToFilters("skin", skinItem._id)}
                          className={`font-extralight md:text-base text-sm tracking-wide leading-9 capitalize cursor-pointer whitespace-nowrap ${
                            skinItem._id == offFilters["skin"] && " font-medium"
                          }`}
                        >
                          {skinItem._id}
                          {skinItem._id.length > 0 && (
                            <span className="text-xxs ml-2">({skinItem.count})</span>
                          )}
                        </div>
                      ))}
                    {skin && (
                      <h5
                        className="font-thin md:text-base text-sm tracking-wide leading-9 capitalize cursor-pointer whitespace-nowrap"
                        onClick={() =>
                          handleQuery(catalogue, queryList, router, skin, "removeskin")
                        }
                      >
                        All skins
                      </h5>
                    )}
                  </div>
                </div>
              )}
            </div>
            {/* Ingredient */}
            <div
              className={`max-h-screen overflow-y-scroll box ${
                box === "ingredient" ? "block" : "hidden"
              }`}
            >
              {ingredient_filters?.length > 0 && (
                <div className="mb-6">
                  <div style={{ maxHeight: "70vh" }}>
                    {ingredient_filters
                      ?.sort((a, b) => (a._id > b._id ? 1 : b._id > a._id ? -1 : 0))
                      ?.map((ingredientItem) => (
                        <div
                          key={ingredientItem._id}
                          onClick={() => addToFilters("ingredient", ingredientItem._id)}
                          className={`font-extralight md:text-base text-sm tracking-wide leading-9 capitalize cursor-pointer whitespace-nowrap ${
                            ingredientItem._id == offFilters["ingredient"] && " font-medium"
                          }`}
                        >
                          {ingredientItem._id}
                          {ingredientItem?._id?.length > 0 && (
                            <span className="text-xxs ml-2">({ingredientItem.count})</span>
                          )}
                        </div>
                      ))}
                    {ingredient && (
                      <h5
                        className="font-extralight md:text-base text-sm tracking-wide leading-9 capitalize cursor-pointer whitespace-nowrap"
                        onClick={() =>
                          handleQuery(catalogue, queryList, router, ingredient, "removeingredient")
                        }
                      >
                        All Ingredient
                      </h5>
                    )}
                  </div>
                </div>
              )}
            </div>
            {/* productcategory */}
            <div
              className={`max-h-screen overflow-y-scroll box ${
                box === "productcategory" ? "block" : "hidden"
              }`}
            >
              {productcategory_filters?.length > 0 && (
                <div className="filt__container">
                  <div>
                    {productcategory_filters
                      ?.sort((a, b) => (a._id > b._id ? 1 : b._id > a._id ? -1 : 0))
                      ?.map((productcategoryItem) => (
                        <div
                          key={productcategoryItem._id}
                          onClick={() => addToFilters("productcategory", productcategoryItem._id)}
                          className={`font-extralight md:text-base text-sm tracking-wide leading-9 capitalize cursor-pointer whitespace-nowrap ${
                            productcategoryItem._id == offFilters["productcategory"] &&
                            " font-medium"
                          }`}
                        >
                          {productcategoryItem._id}
                          {productcategoryItem?._id?.length > 0 && (
                            <span className="text-xxs ml-2">({productcategoryItem.count})</span>
                          )}
                        </div>
                      ))}
                    {productcategory && (
                      <h5
                        className="font-thin md:text-base text-sm tracking-wide leading-9 capitalize cursor-pointer whitespace-nowrap "
                        onClick={() =>
                          handleQuery(
                            catalogue,
                            queryList,
                            router,
                            productcategory,
                            "removeproductcategory"
                          )
                        }
                      >
                        All Category
                      </h5>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* producttype */}
            <div
              className={`max-h-screen overflow-y-scroll box ${
                box === "producttype" ? "block" : "hidden"
              }`}
            >
              {producttype_filters?.length > 0 && (
                <div className="mb-6">
                  <div style={{ maxHeight: "70vh" }}>
                    {producttype_filters
                      ?.sort((a, b) => (a._id > b._id ? 1 : b._id > a._id ? -1 : 0))
                      ?.map((producttypeItem) => (
                        <div
                          key={producttypeItem._id}
                          onClick={() => addToFilters("producttype", producttypeItem._id)}
                          className={`font-extralight md:text-base text-sm tracking-wide leading-9 capitalize cursor-pointer whitespace-nowrap ${
                            producttypeItem._id == offFilters["producttype"] && " font-medium"
                          }`}
                        >
                          {producttypeItem._id}
                          {producttypeItem?._id?.length > 0 && (
                            <span className="text-xxs ml-2">({producttypeItem.count})</span>
                          )}
                        </div>
                      ))}
                    {producttype && (
                      <h5
                        className="filt--item"
                        onClick={() =>
                          handleQuery(queryList, router, producttype, "removeproducttype")
                        }
                      >
                        All Category
                      </h5>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Style */}
            <div
              className={`max-h-screen overflow-y-scroll ${box === "style" ? "block" : "hidden"}`}
            >
              {style_filters?.length > 0 && (
                <div className="mb-6">
                  <div>
                    {style_filters?.map((styleItem) => (
                      <div
                        key={styleItem._id}
                        onClick={() => addToFilters("style", styleItem._id)}
                        className={`font-extralight md:text-base text-sm tracking-wide leading-9 capitalize cursor-pointer whitespace-nowrap ${
                          styleItem._id == offFilters["style"] && " font-medium"
                        }`}
                      >
                        {styleItem._id}
                      </div>
                    ))}
                    {style && (
                      <h5
                        className="font-thin md:text-base text-sm tracking-wide leading-9 capitalize cursor-pointer whitespace-nowrap"
                        onClick={() =>
                          handleQuery(catalogue, queryList, router, style, "removestyle")
                        }
                      >
                        All styles
                      </h5>
                    )}
                  </div>
                </div>
              )}
            </div>
            {/* TAGS */}
            <div className={`${box === "tags" ? "block" : "hidden"}`}>
              {tags_filters?.length > 0 && (
                <div className="mb-6">
                  <div>
                    {tags_filters?.map((tagItem) => (
                      <div
                        key={tagItem._id}
                        className={`font-extralight md:text-base text-sm tracking-wide leading-9 capitalize cursor-pointer whitespace-nowrap ${
                          tagItem._id == offFilters["tag"] && " font-medium"
                        }`}
                        onClick={() => addToFilters("tag", tagItem._id)}
                      >
                        {tagItem._id}
                      </div>
                    ))}
                    {tag && (
                      <div
                        className="font-thin md:text-base text-sm tracking-wide leading-9 capitalize cursor-pointer whitespace-nowrap"
                        onClick={() => handleQuery(catalogue, queryList, router, tag, "removetag")}
                      >
                        remove tag
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </ul>
        </div>

        <div className={`${isOpen ? "block" : "hidden"}`}>
          <button
            onClick={clearFilters}
            className="fixed bottom-0 w-1/3 left-0 bg-white md:text-sm text-xs text-center py-3 z-50"
          >
            CLEAR ALL
          </button>
          <button
            onClick={applyFilters}
            className="fixed bottom-0 w-3/4 left-1/3 bg-blue-500 text-white md:text-sm text-xs text-center py-3 z-50"
          >
            APPLY FILTERS
          </button>
        </div>
      </div>
    </>
  );
};

export default ProductsFilters;
