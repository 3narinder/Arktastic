// /* eslint-disable jsx-a11y/anchor-is-valid */
// import $ from "jquery";
// import { useEffect, useState, useCallback,Fragment } from "react";
// import { useSelector, useDispatch } from "react-redux";
// import { listCategories, listCategories } from "../../../redux/category/categoryActions";
// import PerfectScrollbar from "react-perfect-scrollbar";
// import { withRouter, useNavigate } from "react-router-dom";
// import { debounce } from "lodash";
// import { Menu, Transition } from '@headlessui/react'
// // icons
// import * as Icon from "react-feather";
// import { debounceDelay } from "../../../config/Reusable";
// import SelectOption from "../../reuseablefields/SelectOption";
// import {BiSearch,BiFilter} from "react-icons/bi";
// import {BsFilterLeft} from "react-icons/bs";
// import {MdArrowDropDown} from "react-icons/md";

// const ProductFilterAdmin = ({
//   isOpenTrigger,
//   setisOpenTrigger,
//   pathname,
//   location,
//   openNav,
//   closeNav,
//   applyBulkHandler,
//   setSearchQuery,
//   merchant,
// }) => {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   let querym = new URLSearchParams(location.search);
//   const mid = querym.get("mid");
//   const subcategory = querym.get("subcategory");
//   const draft = querym.get("draft");
//   let status = querym.get("status");
//   const type = querym.get("type");
//   const brand = querym.get("brand");
//   const category = querym.get("category");

//   const params = new URLSearchParams();

//   const departmentState = useSelector((state) => state.departmentState);
//   const { departments } = departmentState;

//   const categoryState = useSelector((state) => state.categoryState);
//   const { subcategories } = categoryState;

//   useEffect(() => {
//     $(".accordion__title").on("click", function (e) {
//       if ($(this).parent().siblings().hasClass("active")) {
//         $(this).parent().siblings().removeClass("active");
//         $(this).siblings(".accordion__content").slideToggle("fast", "linear");
//       } else {
//         $(this).siblings(".accordion__content").slideToggle("fast", "linear");
//         $(this).parent().siblings().children(".accordion__content").slideUp("fast", "linear");
//         $(this).parent().siblings().removeClass("active");
//         $(this).addClass("active");
//       }
//     });
//     dispatch(listDepartments());
//   }, []);

//   const categoriesSelector = (e) => {
//     dispatch(listCategories(e));
//     params.append("category", e);
//     subcategory && params.append("subcategory", subcategory);
//     draft && params.append("draft", draft);
//     brand && params.append("brand", brand);
//     status && params.append("status", status);
//     type && params.append("type", type);
//     navigate({
//       pathname: pathname,
//       search: "mid=" + merchant?._id + "&" + params.toString(),
//     });
//   };

//   const subcategorySelector = (e) => {
//     params.append("subcategory", e);
//     category && params.append("category", category);
//     draft && params.append("draft", draft);
//     brand && params.append("brand", brand);
//     status && params.append("status", status);
//     type && params.append("type", type);
//     navigate({
//       pathname: pathname,
//       search: "mid=" + merchant?._id + "&" + params.toString(),
//     });
//     closeFilters();
//   };

//   const draftSelector = (e) => {
//     params.append("draft", e);
//     category && params.append("category", category);
//     subcategory && params.append("subcategory", subcategory);
//     status && params.append("status", status);
//     type && params.append("type", type);
//     navigate({
//       pathname: pathname,
//       search: `mid=${mid}&${params.toString()}`,
//     });
//     closeFilters();
//   };

//   const typeSelector = (e) => {
//     params.append("type", e);
//     category && params.append("category", category);
//     subcategory && params.append("subcategory", subcategory);
//     type && params.append("type", type);
//     status && params.append("status", status);
//     draft && params.append("draft", draft);
//     navigate({
//       pathname: pathname,
//       search: "mid=" + merchant?._id + "&" + params.toString(),
//     });
//     closeFilters();
//   };

//   const statusSelector = (e) => {
//     params.append("status", e);
//     subcategory && params.append("subcategory", subcategory);
//     category && params.append("category", category);
//     draft && params.append("draft", draft);
//     brand && params.append("brand", brand);
//     type && params.append("type", type);
//     navigate({
//       pathname: pathname,
//       search: "mid=" + merchant?._id + "&" + params.toString(),
//     });
//     closeFilters();
//   };

//   const brandSelector = (e) => {
//     params.append("brand", e);
//     category && params.append("category", category);
//     subcategory && params.append("subcategory", subcategory);
//     draft && params.append("draft", draft);
//     status && params.append("status", status);
//     type && params.append("type", type);
//     navigate({
//       pathname: pathname,
//       search: "mid=" + merchant?._id + "&" + params.toString(),
//     });
//     closeFilters();
//   };

//   const closeFilters = () => {
//     setisOpenTrigger(false);
//   };
//   const clearTags = (name) => {
//     var ele = document.getElementsByName(name);
//     for (var i = 0; i < ele.length; i++) {
//       ele[i].checked = false;
//     }
//     category && params.append("category", category);
//     subcategory && params.append("subcategory", subcategory);
//     draft && params.append("draft", draft);
//     status && params.append("status", status);
//     type && params.append("type", type);
//     brand && params.append("brand", brand);
//     params.delete(name);
//     navigate({
//       pathname: pathname,
//       search: "mid=" + merchant?._id + "&" + params.toString(),
//     });
//   };
//   const clearAllFilters = () => {
//     navigate({
//       pathname: pathname,
//       search: "mid=" + merchant?._id,
//     });
//   };

//   const debounceSearchQuery = useCallback(
//     debounce((e) => {
//       setSearchQuery(e);
//     }, debounceDelay),
//     []
//   );

//   function classNames(...classes) {
//     return classes.filter(Boolean).join(' ')
//   }

//   return (
//     <section >
//       <div className="py-2 flex flex-wrap items-end -mx-6 overflow-hidden">
//         <div className="mt-6 relative px-6 py-2 w-1/2 overflow-hidden sm:w-1/2">
//           <BiSearch className="absolute left-10 top-1/2 transform -translate-y-1/2 text-zinc-400" />
//           <input
//             className="focus:border-light-blue-500 focus:ring-1 focus:ring-light-blue-500 focus:outline-none w-full text-sm text-black placeholder-gray-500 border border-gray-200 rounded-md py-2 pl-10"
//             type="text"
//             aria-label="Filter projects"
//             placeholder="Filter products"
//             onChange={(e) => debounceSearchQuery(e.target.value)}
//           />
//         </div>

//         <div className="mt-6 px-6 w-1/2 py-2 overflow-hidden sm:w-1/2  flex flex-center items-end">
//           <div >
//             <Menu as="div" className="relative inline-block text-left">
//               <div>
//                 <Menu.Button className="inline-flex items-center justify-center w-full rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-sm font-medium text-zinc-700 hover:bg-zinc-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-100 focus:ring-indigo-500">
//                   Brands <MdArrowDropDown size={19}/>
//                 </Menu.Button>
//               </div>

//               <Transition
//                 as={Fragment}
//                 enter="transition ease-out duration-100"
//                 enterFrom="transform opacity-0 scale-95"
//                 enterTo="transform opacity-100 scale-100"
//                 leave="transition ease-in duration-75"
//                 leaveFrom="transform opacity-100 scale-100"
//                 leaveTo="transform opacity-0 scale-95"
//               >
//                 <Menu.Items className="z-40 origin-top-right relative right-0 mt-2 w-56 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 focus:outline-none">
//                   <div className="py-1 overflow-y-scroll max-h-48">
//                     {merchant?.brands
//                       .sort((a, b) =>
//                         a.brandSlug > b.brandSlug ? 1 : b.brandSlug > a.brandSlug ? -1 : 0
//                       )
//                       .map((brand) => (
//                         <Menu.Item>
//                           {({ active }) => (
//                             <p
//                               href="#"
//                               onClick={() => brandSelector(brand.brandSlug)}
//                               className={classNames(
//                                 active ? "bg-zinc-100 text-zinc-900" : "text-zinc-700",
//                                 "block px-4 py-2 text-sm"
//                               )}
//                             >
//                               {brand.brandSlug}
//                             </p>
//                           )}
//                         </Menu.Item>
//                       ))}
//                     <div
//                       onClick={() => clearTags("brand")}
//                       className="bg-green-100 text-green-700
//             block px-4 py-2 text-sm"
//                     >
//                       <h4>clear</h4>
//                     </div>
//                   </div>
//                 </Menu.Items>
//               </Transition>
//             </Menu>
//           </div>
//           <span className="hidden sm:block ml-3 ">
//             <button type="button" onClick={openNav} className="btn--outline outline--blue">
//               <BsFilterLeft className="mr-2" />
//               {/* <LinkIcon className="-ml-1 mr-2 h-5 w-5 text-zinc-500" aria-hidden="true" /> */}
//               Filters
//             </button>
//           </span>
//         </div>
//       </div>
//       <div className="flex items-end  justify-between">
//         <div className=" flex col-md-7 flex-grow pt-2 relative mx-auto text-zinc-600">
//           {/* <button type="submit" className="absolute right-0 top-0 mt-5 mr-4">
//             icon
//           </button> */}
//         </div>
//         <div className="flex flex-none items-end"></div>
//       </div>

//       <div className="hashtable__menu__buttons lg:w-1/2 w-full px-1.5 flex items-center hashtable__menu__dropdown">
//         {/* <div className="dropdown productvendor--dropdown">
//           <div className="dropdown-select">
//             <span>Options</span>
//             <Icon.ChevronDown size={14} />
//           </div>
//           <div className="dropdown-list">
//             <div
//               onClick={() => applyBulkHandler("out")}
//               className="dropdown-list__item flex items-center make-hover"
//             >
//               <label for="option1">Make it Draft</label>
//             </div>
//             <div
//               onClick={() => applyBulkHandler("in")}
//               className="dropdown-list__item flex items-center make-hover"
//             >
//               <label for="option2">Make it active</label>
//             </div>
//           </div>
//         </div> */}

//         {/* <div className="dropdown text-center trackwith--dropdown">
//           <div className="dropdown-select">
//             <span>track with</span>
//             <Icon.ChevronDown size={14} />
//           </div>
//           <div className="dropdown-list">
//             <div className="dropdown-list__item text-left">
//               <h4>clear</h4>
//             </div>
//           </div>
//         </div> */}

//         <div id="mySidenav" className="sidenav">
//           <div className="sidenav__header">
//             <a
//               href="#!"
//               className="closebtn flex justify-between items-center"
//               onClick={closeNav}
//             >
//               <h4>More Filters</h4>
//               <span className="closeicon">&times;</span>
//             </a>
//           </div>
//           <hr />

//           <div className="sidenav__options">
//             <div className="producttype">
//               <button className="dropdown-btn flex justify-between">
//                 <h4 className="sidenav__title">Categories</h4>
//                 <Icon.ChevronDown size={14} />
//               </button>
//               <div className="dropdown-container d-block">
//                 {categories &&
//                   categories.map((cat) => (
//                     <li onClick={() => categoriesSelector(cat.slug)} key={cat._id}>
//                       <h5>{cat.name}</h5>
//                     </li>
//                   ))}
//               </div>
//             </div>
//             {category && (
//               <div className="producttype">
//                 <button className="dropdown-btn flex justify-between">
//                   <h4 className="sidenav__title">Subcategories</h4>
//                   <Icon.ChevronDown size={14} />
//                 </button>
//                 <div className="dropdown-container d-block">
//                   {subcategories &&
//                     categories.map((scat) => (
//                       <li onClick={() => subcategorySelector(scat.slug)} key={scat._id}>
//                         <h5>{scat.name}</h5>
//                       </li>
//                     ))}
//                 </div>
//               </div>
//             )}
//             <div className="productvendor">
//               <button className="dropdown-btn flex justify-between">
//                 <h4 className="sidenav__title">Brands</h4>
//                 <Icon.ChevronDown size={14} />
//               </button>
//               <div className="dropdown-container d-block">
//                 {merchant?.brands.map((brand) => (
//                   <ul className="flex items-center">
//                     <li
//                       onClick={() => brandSelector(brand.brandSlug)}
//                       className="input__label"
//                       for={brand.brandSlug}
//                     >
//                       {brand.brandSlug}
//                     </li>
//                   </ul>
//                 ))}

//                 <p onClick={() => clearTags("brand")}>clear</p>
//               </div>
//             </div>

//             {/* <div className="taggedwith">
//               <button className="dropdown-btn flex justify-between">
//                 <h4 className="sidenav__title">Tagged with</h4>
//                 <Icon.ChevronDown size={14} />
//               </button>
//               <div className="dropdown-container">
//                 <div >
//                   <input className="sidenav__input" type="text" id="option1" name="" id="" />
//                 </div>
//                 <div >
//                   <p>clear</p>
//                 </div>
//               </div>
//             </div> */}

//             <div className="status">
//               <button className="dropdown-btn flex justify-between">
//                 <h4 className="sidenav__title">status</h4>
//                 <Icon.ChevronDown size={14} />
//               </button>
//               <ul className="dropdown-container d-block">
//                 <li onClick={() => statusSelector("active")} className="flex items-center">
//                   <h5>In Stock</h5>
//                 </li>
//                 <li onClick={() => statusSelector("draft")} className="flex items-center">
//                   <h5>Out of Stock</h5>
//                 </li>
//                 <li onClick={() => statusSelector("all")} className="flex items-center">
//                   <h5>All</h5>
//                 </li>
//               </ul>
//             </div>

//             <div className="status pb">
//               <button className="dropdown-btn flex justify-between">
//                 <h4 className="sidenav__title">Type</h4>
//                 <Icon.ChevronDown size={14} />
//               </button>
//               <ul className="dropdown-container d-block">
//                 <li onClick={() => draftSelector("all")} className="flex items-center">
//                   <h5>All</h5>
//                 </li>
//                 <li onClick={() => draftSelector("approved")} className="flex items-center">
//                   <h5>Approved</h5>
//                 </li>
//                 <li
//                   onClick={() => draftSelector("UNAPPROVED_BY_MERCHANT")}
//                   className="flex items-center"
//                 >
//                   <h5>Disabled by merchant</h5>
//                 </li>
//                 <li
//                   onClick={() => draftSelector("NEWLY_CREATED")}
//                   className="flex items-center"
//                 >
//                   <h5>New Added</h5>
//                 </li>
//                 <li
//                   onClick={() => draftSelector("RAW_PRICE_CHANGED")}
//                   className="flex items-center"
//                 >
//                   <h5>Price Modified</h5>
//                 </li>
//                 <li
//                   onClick={() => draftSelector("RAW_PRICE_REMOVED")}
//                   className="flex items-center"
//                 >
//                   <h5>Price Removed</h5>
//                 </li>
//                 <li
//                   onClick={() => draftSelector("PROBLEM_WITH_PRODUCT_IMAGES")}
//                   className="flex items-center"
//                 >
//                   <h5>Broken Images</h5>
//                 </li>
//                 <li
//                   onClick={() => draftSelector("PROBLEM_WITH_PRODUCT_METADATA")}
//                   className="flex items-center"
//                 >
//                   <h5>Broken Content</h5>
//                 </li>
//                 <li
//                   onClick={() => draftSelector("TO_BE_PROVED")}
//                   className="flex items-center"
//                 >
//                   <h5>Ready to be approved</h5>
//                 </li>{" "}
//                 <li
//                   onClick={() => draftSelector("MARK_DUPLICATE")}
//                   className="flex items-center"
//                 >
//                   <h5>Mark Duplicate</h5>
//                 </li>
//                 <li
//                   onClick={() => draftSelector("CHEAPER_IN_MARKET")}
//                   className="flex items-center"
//                 >
//                   <h5>Very cheaper elsewhere</h5>
//                 </li>
//               </ul>
//             </div>
//             {/* <div className="availability">
//               <button className="dropdown-btn flex justify-between">
//                 <h4 className="sidenav__title">availability</h4>
//                 <Icon.ChevronDown size={14} />
//               </button>
//               <div className="dropdown-container d-block">
//                 <div className="flex items-center">
//                   <input className="input__radio" type="radio" id="option1" name="" id="" />
//                   <label className="input__label" for="option1">
//                     Available on Dayrize Direct Intergration
//                   </label>
//                 </div>

//                 <div className="flex items-center">
//                   <input className="input__radio" type="radio" id="option1" name="" id="" />
//                   <label className="input__label" for="option1">
//                     Unavailable on Dayrize Direct Intergration
//                   </label>
//                 </div>

//                 <div className="flex items-center">
//                   <input className="input__radio" type="radio" id="option1" name="" id="" />
//                   <label className="input__label" for="option1">
//                     Available on Facebook
//                   </label>
//                 </div>

//                 <div className="flex items-center">
//                   <input className="input__radio" type="radio" id="option1" name="" id="" />
//                   <label className="input__label" for="option1">
//                     Unavailable on Facebook
//                   </label>
//                 </div>

//                 <div className="flex items-center">
//                   <input className="input__radio" type="radio" id="option1" name="" id="" />
//                   <label className="input__label" for="option1">
//                     Available on Google
//                   </label>
//                 </div>

//                 <div className="flex items-center">
//                   <input className="input__radio" type="radio" id="option1" name="" id="" />
//                   <label className="input__label" for="option1">
//                     Unavailable on Google
//                   </label>
//                 </div>

//                 <div className="flex items-center">
//                   <input className="input__radio" type="radio" id="option1" name="" id="" />
//                   <label className="input__label" for="option1">
//                     Available on Instagram (discontinued)
//                   </label>
//                 </div>

//                 <div className="flex items-center">
//                   <input className="input__radio" type="radio" id="option1" name="" id="" />
//                   <label className="input__label" for="option1">
//                     Unavailable on Instagram (discontinued)
//                   </label>
//                 </div>
//                 <div className="flex items-center">
//                   <input className="input__radio" type="radio" id="option1" name="" id="" />
//                   <label className="input__label" for="option1">
//                     Available on Online Store
//                   </label>
//                 </div>
//                 <div className="flex items-center">
//                   <input className="input__radio" type="radio" id="option1" name="" id="" />
//                   <label className="input__label" for="option1">
//                     Unavailable on Online Store
//                   </label>
//                 </div>
//                 <p>clear</p>
//               </div>
//             </div> */}
//             {/*
//             <div className="collection">
//               <button className="dropdown-btn flex justify-between">
//                 <h4 className="sidenav__title">collection</h4>
//                 <Icon.ChevronDown size={14} />
//               </button>
//               <div className="dropdown-container">
//                 <div className="collection__input">
//                   <input
//                     className="sidenav__input"
//                     type="text"
//                     id="option1"
//                     name=""
//                     id=""
//                     placeholder="search for collection"
//                   />
//                   <i className="fa fa-search collection__searchicon" aria-hidden="true"></i>
//                 </div>
//                 <div className="flex items-center">
//                   <input className="input__radio" type="radio" id="option1" name="" id="" />
//                   <label className="input__label" for="option1">
//                     Gift Card
//                   </label>
//                 </div>

//                 <div className="flex items-center">
//                   <input className="input__radio" type="radio" id="option1" name="" id="" />
//                   <label className="input__label" for="option1">
//                     Home Range
//                   </label>
//                 </div>

//                 <div className="flex items-center">
//                   <input className="input__radio" type="radio" id="option1" name="" id="" />
//                   <label className="input__label" for="option1">
//                     Jacket
//                   </label>
//                 </div>

//                 <div className="flex items-center">
//                   <input className="input__radio" type="radio" id="option1" name="" id="" />
//                   <label className="input__label" for="option1">
//                     Jeans
//                   </label>
//                 </div>

//                 <div className="flex items-center">
//                   <input className="input__radio" type="radio" id="option1" name="" id="" />
//                   <label className="input__label" for="option1">
//                     Jumper
//                   </label>
//                 </div>
//                 <div className="flex items-center">
//                   <input className="input__radio" type="radio" id="option1" name="" id="" />
//                   <label className="input__label" for="option1">
//                     Ladies Bag
//                   </label>
//                 </div>
//                 <p>clear</p>
//               </div>
//             </div> */}
//             <div className="sidenav__footer flex justify-content-around items-center">
//               <button onClick={clearAllFilters} className="btn btn--white">
//                 clear all filters
//               </button>
//               <button className="btn btn--green">done</button>
//             </div>
//           </div>
//         </div>
//         {/* <div className="flex items-center hashtable__menu__buttons__right">
//           <div className="dropdown text-center sort--dropdown">
//             <div className="dropdown-select">
//               <span>Sort</span>
//               <Icon.MoreVertical size={14} />
//             </div>
//             <div className="dropdown-list">
//               <div className="dropdown-list__item flex items-center">
//                 <input type="checkbox" name="" id="option1" />
//                 <label for="option1">Product title A–Z</label>
//               </div>
//               <div className="dropdown-list__item flex items-center">
//                 <input type="checkbox" name="" id="option2" />
//                 <label for="option2">Product title Z–A</label>
//               </div>
//               <div className="dropdown-list__item flex items-center">
//                 <input type="checkbox" name="" id="option3" />
//                 <label for="option3">Created (oldest first)</label>
//               </div>
//               <div className="dropdown-list__item flex items-center">
//                 <input type="checkbox" name="" id="option4" />
//                 <label for="option4">Created (newest first)</label>
//               </div>
//               <div className="dropdown-list__item flex items-center">
//                 <input type="checkbox" name="" id="option5" />
//                 <label for="option5">Updated (oldest first)</label>
//               </div>
//               <div className="dropdown-list__item flex items-center">
//                 <input type="checkbox" name="" id="option6" />
//                 <label for="option6">Low inventory</label>
//               </div>
//               <div className="dropdown-list__item flex items-center">
//                 <input type="checkbox" name="" id="option7" />
//                 <label for="option7">High inventory</label>
//               </div>
//               <div className="dropdown-list__item flex items-center">
//                 <input type="checkbox" name="" id="option8" />
//                 <label for="option8">Product type A–Z</label>
//               </div>
//               <div className="dropdown-list__item flex items-center">
//                 <input type="checkbox" name="" id="option9" />
//                 <label for="option9">Product type Z-A</label>
//               </div>
//               <div className="dropdown-list__item flex items-center">
//                 <input type="checkbox" name="" id="option10" />
//                 <label for="option10">Vendor A–Z</label>
//               </div>
//               <div className="dropdown-list__item flex items-center">
//                 <input type="checkbox" name="" id="option11" />
//                 <label for="option11">Vendor Z-A</label>
//               </div>
//             </div>
//           </div>

//           <div className="dropdown text-center sort--selectoption">
//             <select className="dropdown-select" name="" id="">
//               <option value="">Product Title A–Z</option>
//               <option value="">Product Title Z–A</option>
//               <option value="">Created (Oldest First)</option>
//               <option value="">Updated (Oldest First)</option>
//               <option value="">Low Inventory</option>
//               <option value="">High Inventory</option>
//             </select>
//           </div>
//         </div> */}
//       </div>
//     </section>
//   );
// };

// export default withRouter(ProductFilterAdmin);
