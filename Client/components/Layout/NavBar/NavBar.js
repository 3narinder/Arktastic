import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";

import { useRouter } from "next/router";

// REDUX
import { useSelector, useDispatch } from "react-redux";
import { getSearchList } from "../../../redux/products/products.actions";
import { logout } from "../../../redux/auth/auth.actions";
import { SEARCH_LIST_CLEAR } from "../../../redux/products/products.types";

// LOCALS
import { isEmpty, debounce } from "../../../helpers/lodash";

// ICONS
import { FiSearch, FiShoppingBag } from "react-icons/fi";
import {
  RiArrowDownSLine,
  RiArrowUpSLine,
  RiShoppingBag3Line,
} from "react-icons/ri";
import { VscSignIn, VscClose } from "react-icons/vsc";

import { AiOutlineRight, AiOutlineUser, AiFillStar } from "react-icons/ai";
import { BsJustify, BsX, BsBag } from "react-icons/bs";
import NavbarMenuMobile from "./NavbarMenuMobile";
import { w_Clothing } from "../../../helpers/constants";

// const HeaderBar = dynamic(() => import("./HeaderBar"), {
//   ssr: false,
// });
// const TimerBar = dynamic(() => import("./TimerBar"), {
//   ssr: false,
// });
const NavBarDropdown = dynamic(() => import("./NavBarDropdown"), {
  ssr: false,
});
const SkeletonCard = dynamic(() => import("../SkeletonLoadings/SkeletonCard"), {
  ssr: false,
});

const NavBar = () => {
  // Hooks
  const dispatch = useDispatch();
  const router = useRouter();

  const [dropdown, setdropdown] = useState("");
  const [iconToggle, seticonToggle] = useState(false);
  const [searchBool, setsearchBool] = useState(false);
  const [linksBool, setlinksBool] = useState(false);
  const [navMenu, setnavMenu] = useState("");
  const [subNavMenu, setsubNavMenu] = useState("");

  const [switcher, setswitcher] = useState(false);

  //To make search input autofocus
  // const searchRef = useRef();
  // searchRef.current?.focus();

  // inputs
  const [searchKeyword, setSearchKeyword] = useState("");

  // ---------- store --------- //
  const auth = useSelector((state) => state.auth);
  const { customerInfo } = auth;

  const productsState = useSelector((state) => state.productsState);
  const { search, searchLoading } = productsState;

  const cartState = useSelector((state) => state.cart);
  const { cartItems } = cartState;

  useEffect(() => {
    if (searchKeyword.length >= 3) {
      debounceSearchHandler(searchKeyword);
    }
    if (searchKeyword.length === 0) {
      dispatch({ type: SEARCH_LIST_CLEAR });
    }
    if (router.asPath) {
      setswitcher(false);
      setlinksBool(false);
      setdropdown("");
    }
    // !isMobile && setsubNavMenu(window.sessionStorage.getItem("menu"));
  }, [searchKeyword, router.asPath]);

  const debounceSearchHandler = useCallback(
    debounce((searchKeyword) => {
      // console.log(searchKeyword)
      dispatch(getSearchList(searchKeyword));
    }, 300),
    []
  );

  const navCloseHandler = () => {
    setlinksBool(false);
    setdropdown("");
    setsearchBool(false);
    setswitcher(false);
    setsubNavMenu("");
  };

  const openMenu = () => {
    setlinksBool(!linksBool);
    seticonToggle(!iconToggle);
    setdropdown("");
    setswitcher(false);
    setsubNavMenu("");
  };
  // functional functions
  const handleLogoutBtn = () => {
    dispatch(logout());
  };
  const goToCartHandler = () => {
    window.location.assign(`/cart`);
  };

  const submitSearchHandler = (e) => {
    e.preventDefault();
    router.push({
      pathname: "/products",
      query: {
        q: searchKeyword,
        page: 1,
      },
    });
    navCloseHandler();
  };

  const setsubNavMenuHandler = (menu) => {
    // !isMobile && window.sessionStorage.setItem("menu", menu);
    setsubNavMenu(menu);
    setdropdown("");
  };

  return (
    <>
      <div
        className="fixed z-30 top-0 left-0 right-0 md:text-white bg-zinc-900 py-3.5 md:pt-4 md:pb-1 px-3 md:px-11"
        onMouseLeave={() => {
          setdropdown("");
          setsubNavMenu("");
        }}
      >
        {/* {subNavMenu == "" && dropdown == "" && !switcher && <HeaderBar />} */}
        {/* {subNavMenu == "" && dropdown == "" && !switcher && <TimerBar />} */}

        {subNavMenu != "" && dropdown == "" && (
          <NavbarMenuMobile
            dropdown={dropdown}
            setdropdown={setdropdown}
            subNavMenu={subNavMenu}
            setsubNavMenu={setsubNavMenuHandler}
            navCloseHandler={navCloseHandler}
          />
        )}

        <div className="flex items-center justify-between">
          <NavBarDropdown
            dropdown={dropdown}
            setdropdown={setdropdown}
            subNavMenu={subNavMenu}
            setsubNavMenu={setsubNavMenu}
          />
          <div
            className={`md:block ${linksBool ? "block" : "hidden"}`}
            onClick={() => seticonToggle(false)}
          >
            <ul className="bg-white md:bg-zinc-900 absolute right-0 top-14 w-72 h-screen px-8 pt-14 md:p-0  shadow-lg md:shadow-none md:h-auto md:w-auto md:static md:flex md:items-center  uppercase md:text-base text-sm font-medium cursor-pointer">
              <div
                onClick={openMenu}
                className="md:hidden w-screen h-full backdrop-filter bg-zinc-700 bg-opacity-30 backdrop-blur-sm  fixed -z-1 top-14 left-0 right-0 "
              ></div>
              <div
                className="hidden md:flex items-center "
                onMouseEnter={() => setdropdown("")}
              >
                <a
                  href="/"
                  className="mr-4 flex items-center"
                  onClick={() => window.scrollTo(0, 0)}
                >
                  <Image
                    src="https://arktastic.s3.ap-southeast-2.amazonaws.com/live/images/ArkGrid.png"
                    height={35}
                    width={35}
                    quality={100}
                    alt="logo"
                    priority
                  />
                </a>
              </div>

              {/* HOME */}
              <a
                href="/"
                onClick={() => {
                  setsubNavMenuHandler("");
                }}
              >
                <>
                  <span
                    className={`hidden font-normal md:block p-2 mr-2 
                    `}
                  >
                    Home{" "}
                  </span>
                  <span className="md:hidden text-lg capitalize font-normal flex items-center mb-5 ">
                    Home
                  </span>
                </>
              </a>
              {/* WOMEN */}
              <li>
                <>
                  <span
                    className="hidden md:block"
                    // onMouseEnter={() => {
                    //   setdropdown("waccessories");
                    //   setsubNavMenu("");
                    // }}
                    onMouseEnter={() => setsubNavMenuHandler("women")}
                  >
                    <span
                      className={` w-auto font-light cursor-default mr-2 text-center p-2 border-b-2 border-transparent hover:border-red-400 ${
                        subNavMenu === "women" && "bg-zinc-800 border-red-400"
                      }`}
                    >
                      Women{" "}
                    </span>
                  </span>

                  <span
                    onClick={() => setsubNavMenuHandler("women")}
                    className="md:hidden text-lg capitalize flex items-center mb-5"
                  >
                    Women
                    <AiOutlineRight size={12} className="ml-2" />
                  </span>
                </>
              </li>

              {/* MEN */}
              <li>
                <>
                  <span
                    className="hidden md:block"
                    // onMouseEnter={() => {
                    //   setdropdown("waccessories");
                    //   setsubNavMenu("");
                    // }}
                    onMouseEnter={() => setsubNavMenuHandler("men")}
                  >
                    <span
                      className={` w-auto font-light cursor-default mr-2 text-center p-2 border-b-2 border-transparent hover:border-red-400  ${
                        subNavMenu === "men" && "bg-zinc-800 border-red-400"
                      }`}
                    >
                      Men{" "}
                    </span>
                  </span>

                  <span
                    onClick={() => setsubNavMenuHandler("men")}
                    className="md:hidden text-lg capitalize  flex items-center mb-5"
                  >
                    Men
                    <AiOutlineRight size={12} className="ml-2" />
                  </span>
                </>
              </li>

              {/* BEAUTY MENU OPTION */}
              <li
              // onClick={() => setsubNavMenuHandler("beauty")}
              // onMouseEnter={() => !isMobile && setsubNavMenuHandler("beauty")}
              >
                <>
                  <a
                    href="/beauty-store"
                    alt="Beauty store"
                    onMouseEnter={() => setsubNavMenuHandler("beauty")}
                  >
                    <span
                      className={`hidden md:block w-auto font-medium mr-2 text-center p-2 border-b-2 border-transparent hover:border-red-400 ${
                        router.asPath == "/beauty-store" && "bg-zinc-600 "
                      }`}
                    >
                      beauty{" "}
                    </span>
                  </a>
                  <span
                    onClick={() => setsubNavMenuHandler("beauty")}
                    className="md:hidden text-lg capitalize  flex  items-center mb-5"
                  >
                    beauty <AiOutlineRight size={12} className="ml-2" />
                  </span>
                </>
              </li>

              <li>
                <>
                  <a
                    href="/beauty?subcategory=sets"
                    alt="shop giftsets"
                    onMouseEnter={() => {
                      setsubNavMenu("");
                    }}
                  >
                    <span
                      className={`hidden md:block w-auto font-light mr-2 text-center p-2 border-b-2 border-transparent hover:border-red-400 ${
                        router.asPath == "/beauty?subcategory=sets" &&
                        "bg-zinc-600 "
                      }`}
                    >
                      Gift Sets{" "}
                    </span>

                    <span
                      onClick={() => {
                        setdropdown("");
                        setsubNavMenu("");
                      }}
                      className="md:hidden text-lg capitalize  flex  items-center mb-5"
                    >
                      Gift Sets
                      {/* <AiOutlineRight size={12} className="ml-2" /> */}
                    </span>
                  </a>
                </>
              </li>

              {/* joinus */}
              {/* <a href="/joinus">
                <span
                  className={`hidden md:block w-auto font-light mr-2 text-center p-2 border-b-2 border-transparent hover:border-red-400 ${
                    router.asPath == "/joinus"
                  }`}
                >
                  SELL
                </span>
              </a> */}

              {/* sale */}
              <li>
                <>
                  <a
                    href="/sale"
                    alt="sale"
                    onMouseEnter={() => {
                      setsubNavMenu("");
                    }}
                  >
                    <span
                      className={`hidden md:block w-auto font-base mr-2 text-red-500 text-center p-2 border-b-2 border-transparent hover:border-red-400 ${
                        router.asPath == "/sale" && "bg-zinc-600 "
                      }`}
                    >
                      Sale{" "}
                    </span>

                    <span
                      onClick={() => {
                        setdropdown("");
                        setsubNavMenu("");
                      }}
                      className="md:hidden text-lg capitalize text-red-500 flex items-center mb-5"
                    >
                      Sale
                    </span>
                  </a>
                </>
              </li>

              <li>
                <>
                  <a
                    href="/joinus"
                    onMouseEnter={() => {
                      setsubNavMenu("");
                    }}
                  >
                    <span
                      className={`hidden md:block w-auto font-light mr-2 text-center p-2 border-b-2 border-transparent hover:border-red-400 ${
                        router.asPath == "/joinus" && "bg-zinc-600 "
                      }`}
                    >
                      sell{" "}
                    </span>

                    <span
                      onClick={() => {
                        setdropdown("");
                        setsubNavMenu("");
                      }}
                      className="md:hidden text-lg capitalize  flex  items-center mb-5"
                    >
                      sell
                      {/* <AiOutlineRight size={12} className="ml-2" /> */}
                    </span>
                  </a>
                </>
              </li>

              {typeof window !== "undefined" && isEmpty(customerInfo) ? (
                <Link
                  prefetch={false}
                  href={`/login?redirecturl=${router.asPath}`}
                >
                  <li className="md:hidden mt-10 text-lg capitalize ">
                    <div>
                      <span className="md:hidden font-normal text-lg capitalize  flex items-center mb-5">
                        Login
                        {/* <AiOutlineRight size={12} className="ml-2" /> */}
                      </span>
                    </div>
                  </li>
                </Link>
              ) : (
                <Link prefetch={false} href="/profile">
                  <li className="md:hidden">
                    <div>
                      <span className="md:hidden font-normal  mt-10 text-lg capitalize  flex items-center mb-5">
                        Account <AiOutlineRight size={12} className="ml-2" />
                      </span>
                    </div>
                  </li>
                </Link>
              )}

              <Link prefetch={false} href="/cart">
                <li className="md:hidden">
                  <div>
                    <span className="md:hidden  font-normal  text-lg capitalize flex  items-center mb-7">
                      Your Bag
                      <AiOutlineRight size={12} className="ml-2" />
                    </span>
                  </div>
                </li>
              </Link>

              {typeof window !== "undefined" && isEmpty(customerInfo) && (
                <div className="md:hidden capitalize font-light">
                  <p> Become a part of Arktastic Network</p>
                  <div className="flex items-center mt-2 ">
                    {/* <a
                      href="/joinus"
                      className="rounded-2xl outline-none  capitalize py-1 px-4 mr-5 bg-zinc-50 text-zinc-800"
                    >
                      joinus
                    </a> */}
                    <a
                      href="/register"
                      className="rounded-2xl outline-none  capitalize py-1 px-4 border-black border"
                    >
                      signup
                    </a>
                  </div>
                </div>
              )}
            </ul>
          </div>

          <div className="md:hidden flex items-center text-white justify-between w-full">
            {/* MOBILE NAV HEADER  */}
            <div className=" md:hidden flex items-center ">
              <a href="/" className="mr-1 flex items-center">
                <Image
                  src="https://arktastic.s3.ap-southeast-2.amazonaws.com/live/images/ArkGrid.png"
                  // src="/assets/logo/logo.png"
                  height={30}
                  width={30}
                  quality={100}
                  priority
                  alt="logo"
                />
              </a>
              {switcher ? (
                <RiArrowUpSLine
                  className=" opacity-70"
                  size={21}
                  onClick={() => setswitcher(false)}
                />
              ) : (
                <RiArrowDownSLine
                  className=" opacity-70"
                  onClick={() => {
                    setswitcher(true);
                    linksBool && setlinksBool(false);
                    subNavMenu && setsubNavMenu("");
                    dropdown && setdropdown("");
                  }}
                  size={21}
                />
              )}
            </div>
            <div className="w-8/12 mx-auto" onClick={() => setsearchBool(true)}>
              <div className="relative w-auto ml-auto">
                <div
                  // onChange={(e) => setSearchKeyword(e.target.value)}
                  className="py-2 px-3 border rounded-3xl  w-full md:text-sm text-xs  border-none outline-none bg-zinc-700"
                >
                  {searchKeyword || (
                    <span className="text-xxs capitalize opacity-50">
                      what are you looking for?
                    </span>
                  )}
                </div>
                <FiSearch
                  size={15}
                  className="absolute top-1/2 right-2 transform -translate-x-1/2 -translate-y-1/2 text-zinc-500"
                  // onClick={submitSearchHandler}
                />
              </div>
            </div>
            <div className="relative" onClick={goToCartHandler}>
              <BsBag size={21} />
              <span className="mx-2 absolute -top-1 -right-3 bg-red-600 flex items-center justify-center text-xxxs text-white h-3 w-3 rounded-lg">
                {cartItems?.products ? cartItems?.products.length : 0}
              </span>
            </div>
            <div
              className="flex items-center ml-auto justify-end w-7 h-7 opacity-80"
              onClick={openMenu}
            >
              <div className="w-6 flex items-center justify-center relative">
                <span
                  className={`-translate-y-2 transform transition w-full h-px bg-current absolute`}
                ></span>

                <span
                  className={`opacity-100 transform transition w-full h-px bg-current absolute`}
                ></span>

                <span
                  className={`translate-y-2 transform transition w-full h-px bg-current absolute`}
                ></span>
              </div>
            </div>
          </div>

          <div
            className={`absolute left-0 right-0 bg-current  w-100 shadow-2xl md:shadow-xl  md:rounded-br-xl  md:rounded-bl-xl rounded-br-3xl  rounded-bl-3xl  uppercase ${
              switcher ? "block" : "hidden"
            }`}
            style={{ top: "100%" }}
          >
            <div
              className="absolute bg-opacity-40 bg-zinc-900 h-screen -z-1 w-full"
              onClick={() => setswitcher(false)}
            ></div>
            <div className=" md:text-base text-sm  md:mx-80 gap-y-5 md:gap-0 text-white text-center px-8 py-10">
              <div className="grid grid-cols-2 items-center child-mb-8 ">
                <a href="/beauty-store">
                  <div>
                    <p className="tracking-widest md:text-base text-sm font-medium ">
                      beauty store
                    </p>
                  </div>
                </a>
                <a href="/watches-store">
                  <div>
                    <p className="tracking-widest md:text-base text-sm font-medium ">
                      watches store
                    </p>
                  </div>
                </a>
                <a href="/sunglasses-store">
                  <div>
                    <p className="tracking-widest md:text-base text-sm  font-medium ">
                      sunglasses store
                    </p>
                  </div>
                </a>
                <a href="/giftsets">
                  <div>
                    <p className="tracking-widest md:text-base text-sm  font-medium ">
                      Gift Sets
                    </p>
                  </div>
                </a>
              </div>
            </div>
          </div>

          <div
            className="hidden md:flex items-center cursor-pointer"
            onMouseEnter={() => setdropdown("")}
          >
            <div
              className="mr-4"
              onMouseEnter={() => setnavMenu("")}
              onClick={() => setsearchBool(!searchBool)}
            >
              <h4 className="hidden md:flex flex-col items-center justify-center md:text-base text-sm">
                <FiSearch size={20} className="mb-1 cursor-pointer" />
              </h4>
            </div>
            <div className="relative list-none ">
              {navMenu == "auth" && (
                <div
                  className="absolute bg-white  right-1 top-11 rounded -z-1 cursor-pointer"
                  onMouseLeave={() => setnavMenu("")}
                >
                  {isEmpty(customerInfo) ? (
                    <div className="px-4 border flex items-center flex-col justify-center w-44 h-36 rounded-md">
                      <Link
                        prefetch={false}
                        href={`/login?redirecturl=${router.asPath}`}
                      >
                        <li className="w-full mb-2 btn--font cursor-pointer">
                          <VscSignIn className="inline mr-2" />
                          <span>Login</span>
                        </li>
                      </Link>
                      <Link prefetch={false} href="/register">
                        <li className="w-full btn--font cursor-pointer">
                          <VscSignIn className="inline mr-2" />
                          <span>Register</span>
                        </li>
                      </Link>
                    </div>
                  ) : (
                    <div className="w-52 px-6 py-6 child-mb-2 shadow-lg">
                      <h4 className="uppercase tracking-wide text-zinc-800 text-sm font-semibold font-serif">
                        {customerInfo.firstName}
                      </h4>

                      <Link
                        prefetch={false}
                        href={{
                          pathname: "/profile",
                          query: {
                            settings: "",
                          },
                        }}
                      >
                        <li className="cursor-pointer border-r-4 border-transparent  hover:border-red-400">
                          <span className="text-zinc-700 font-light">
                            Dashboard
                          </span>
                        </li>
                      </Link>
                      <Link
                        prefetch={false}
                        href={{
                          pathname: "/profile",
                          query: {
                            settings: "address",
                          },
                        }}
                      >
                        <li className="cursor-pointer border-r-4 border-transparent hover:border-red-400">
                          <span className="text-zinc-700 font-light">
                            Address
                          </span>
                        </li>
                      </Link>
                      <Link
                        prefetch={false}
                        href={{
                          pathname: "/profile",
                          query: {
                            settings: "wishlist",
                          },
                        }}
                      >
                        <li className="cursor-pointer border-r-4 border-transparent hover:border-red-400">
                          <span className="text-zinc-700 font-light">
                            Wishlist
                          </span>
                        </li>
                      </Link>
                      <Link
                        prefetch={false}
                        href={{
                          pathname: "/profile",
                          query: {
                            settings: "orders",
                          },
                        }}
                      >
                        <li className="cursor-pointer border-r-4 border-transparent hover:border-red-400">
                          <span className="text-zinc-700 font-light">
                            Orders
                          </span>
                        </li>
                      </Link>

                      <Link
                        prefetch={false}
                        href={{
                          pathname: "/profile",
                          query: {
                            settings: "account details",
                          },
                        }}
                      >
                        <li className="cursor-pointer border-r-4 border-transparent hover:border-red-400">
                          <span className="text-zinc-700 font-light">
                            Account details
                          </span>
                        </li>
                      </Link>

                      <li className="cursor-pointer text-red-400 border-r-4 border-transparent hover:border-red-400">
                        <span onClick={handleLogoutBtn} className="__600">
                          Logout
                        </span>
                      </li>
                    </div>
                  )}
                </div>
              )}

              <h4
                onMouseEnter={() => setnavMenu("auth")}
                className="flex flex-col items-center justify-center md:text-base text-sm mr-4"
              >
                {/* TODO:onHover fix */}
                <AiOutlineUser size={20} className="mb-1 cursor-pointer" />
              </h4>
            </div>

            <div>
              <h4
                onClick={goToCartHandler}
                onMouseEnter={() => setnavMenu("bag")}
                className="flex flex-col items-center justify-center relative md:text-base text-sm"
              >
                <BsBag size={20} className="mr-2 mb-1 cursor-pointer" />
                <span className="mx-2 absolute -top-1 -right-4 bg-red-600 flex items-center justify-center md:text-sm text-xs text-white h-4 w-4 rounded-lg">
                  {cartItems?.products ? cartItems?.products.length : 0}
                </span>
              </h4>
            </div>
          </div>
        </div>
        {/* SUB NAV-MENU */}
        <div className="hidden md:block w-full mt-2 pl-28">
          <div className="flex items-center rounded md:text-sm text-xs font-medium uppercase ">
            {/* WOMEN SUBMENU */}
            {subNavMenu == "women" && (
              <>
                <Link prefetch={false} href="/women-watches">
                  <span
                    onMouseEnter={() => setdropdown("w_watches")}
                    className={`hidden md:block  w-auto font-light text-center p-2 border-b-2 border-transparent hover:border-red-400 hover:bg-zinc-700 ${
                      dropdown == "w_watches" && "bg-zinc-600 border-red-400"
                    }`}
                  >
                    Watches{" "}
                  </span>
                </Link>
                <Link prefetch={false} href="/women-sunglasses">
                  <span
                    onMouseEnter={() => setdropdown("w_sunglasses")}
                    className={`hidden md:block  w-auto font-light text-center p-2 border-b-2 border-transparent hover:border-red-400 hover:bg-zinc-700 ${
                      dropdown == "w_sunglasses" && "bg-zinc-600 border-red-400"
                    }`}
                  >
                    Sunglasses{" "}
                  </span>
                </Link>

                {w_Clothing.map((el) => (
                  <Link key={el} prefetch={false} href={`/${el}`}>
                    <span
                      onMouseEnter={() => setdropdown("")}
                      className="hidden md:block underline cursor-pointer w-auto font-light mr-2 text-center p-2 border-b-2 border-transparent hover:text-blue-400"
                    >
                      {el.split("-").join(" ")}
                    </span>
                  </Link>
                ))}
              </>
            )}

            {subNavMenu == "men" && (
              <>
                <Link prefetch={false} href="/men-watches">
                  <span
                    onMouseEnter={() => setdropdown("m_watches")}
                    className={`hidden md:block  w-auto font-light text-center p-2 border-b-2 border-transparent hover:border-red-400 hover:bg-zinc-700 ${
                      dropdown == "w_watches" && "bg-zinc-600 border-red-400"
                    }`}
                  >
                    Watches{" "}
                  </span>
                </Link>
                <Link prefetch={false} href="/men-sunglasses">
                  <span
                    onMouseEnter={() => setdropdown("m_sunglasses")}
                    className={`hidden md:block  w-auto font-light text-center p-2 border-b-2 border-transparent hover:border-red-400 hover:bg-zinc-700 ${
                      dropdown == "w_sunglasses" && "bg-zinc-600 border-red-400"
                    }`}
                  >
                    Sunglasses{" "}
                  </span>
                </Link>
              </>
            )}

            {/* BEAUTY SUB-MENU */}
            {subNavMenu == "beauty" && (
              <>
                <span
                  onMouseEnter={() => setdropdown("beauty_by_brands")}
                  className={`hidden md:block w-auto  font-light text-center p-2 border-b-2 border-transparent hover:border-red-400 hover:bg-zinc-600 ${
                    dropdown == "beauty_by_brands" &&
                    "bg-zinc-600 border-red-400"
                  }`}
                >
                  shop by brands{" "}
                </span>
                <span
                  onMouseEnter={() => setdropdown("bskincare")}
                  className={`hidden md:block w-auto  font-light text-center p-2 border-b-2 border-transparent hover:border-red-400 hover:bg-zinc-600 ${
                    dropdown == "bskincare" && "bg-zinc-600 border-red-400"
                  }`}
                >
                  skincare{" "}
                </span>
                <span
                  onMouseEnter={() => setdropdown("bmakeup")}
                  className={`hidden md:block w-auto  font-light text-center p-2 border-b-2 border-transparent hover:border-red-400 hover:bg-zinc-600 ${
                    dropdown == "bmakeup" && "bg-zinc-600 border-red-400"
                  }`}
                >
                  makeup{" "}
                </span>

                <span
                  onMouseEnter={() => setdropdown("bhair")}
                  className={`hidden md:block w-auto  font-light text-center p-2 border-b-2 border-transparent hover:border-red-400 hover:bg-zinc-600 ${
                    dropdown == "bhair" && "bg-zinc-600 border-red-400"
                  }`}
                >
                  hair &amp; body
                </span>

                {/* <Link prefetch={false} href="/beauty?filter_origin=k-beauty">
                  <span
                    className="whitespace-nowrap hidden md:block w-auto font-normal text-center p-2 border-b-2 border-transparent cursor-pointer hover:bg-zinc-600"
                    onMouseEnter={() => setdropdown("")}
                  >
                    K Beauty
                  </span>
                </Link>
                <Link prefetch={false} href="/j-beauty">
                  <span
                    className="whitespace-nowrap hidden md:block w-auto font-normal text-center p-2 border-b-2 border-transparent cursor-pointer hover:bg-zinc-600"
                    onMouseEnter={() => setdropdown("")}
                  >
                    J Beauty
                  </span>
                </Link> */}
                <Link prefetch={false} href="/beauty-store">
                  <span
                    className="whitespace-nowrap hidden md:block w-auto font-normal text-center p-2 border-b-2 text-red-400 border-transparent cursor-pointer hover:bg-zinc-600"
                    onMouseEnter={() => setdropdown("")}
                  >
                    Beauty Store
                  </span>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>

      {/* NAVBAR SEARCH BAR */}
      <div
        className={`fixed top-0 left-0 right-0 z-40 shadow-lg bg-current h-screen md:h-28 md:pt-6 w-full mx-auto  ${
          searchBool ? "block" : "hidden"
        }`}
      >
        <div className="grid place-items-center text-center h-auto   relative">
          <form
            onSubmit={submitSearchHandler}
            className="mt-2 flex items-center relative"
          >
            <div
              className="absolute md:mb-1 -left-9  text-end cursor-pointer flex items-end justify-center"
              onClick={() => setsearchBool(false)}
            >
              <VscClose
                className="text-2xl md:text-2xl text-white"
                onClick={() => setSearchKeyword("")}
              />
            </div>
            <input
              value={searchKeyword}
              autoFocus
              onChange={(e) => setSearchKeyword(e.target.value)}
              className="outline-none w-64 nav-width p-2 rounded-sm border-b "
              ref={(inputElement) => {
                // constructs a new function on each render
                if (inputElement) {
                  inputElement.focus();
                }
              }}
              type="text"
              placeholder="Search: cosrx, armani"
            />
          </form>
          <div className="absolute w-full h-screen nav-width md:h-auto shadow-xl m-0 left-50 right-50 top-12 bg-white flex items-center flex-col mt-3 ">
            {searchLoading ? (
              <div className="grid grid-cols-2 md:grid-cols-4  w-full ">
                <div className="w-96 nav-width">
                  <SkeletonCard cols={1} />
                </div>
                <div className="w-96 nav-width">
                  <SkeletonCard cols={1} />
                </div>{" "}
                <div className="w-96 nav-width">
                  <SkeletonCard cols={1} />
                </div>{" "}
                <div className="w-96 nav-width">
                  <SkeletonCard cols={1} />
                </div>
              </div>
            ) : (
              search?.length > 0 && (
                <div className="text-left w-full p-6">
                  <p className="uppercase mb-2 md:text-sm text-xs font-medium">
                    related products
                  </p>
                  <div className="grid grid-cols-2 md:grid-cols-4 items-start justify-between">
                    {search?.length > 0 &&
                      search.map((autocomplete, i) => (
                        <article
                          className="w-36 mx-2 mb-2 md:mb-0"
                          key={autocomplete._id}
                          onClick={navCloseHandler}
                        >
                          <a href={`/details/${autocomplete.slug}`}>
                            <Image
                              src={autocomplete && autocomplete.images[0]?.url}
                              alt="product"
                              height={200}
                              width={200}
                              objectFit="contain"
                              quality={98}
                              priority
                            />
                            <div className="mt-2 md:text-sm text-xs text-left">
                              <h5 className="text-xxs opacity-80">
                                {autocomplete.brand}
                              </h5>
                              <h5>{autocomplete.name}</h5>
                              {autocomplete.numReviews >= 1 && (
                                <div className="flex items-center">
                                  <span className="flex items-center">
                                    <AiFillStar
                                      size={16}
                                      color="#FFC947"
                                      className="flex items-center"
                                    />
                                  </span>
                                  <span className="flex items-center ml-1">
                                    {autocomplete.rating.toFixed(1)}
                                  </span>
                                </div>
                              )}
                              <h4 className="pt-2 md:text-sm text-xs font-medium">
                                ${autocomplete.price.toFixed(2)}
                              </h4>
                            </div>
                          </a>
                        </article>
                      ))}
                  </div>
                  <div className="text-center border w-full mt-5 p-2 whitespace-nowrap ">
                    <Link
                      prefetch={false}
                      href={{
                        pathname: "/products",
                        query: {
                          q: searchKeyword,
                          page: 1,
                        },
                      }}
                    >
                      <h4 onClick={navCloseHandler}>
                        <span className="uppercase cursor-pointer opacity-80 md:text-base text-sm">
                          See All results
                        </span>
                      </h4>
                    </Link>
                  </div>
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default NavBar;
