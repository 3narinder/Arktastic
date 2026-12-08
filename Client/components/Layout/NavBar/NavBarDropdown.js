// search with SUB-<name of subcat>
import Link from "next/link";
import Image from "next/image";
import { AiOutlineLeft } from "react-icons/ai";
import { isMobile } from "react-device-detect";

import {
  beautyBrands,
  hairBrands,
  hairProductCategory,
  hairProductType,
  hairSkinType,
  makeupBrands,
  makeupProductCategory,
  makeupSubcategories,
  makeupSkinType,
  w_WatchesBrands,
  skincareBrands,
  skincareProductCategory,
  skincareSkinType,
  w_WatchesSubcategories,
  w_SunglassesTypes,
  w_SunglassesLensEffects,
  w_SunglassesShapes,
  w_SunglassesBrands,
  w_WatchesStraps,
  m_WatchesSubcategories,
  m_WatchesStraps,
  m_WatchesBrands,
  skincareSubcategories,
  w_Clothing,
  bodySubCategories,
  bodySkinType,
} from "../../../helpers/constants";
const NavBarDropdown = ({ dropdown, setdropdown, subNavMenu, setsubNavMenu }) => {
  const handlePreviousMenu = (e, name) => {
    e.stopPropagation();
    setsubNavMenu(name);
    setdropdown("");
  };
  return (
    <div
      className={`fixed top-14 right-0 w-72 md:w-auto ${
        subNavMenu != "" ? "md:top-24" : "md:top-16"
      } z-50 md:-z-1 md:left-24 md:right-24 bg-white  block cursor-pointer ${
        dropdown != "" && "h-screen md:h-4/6 pl-7 md:pr-0 py-4 md:p-8  pb-20 shadow-lg"
      }`}
      onMouseLeave={() => {
        setdropdown("");
      }}
    >
      <div
        className={`navbar-scrollbar h-full  overflow-y-auto w-11/12`}
        onClick={() => isMobile && setsubNavMenu("")}
      >
        {/* ---------------------- WOMEN DROPDOWNS ---------------- */}
        {/* Watches Dropdown */}
        {dropdown == "w_watches" && (
          <div className="container-xlarge">
            <div className="mobile-only">
              <div className="md:text-base text-sm text-bold capitalize mb-2 flex items-center justify-between">
                <div className="flex items-center" onClick={(e) => handlePreviousMenu(e, "women")}>
                  <AiOutlineLeft className="mr-2" /> <span>women</span>
                </div>
                <Link
                  href={{
                    pathname: "/women-watches",
                  }}
                  passHref
                >
                  <a className="block cursor-pointer text-zinc-700 hover:text-blue-600  ">
                    Show all
                  </a>
                </Link>
              </div>
              <hr />
            </div>
            <div className="grid grid-cols-1 md:flex list-none">
              <div className="mt-6 md:mt-0 w-52 md:text-base text-sm">
                <div className="mb-2 capitalize">
                  <Link
                    href={{
                      pathname: "/women-watches",
                    }}
                    prefetch={false}
                  >
                    <a className="block cursor-pointer block font-semibold capitalize text-zinc-600 mb-3 md:mb-5 underline">
                      Shop Watches
                    </a>
                  </Link>
                  <Link
                    href={{
                      pathname: "/women-watches",
                      query: {
                        sortby: "createdAt",
                        sortdir: -1,
                      },
                    }}
                    prefetch={false}
                  >
                    <a className="block cursor-pointer text-zinc-700 hover:text-blue-600 mb-1 md:mb-2 font-medium">
                      new arrivals
                    </a>
                  </Link>

                  <Link
                    href={{
                      pathname: "/women-watches",
                      query: {
                        sortby: "reviews",
                        sortdirection: -1,
                      },
                    }}
                    prefetch={false}
                  >
                    <a className="block cursor-pointer text-red-400  hover:text-blue-600mb-1 md:mb-2 font-medium">
                      Hot
                    </a>
                  </Link>

                  <Link
                    href={{
                      pathname: "/women-watches",
                      query: {
                        sortby: "price",
                        sortdirection: 1,
                      },
                    }}
                    prefetch={false}
                  >
                    <a className="block cursor-pointer text-zinc-700 hover:text-blue-600 mb-1 md:mb-2 font-medium">
                      Budget
                    </a>
                  </Link>
                </div>
              </div>

              {/* ROW-accessories-SHOPBYCATEGORY */}
              <div className="mt-6 md:mt-0 w-52 md:text-base text-sm">
                <div className="mb-2 capitalize">
                  <a className="block font-semibold capitalize text-zinc-600 mb-3 md:mb-5 ">
                    Shop by style
                  </a>

                  {w_WatchesSubcategories.map((subcat) => (
                    <Link
                      key={subcat}
                      href={{
                        pathname: `/women-watches/${subcat}`,
                      }}
                      passhref
                      prefetch={false}
                    >
                      <a className="block cursor-pointer text-zinc-700 hover:text-blue-600 mb-1 md:mb-2">
                        {subcat}
                      </a>
                    </Link>
                  ))}
                </div>
                <div className="mb-3 mt-6 capitalize">
                  <a className="block font-semibold capitalize text-zinc-600 mb-3 md:mb-5 ">
                    Strap Type
                  </a>

                  {w_WatchesStraps.map((strap) => (
                    <Link
                      key={strap}
                      href={{
                        pathname: `/women-watches`,
                        query: {
                          filter_strap: strap,
                          page: 1,
                        },
                      }}
                      passhref
                      prefetch={false}
                    >
                      <a className="block cursor-pointer text-zinc-700 hover:text-blue-600 mb-1 md:mb-2">
                        {strap}
                      </a>
                    </Link>
                  ))}
                </div>
              </div>

              {/* ROW-accessories-SHOPBYBRAND */}
              <div className="mt-6 md:mt-0 w-52 md:text-base text-sm">
                <div className="mb-2 capitalize">
                  <a className="block font-semibold capitalize text-zinc-600 mb-3 md:mb-5 ">
                    Shop by Brand
                  </a>

                  {w_WatchesBrands.map((brand) => (
                    <Link
                      key={brand}
                      href={{
                        pathname: `/women-watches/${brand}`,
                      }}
                      passhref
                      prefetch={false}
                    >
                      <a className="block cursor-pointer text-zinc-700 hover:text-blue-600 mb-1 md:mb-2">
                        {brand?.split("-").join(" ")}
                      </a>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="pr-4">
                <Link
                  href={{
                    pathname: "/watches-store",
                  }}
                  passHref
                >
                  <div className="block cursor-pointer">
                    <a className="block cursor-pointer text-zinc-700 hover:text-blue-600 block font-semibold capitalize text-zinc-600 mb-4">
                      Visit Watches Store
                    </a>
                    <Image
                      src="/assets/navbar/watches-store.jpg"
                      height={320}
                      width={320}
                      objectFit="contain"
                      quality={98}
                      alt="watches Store"
                    />
                  </div>
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Sunglasses Dropdown */}
        {dropdown == "w_sunglasses" && (
          <div className="container-xlarge">
            <div className="mobile-only">
              <div className="md:text-base text-sm text-bold capitalize mb-2 flex items-center justify-between">
                <div className="flex items-center" onClick={(e) => handlePreviousMenu(e, "women")}>
                  <AiOutlineLeft className="mr-2" /> <span>women</span>
                </div>
                <Link
                  href={{
                    pathname: "/women-sunglasses",
                  }}
                  passHref
                >
                  <a className="block cursor-pointer text-zinc-700 hover:text-blue-600  ">
                    Show all
                  </a>
                </Link>
              </div>
              <hr />
            </div>
            <div className="grid grid-cols-1 md:flex list-none">
              <div className="mt-6 md:mt-0 w-52 md:text-base text-sm">
                <div className="mb-2 capitalize">
                  <Link
                    href={{
                      pathname: "/women-sunglasses",
                    }}
                  >
                    <a className="block cursor-pointer text-zinc-600 hover:text-blue-600 font-bold capitalize mb-3 md:mb-5 underline">
                      Shop sunglasses
                    </a>
                  </Link>
                  <Link
                    href={{
                      pathname: "/women-sunglasses",
                      query: {
                        sortby: "createdAt",
                        sortdir: -1,
                      },
                    }}
                  >
                    <a className="block cursor-pointer text-zinc-700 hover:text-blue-600 mb-1 md:mb-2 font-medium">
                      new arrivals
                    </a>
                  </Link>
                  <Link
                    href={{
                      pathname: "/women-sunglasses",
                      query: {
                        sortby: "reviews",
                        sortdir: 1,
                      },
                    }}
                  >
                    <a className="block cursor-pointer mb-1 md:mb-2 font-medium text-red-500">
                      Hot
                    </a>
                  </Link>
                  <Link
                    href={{
                      pathname: "/women-sunglasses",
                      query: {
                        sortby: "budget",
                        sortdir: 1,
                      },
                    }}
                  >
                    <a className="block cursor-pointer text-zinc-700 hover:text-blue-600 mb-1 md:mb-2 font-medium">
                      Most popular
                    </a>
                  </Link>
                </div>
              </div>

              {/* ROW-accessories-SHOPBYCATEGORY */}
              <div className="mt-6 md:mt-0 w-52 md:text-base text-sm">
                <div className="mb-2 capitalize">
                  <a className="block font-semibold capitalize text-zinc-600 mb-3 md:mb-5 ">
                    Shop by Frame Type
                  </a>

                  {w_SunglassesTypes.map((type) => (
                    <Link
                      key={type}
                      href={{
                        pathname: `/women-sunglasses`,
                        query: {
                          filter_frameType: type.toLowerCase(),
                          page: 1,
                        },
                      }}
                      passhref
                    >
                      <a className="block cursor-pointer text-zinc-700 hover:text-blue-600 mb-1 md:mb-2">
                        {type}
                      </a>
                    </Link>
                  ))}
                </div>
                <div className="mt-10 mb-2 capitalize">
                  <a className="block font-semibold capitalize text-zinc-600 mb-3 md:mb-5 ">
                    Shop by Lens Effect
                  </a>

                  {w_SunglassesLensEffects.map((type) => (
                    <Link
                      key={type}
                      href={{
                        pathname: `/women-sunglasses`,
                        query: {
                          filter_lensEffect: type.toLowerCase(),
                          page: 1,
                        },
                      }}
                      passhref
                    >
                      <a className="block cursor-pointer text-zinc-700 hover:text-blue-600 mb-1 md:mb-2">
                        {type}
                      </a>
                    </Link>
                  ))}
                </div>
              </div>

              {/* ROW-accessories-SHOPBYBRAND */}
              <div className="mt-6 md:mt-0 w-52 md:text-base text-sm">
                <div className="mb-2 capitalize">
                  <a className="block font-semibold capitalize text-zinc-600 mb-3 md:mb-5 ">
                    Shop by Shapes
                  </a>

                  {w_SunglassesShapes.map((shape) => (
                    <Link
                      key={shape}
                      href={{
                        pathname: `/women-sunglasses`,
                        query: {
                          filter_frameShape: shape.toLowerCase(),
                          page: 1,
                        },
                      }}
                      passhref
                    >
                      <a className="block cursor-pointer text-zinc-700 hover:text-blue-600 mb-1 md:mb-2">
                        {shape?.split("-").join(" ")}
                      </a>
                    </Link>
                  ))}
                </div>
              </div>

              {/* ROW-accessories-SHOPBYBRAND */}
              <div className="mt-6 md:mt-0 w-52 md:text-base text-sm">
                <div className="mb-2 capitalize">
                  <a className="block font-semibold capitalize text-zinc-600 mb-3 md:mb-5 ">
                    Shop by Brand
                  </a>

                  {w_SunglassesBrands.map((brand) => (
                    <Link
                      key={brand}
                      href={{
                        pathname: `/women-sunglasses/${brand.toLowerCase()}`,
                      }}
                      passhref
                    >
                      <a className="block cursor-pointer text-zinc-700 hover:text-blue-600 mb-1 md:mb-2">
                        {brand?.split("-").join(" ")}
                      </a>
                    </Link>
                  ))}
                </div>
              </div>
              <div className="pr-4">
                <Link
                  href={{
                    pathname: "/sunglasses-store",
                  }}
                  passHref
                >
                  <div className="block cursor-pointer">
                    <a className="block cursor-pointer text-zinc-700 hover:text-blue-600 block font-semibold capitalize text-zinc-600 mb-4">
                      Visit Sunglasses Store
                    </a>
                    <Image
                      src="/assets/navbar/sunglasses-store.jpg"
                      height={320}
                      width={320}
                      objectFit="contain"
                      quality={98}
                      alt="sunglasses Store"
                    />
                  </div>
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* ---------------------- WOMEN DROPDOWNS ---------------- */}
        {/* Watches Dropdown */}
        {dropdown == "m_watches" && (
          <div className="container-xlarge">
            <div className="mobile-only">
              <div className="md:text-base text-sm text-bold capitalize mb-2 flex items-center justify-between">
                <div className="flex items-center" onClick={(e) => handlePreviousMenu(e, "men")}>
                  <AiOutlineLeft className="mr-2" /> <span>men</span>
                </div>
                <Link
                  href={{
                    pathname: "/men-watches",
                  }}
                  passHref
                >
                  <a className="block cursor-pointer text-zinc-700 hover:text-blue-600  ">
                    Show all
                  </a>
                </Link>
              </div>
              <hr />
            </div>
            <div className="grid grid-cols-1 md:flex list-none">
              <div className="mt-6 md:mt-0 w-52 md:text-base text-sm">
                <div className="mb-2 capitalize">
                  <Link
                    href={{
                      pathname: "/men-watches",
                    }}
                    prefetch={false}
                  >
                    <a className="block cursor-pointer block font-semibold capitalize text-zinc-600 mb-3 md:mb-5 underline">
                      Shop Watches
                    </a>
                  </Link>
                  <Link
                    href={{
                      pathname: "/men-watches",
                      query: {
                        sortby: "createdAt",
                        sortdir: -1,
                      },
                    }}
                    prefetch={false}
                  >
                    <a className="block cursor-pointer text-zinc-700 hover:text-blue-600 mb-1 md:mb-2 font-medium">
                      new arrivals
                    </a>
                  </Link>

                  <Link
                    href={{
                      pathname: "/men-watches",
                      query: {
                        sortby: "reviews",
                        sortdirection: -1,
                      },
                    }}
                    prefetch={false}
                  >
                    <a className="block cursor-pointer text-red-400  hover:text-blue-600mb-1 md:mb-2 font-medium">
                      Hot
                    </a>
                  </Link>

                  <Link
                    href={{
                      pathname: "/men-watches",
                      query: {
                        sortby: "price",
                        sortdirection: 1,
                      },
                    }}
                    prefetch={false}
                  >
                    <a className="block cursor-pointer text-zinc-700 hover:text-blue-600 mb-1 md:mb-2 font-medium">
                      Budget
                    </a>
                  </Link>
                </div>
              </div>

              {/* ROW-accessories-SHOPBYCATEGORY */}
              <div className="mt-6 md:mt-0 w-52 md:text-base text-sm">
                <div className="mb-2 capitalize">
                  <a className="block font-semibold capitalize text-zinc-600 mb-3 md:mb-5 ">
                    Shop by style
                  </a>
                  {m_WatchesSubcategories.map((subcat) => (
                    <Link
                      key={subcat}
                      href={{
                        pathname: `/men-watches/${subcat}`,
                      }}
                      passhref
                      prefetch={false}
                    >
                      <a className="block cursor-pointer text-zinc-700 hover:text-blue-600 mb-1 md:mb-2">
                        {subcat}
                      </a>
                    </Link>
                  ))}
                </div>
                <div className="mb-3 mt-6 capitalize">
                  <a className="block font-semibold capitalize text-zinc-600 mb-3 md:mb-5 ">
                    Strap Type
                  </a>
                  {m_WatchesStraps.map((strap) => (
                    <Link
                      key={strap}
                      href={{
                        pathname: `/men-watches`,
                        query: {
                          filter_strap: strap,
                          page: 1,
                        },
                      }}
                      passhref
                      prefetch={false}
                    >
                      <a className="block cursor-pointer text-zinc-700 hover:text-blue-600 mb-1 md:mb-2">
                        {strap}
                      </a>
                    </Link>
                  ))}
                </div>
              </div>

              {/* ROW-accessories-SHOPBYBRAND */}
              <div className="mt-6 md:mt-0 w-52 md:text-base text-sm">
                <div className="mb-2 capitalize">
                  <a className="block font-semibold capitalize text-zinc-600 mb-3 md:mb-5 ">
                    Shop by Brand
                  </a>
                  {m_WatchesBrands.map((brand) => (
                    <Link
                      key={brand}
                      href={{
                        pathname: `/men-watches/${brand}`,
                      }}
                      passhref
                      prefetch={false}
                    >
                      <a className="block cursor-pointer text-zinc-700 hover:text-blue-600 mb-1 md:mb-2">
                        {brand?.split("-").join(" ")}
                      </a>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="pr-4">
                <Link
                  href={{
                    pathname: "/watches-store",
                  }}
                  passHref
                >
                  <div className="block cursor-pointer">
                    <a className="block cursor-pointer text-zinc-700 hover:text-blue-600 block font-semibold capitalize text-zinc-600 mb-4">
                      Visit Watches Store
                    </a>
                    <Image
                      src="/assets/navbar/watches-store.jpg"
                      height={320}
                      width={320}
                      objectFit="contain"
                      quality={98}
                      alt="watches Store"
                    />
                  </div>
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Sunglasses Dropdown */}
        {dropdown == "m_sunglasses" && (
          <div className="container-xlarge">
            <div className="mobile-only">
              <div className="md:text-base text-sm text-bold capitalize mb-2 flex items-center justify-between">
                <div className="flex items-center" onClick={(e) => handlePreviousMenu(e, "men")}>
                  <AiOutlineLeft className="mr-2" /> <span>men</span>
                </div>
                <Link
                  href={{
                    pathname: "/men-sunglasses",
                  }}
                  passHref
                >
                  <a className="block cursor-pointer text-zinc-700 hover:text-blue-600  ">
                    Show all
                  </a>
                </Link>
              </div>
              <hr />
            </div>
            <div className="grid grid-cols-1 md:flex list-none">
              <div className="mt-6 md:mt-0 w-52 md:text-base text-sm">
                <div className="mb-2 capitalize">
                  <Link
                    href={{
                      pathname: "/men-sunglasses",
                    }}
                  >
                    <a className="block cursor-pointer text-zinc-600 hover:text-blue-600 font-bold capitalize mb-3 md:mb-5 underline">
                      Shop sunglasses
                    </a>
                  </Link>
                  <Link
                    href={{
                      pathname: "/men-sunglasses",
                      query: {
                        sortby: "createdAt",
                        sortdir: -1,
                      },
                    }}
                  >
                    <a className="block cursor-pointer text-zinc-700 hover:text-blue-600 mb-1 md:mb-2 font-medium">
                      new arrivals
                    </a>
                  </Link>
                  <Link
                    href={{
                      pathname: "/men-sunglasses",
                      query: {
                        sortby: "reviews",
                        sortdir: 1,
                      },
                    }}
                  >
                    <a className="block cursor-pointer mb-1 md:mb-2 font-medium text-red-500">
                      Hot
                    </a>
                  </Link>
                  <Link
                    href={{
                      pathname: "/men-sunglasses",
                      query: {
                        sortby: "budget",
                        sortdir: 1,
                      },
                    }}
                  >
                    <a className="block cursor-pointer text-zinc-700 hover:text-blue-600 mb-1 md:mb-2 font-medium">
                      Most popular
                    </a>
                  </Link>
                </div>
              </div>

              {/* ROW-accessories-SHOPBYCATEGORY */}
              <div className="mt-6 md:mt-0 w-52 md:text-base text-sm">
                <div className="mb-2 capitalize">
                  <a className="block font-semibold capitalize text-zinc-600 mb-3 md:mb-5 ">
                    Shop by Frame Type
                  </a>

                  {w_SunglassesTypes.map((type) => (
                    <Link
                      key={type}
                      href={{
                        pathname: `/men-sunglasses`,
                        query: {
                          filter_frameType: type.toLowerCase(),
                          page: 1,
                        },
                      }}
                      passhref
                    >
                      <a className="block cursor-pointer text-zinc-700 hover:text-blue-600 mb-1 md:mb-2">
                        {type}
                      </a>
                    </Link>
                  ))}
                </div>
                <div className="mt-10 mb-2 capitalize">
                  <a className="block font-semibold capitalize text-zinc-600 mb-3 md:mb-5 ">
                    Shop by Lens Effect
                  </a>

                  {w_SunglassesLensEffects.map((type) => (
                    <Link
                      key={type}
                      href={{
                        pathname: `/men-sunglasses`,
                        query: {
                          filter_lensEffect: type.toLowerCase(),
                          page: 1,
                        },
                      }}
                      passhref
                    >
                      <a className="block cursor-pointer text-zinc-700 hover:text-blue-600 mb-1 md:mb-2">
                        {type}
                      </a>
                    </Link>
                  ))}
                </div>
              </div>

              {/* ROW-accessories-SHOPBYBRAND */}
              <div className="mt-6 md:mt-0 w-52 md:text-base text-sm">
                <div className="mb-2 capitalize">
                  <a className="block font-semibold capitalize text-zinc-600 mb-3 md:mb-5 ">
                    Shop by Shapes
                  </a>

                  {w_SunglassesShapes.map((shape) => (
                    <Link
                      key={shape}
                      href={{
                        pathname: `/men-sunglasses`,
                        query: {
                          filter_frameShape: shape.toLowerCase(),
                          page: 1,
                        },
                      }}
                      passhref
                    >
                      <a className="block cursor-pointer text-zinc-700 hover:text-blue-600 mb-1 md:mb-2">
                        {shape?.split("-").join(" ")}
                      </a>
                    </Link>
                  ))}
                </div>
              </div>

              {/* ROW-accessories-SHOPBYBRAND */}
              <div className="mt-6 md:mt-0 w-52 md:text-base text-sm">
                <div className="mb-2 capitalize">
                  <a className="block font-semibold capitalize text-zinc-600 mb-3 md:mb-5 ">
                    Shop by Brand
                  </a>

                  {w_SunglassesBrands.map((brand) => (
                    <Link
                      key={brand}
                      href={{
                        pathname: `/men-sunglasses/${brand.toLowerCase()}`,
                      }}
                      passhref
                    >
                      <a className="block cursor-pointer text-zinc-700 hover:text-blue-600 mb-1 md:mb-2">
                        {brand?.split("-").join(" ")}
                      </a>
                    </Link>
                  ))}
                </div>
              </div>
              <div className="pr-4">
                <Link
                  href={{
                    pathname: "/sunglasses-store",
                  }}
                  passHref
                >
                  <div className="block cursor-pointer">
                    <a className="block cursor-pointer text-zinc-700 hover:text-blue-600 block font-semibold capitalize text-zinc-600 mb-4">
                      Visit Sunglasses Store
                    </a>
                    <Image
                      src="/assets/navbar/sunglasses-store.jpg"
                      height={320}
                      width={320}
                      objectFit="contain"
                      quality={98}
                      alt="sunglasses Store"
                    />
                  </div>
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* ---------------------- BEAUTY DROPDOWNS ---------------- */}

        {/* SUB-BEAUTY BY BRANDS */}
        {dropdown == "beauty_by_brands" && (
          <div className="container-xlarge">
            <div className="mobile-only">
              <div className=" font-semibold md:text-base text-sm capitalize mb-1  flex items-center justify-between">
                <div
                  className="flex items-center block cursor-pointer"
                  onClick={(e) => handlePreviousMenu(e, "beauty")}
                >
                  <AiOutlineLeft size={9} className="mr-2" /> <span>beauty</span>
                </div>
              </div>
              <hr />
            </div>

            <div className="grid grid-cols-1 md:flex list-none">
              {/* ROW-BEAUTY_BY_BRANDS */}
              <div className="mt-6 md:mt-0 w-full md:text-base text-sm">
                <div className="block font-semibold capitalize text-zinc-600 mb-3 md:mb-5">
                  Shop By Brands
                </div>
                <div className="mb-2 capitalize columns-4">
                  {beautyBrands.map((brand) => (
                    <Link
                      key={brand}
                      href={{
                        pathname: `/${brand}`,
                      }}
                      passhref
                      prefetch={false}
                    >
                      <a className="block cursor-pointer text-zinc-700 hover:text-blue-600 mb-1 md:mb-2">
                        {brand.split("-").join(" ").split("and").join("&")}
                      </a>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="pr-4">
                <Link
                  href={{
                    pathname: "/beauty-store",
                  }}
                  passHref
                >
                  <div className="block cursor-pointer">
                    <a className="block cursor-pointer text-zinc-700 hover:text-blue-600 block font-semibold capitalize text-zinc-600 mb-4">
                      Visit Beauty Store
                    </a>
                    <Image
                      src="/assets/navbar/beauty-store.jpg"
                      height={320}
                      width={320}
                      objectFit="contain"
                      quality={98}
                      alt="Beauty Store"
                    />
                  </div>
                </Link>
              </div>
            </div>
          </div>
        )}
        {/* SUB-SKINCARE */}
        {dropdown == "bskincare" && (
          <div className="container-xlarge">
            <div className="mobile-only">
              <div className=" font-semibold md:text-base text-sm capitalize mb-1  flex items-center justify-between">
                <div
                  className="flex items-center block cursor-pointer"
                  onClick={(e) => handlePreviousMenu(e, "beauty")}
                >
                  <AiOutlineLeft size={9} className="mr-2" /> <span>beauty</span>
                </div>
                <Link
                  href={{
                    pathname: "/skincare",
                  }}
                  passHref
                >
                  <a className="block cursor-pointer text-zinc-700 hover:text-blue-600 md:text-sm text-xs">
                    Show all
                  </a>
                </Link>
              </div>
              <hr />
            </div>

            <div className="grid grid-cols-1 md:flex list-none">
              <div className="mt-6 md:mt-0 w-52 md:text-base text-sm">
                <div className="mb-2 capitalize">
                  <Link
                    href={{
                      pathname: "/skincare",
                    }}
                  >
                    <a className="block cursor-pointer block font-semibold capitalize text-zinc-600 mb-3 md:mb-5 underline">
                      Shop Skincare
                    </a>
                  </Link>
                  <Link
                    href={{
                      pathname: "/skincare",
                      query: {
                        sortby: "createdAt",
                        sortdir: -1,
                      },
                    }}
                  >
                    <a className="block cursor-pointer text-zinc-700 hover:text-blue-600 mb-1 md:mb-2">
                      new arrivals
                    </a>
                  </Link>
                  <Link
                    href={{
                      pathname: "/skincare",
                      query: {
                        sortby: "counter",
                        sortdir: 1,
                      },
                    }}
                  >
                    <a className="block cursor-pointer mb-1 md:mb-2 text-red-500">Hot</a>
                  </Link>
                  <Link
                    href={{
                      pathname: "/skincare",
                      query: {
                        sortby: "reviews",
                        sortdir: 1,
                      },
                    }}
                  >
                    <a className="block cursor-pointer text-zinc-700 hover:text-blue-600 mb-1 md:mb-2">
                      Most popular
                    </a>
                  </Link>
                </div>
              </div>

              {/* ROW-SKINCARE-SHOPBYCATEGORY */}
              <div className="mt-6 md:mt-0 w-52 md:text-base text-sm">
                <div className="mb-2 capitalize">
                  <a className="block font-semibold capitalize text-zinc-600 mb-3 md:mb-5 ">
                    Shop by category
                  </a>

                  {skincareSubcategories.map((subcat) => (
                    <Link
                      key={subcat}
                      href={{
                        pathname: `/skincare/${subcat}`,
                      }}
                      passhref
                      prefetch={false}
                    >
                      <a className="block cursor-pointer text-zinc-700 hover:text-blue-600 mb-1 md:mb-2">
                        {subcat.split("-").join(" ").split("and").join("&")}
                      </a>
                    </Link>
                  ))}
                </div>
              </div>

              {/* ROW-SKINCARE-SHOPBYSKINTYPE */}
              <div className="mt-6 md:mt-0 w-52 md:text-base text-sm">
                <div className="mb-2 capitalize">
                  <a className="block font-semibold capitalize text-zinc-600 mb-3 md:mb-5 ">
                    Shop by Skin Type
                  </a>

                  {skincareSkinType.map((skintype) => (
                    <Link
                      key={skintype}
                      href={{
                        pathname: "/skincare",
                        query: {
                          filter_skinType: skintype,
                        },
                      }}
                      passhref
                    >
                      <a className="block cursor-pointer text-zinc-700 hover:text-blue-600 mb-1 md:mb-2">
                        {skintype}
                      </a>
                    </Link>
                  ))}
                </div>
              </div>

              {/* ROW-SKINCARE-SHOPBYBRANDS */}
              <div className="mt-6 md:mt-0 w-52 md:text-base text-sm">
                <div className="mb-2 capitalize">
                  <a className="block font-semibold capitalize text-zinc-600 mb-3 md:mb-5 ">
                    Shop by brand
                  </a>

                  {skincareBrands.map((brand) => (
                    <Link
                      key={brand}
                      href={{
                        pathname: `/skincare/${brand}`,
                      }}
                      passhref
                      prefetch={false}
                    >
                      <a className="block cursor-pointer text-zinc-700 hover:text-blue-600 mb-1 md:mb-2">
                        {brand?.split("-").join(" ")}
                      </a>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="pr-4">
                <Link
                  href={{
                    pathname: "/beauty-store",
                  }}
                  passHref
                >
                  <div className="block cursor-pointer">
                    <a className="block cursor-pointer text-zinc-700 hover:text-blue-600 block font-semibold capitalize text-zinc-600 mb-4">
                      Visit Beauty Store
                    </a>
                    <Image
                      src="/assets/navbar/beauty-store.jpg"
                      height={320}
                      width={320}
                      objectFit="contain"
                      quality={98}
                      alt="Beauty Store"
                    />
                  </div>
                </Link>
              </div>
            </div>
          </div>
        )}
        {/* SUB-MAKEUP */}
        {dropdown == "bmakeup" && (
          <div className="container-xlarge">
            <div className="mobile-only">
              <div className="block font-semibold md:text-base text-sm capitalize mb-1  flex items-center justify-between">
                <div
                  className="flex items-center "
                  onClick={(e) => handlePreviousMenu(e, "beauty")}
                >
                  <AiOutlineLeft size={9} className="mr-2" /> <span>beauty</span>
                </div>
                <Link
                  href={{
                    pathname: "/makeup",
                  }}
                  passHref
                >
                  <a className="block cursor-pointer text-zinc-700 hover:text-blue-600 md:text-sm text-xs">
                    Show all
                  </a>
                </Link>
              </div>
              <hr />
            </div>

            <div className="grid grid-cols-1 md:flex list-none">
              <div className="mt-6 md:mt-0 w-52 md:text-base text-sm">
                <div className="mb-2 capitalize">
                  <Link
                    href={{
                      pathname: "/makeup",
                    }}
                  >
                    <a className="block cursor-pointer block font-semibold capitalize text-zinc-600 mb-3 md:mb-5 underline">
                      Shop makeup
                    </a>
                  </Link>
                  <Link
                    href={{
                      pathname: "/makeup",
                      query: {
                        sortby: "createdAt",
                        sortdir: -1,
                      },
                    }}
                  >
                    <a className="block cursor-pointer text-zinc-700 hover:text-blue-600 mb-1 md:mb-2">
                      new arrivals
                    </a>
                  </Link>
                  <Link
                    href={{
                      pathname: "/makeup",
                      query: {
                        sortby: "counter",
                        sortdir: 1,
                      },
                    }}
                  >
                    <a className="block cursor-pointer mb-1 md:mb-2 text-red-500">Hot</a>
                  </Link>
                  <Link
                    href={{
                      pathname: "/makeup",
                      query: {
                        sortby: "reviews",
                        sortdir: 1,
                      },
                    }}
                  >
                    <a className="block cursor-pointer text-zinc-700 hover:text-blue-600 mb-1 md:mb-2">
                      Most popular
                    </a>
                  </Link>
                </div>
              </div>

              {/* ROW-MAKEUP-SHOPBYTYPE */}
              <div className="mt-6 md:mt-0 w-52 md:text-base text-sm">
                <div className="mb-2 capitalize">
                  <a className="block font-semibold capitalize text-zinc-600 mb-3 md:mb-5 ">
                    Shop by Type
                  </a>

                  {makeupSubcategories.map((subcat) => (
                    <Link
                      key={subcat}
                      href={{
                        pathname: `/makeup/${subcat}`,
                      }}
                      passhref
                    >
                      <a className="block cursor-pointer text-zinc-700 hover:text-blue-600 mb-1 md:mb-2">
                        {subcat.split("-").join(" ").split("and").join("&")}
                      </a>
                    </Link>
                  ))}
                </div>
              </div>

              {/* ROW-MAKEUP-SHOPBYBRANDS */}
              <div className="mt-6 md:mt-0 w-52 md:text-base text-sm">
                <div className="mb-2 capitalize">
                  <a className="block font-semibold capitalize text-zinc-600 mb-3 md:mb-5 ">
                    Shop by brand
                  </a>

                  {makeupBrands.map((brand) => (
                    <Link
                      key={brand}
                      href={{
                        pathname: `/makeup/${brand}`,
                      }}
                      passhref
                    >
                      <a className="block cursor-pointer text-zinc-700 hover:text-blue-600 mb-1 md:mb-2">
                        {brand?.split("-").join(" ")}
                      </a>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="pr-4">
                <Link
                  href={{
                    pathname: "/beauty-store",
                  }}
                  passHref
                >
                  <div className="block cursor-pointer">
                    <a className="block cursor-pointer text-zinc-700 hover:text-blue-600 block font-semibold capitalize text-zinc-600 mb-4">
                      Visit Beauty Store
                    </a>
                    <Image
                      src="/assets/navbar/beauty-store.jpg"
                      height={320}
                      width={320}
                      objectFit="contain"
                      quality={98}
                      alt="Beauty Store"
                    />
                  </div>
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* SUB-HAIR */}
        {dropdown == "bhair" && (
          <div className="container-xlarge">
            <div className="mobile-only">
              <div className="block font-semibold md:text-base text-sm capitalize mb-1  flex items-center justify-between">
                <div
                  className="flex items-center "
                  onClick={(e) => handlePreviousMenu(e, "beauty")}
                >
                  <AiOutlineLeft size={9} className="mr-2" /> <span>beauty</span>
                </div>
                <Link
                  href={{
                    pathname: "/beauty-hair and body",
                  }}
                  passHref
                >
                  <a className="block cursor-pointer text-zinc-700 hover:text-blue-600 md:text-sm text-xs">
                    Show all
                  </a>
                </Link>
              </div>
              <hr />
            </div>

            <div className="grid grid-cols-1 md:flex list-none">
              {/* ROW-HAIR */}
              <div className="mt-6 md:mt-0 w-52 md:text-base text-sm">
                <div className="mb-2 capitalize">
                  <a className="block font-semibold capitalize text-zinc-600 mb-3 md:mb-5 ">
                    Shop by Hair Products
                  </a>
                  <Link
                    href={{
                      pathname: "/hair",
                    }}
                    passhref
                  >
                    <a className="block underline cursor-pointer text-zinc-800 hover:text-blue-600 mb-1 md:mb-2">
                      Shop (Hair Products)
                    </a>
                  </Link>
                  {hairProductCategory.map((productcategory) => (
                    <Link
                      key={productcategory}
                      href={{
                        pathname: `/hair/${productcategory}`,
                      }}
                      passhref
                      prefetch={false}
                    >
                      <a className="block cursor-pointer text-zinc-700 hover:text-blue-600 mb-1 md:mb-2">
                        {productcategory.split("-").join(" ")}
                      </a>
                    </Link>
                  ))}

                  <a className="block font-semibold capitalize text-zinc-600 mb-3 md:mt-5 md:mb-5 ">
                    Skin Type (Hair Products)
                  </a>

                  {hairSkinType.map((skintype) => (
                    <Link
                      key={skintype}
                      href={{
                        pathname: "/hair",
                        query: {
                          filter_skinType: skintype,
                        },
                      }}
                      passhref
                    >
                      <a className="block cursor-pointer text-zinc-700 hover:text-blue-600 mb-1 md:mb-2">
                        {skintype.split("-").join(" ")}
                      </a>
                    </Link>
                  ))}
                </div>
              </div>

              {/* ROW-BODY */}
              <div className="mt-6 md:mt-0 w-52 md:text-base text-sm">
                <div className="mb-2 capitalize">
                  <a className="block font-semibold capitalize text-zinc-600 mb-3 md:mb-5 ">
                    Shop by Bath &amp; Body
                  </a>
                  <Link
                    href={{
                      pathname: "/bath-and-body",
                    }}
                    passhref
                  >
                    <a className="block underline cursor-pointer text-zinc-800 hover:text-blue-600 mb-1 md:mb-2">
                      Shop (Bath &amp; Body)
                    </a>
                  </Link>
                  {bodySubCategories.map((productcategory) => (
                    <Link
                      key={productcategory}
                      href={{
                        pathname: `/bath-and-body/${productcategory}`,
                      }}
                      passhref
                      prefetch={false}
                    >
                      <a className="block cursor-pointer text-zinc-700 hover:text-blue-600 mb-1 md:mb-2">
                        {productcategory.split("-").join(" ")}
                      </a>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="mt-md:mt-0 w-52 md:text-base text-sm">
                <div className="mb-2 capitalize">
                  <a className="block font-semibold capitalize text-zinc-600 mb-3 ">
                    Skin Type (Bath &amp; Body Products)
                  </a>

                  {bodySkinType.map((skintype) => (
                    <Link
                      key={skintype}
                      href={{
                        pathname: "/bath-and-body",
                        query: {
                          filter_skinType: skintype.split("-").join(" "),
                        },
                      }}
                      passhref
                    >
                      <a className="block cursor-pointer text-zinc-700 hover:text-blue-600 mb-1 md:mb-2">
                        {skintype}
                      </a>
                    </Link>
                  ))}
                </div>
              </div>

              {/* ROW-HAIR-SHOPBYBRANDS */}
              {/* <div className="mt-6 md:mt-0 w-52 md:text-base text-sm">
                <div className="mb-2 capitalize">
                  <a className="block font-semibold capitalize text-zinc-600 mb-3 md:mb-5 ">Shop by brand</a>

                  {hairBrands.map((brand) => (
                    <Link
                      key={brand}
                      href={{
                        pathname: "/beauty-hair and body",
                        query: {
                          brand: brand,
                        },
                      }}
                      passhref
                    >
                      <a className="block cursor-pointer text-zinc-700 hover:text-blue-600 mb-1 md:mb-2">
                        {brand?.split("-").join(" ")}
                      </a>
                    </Link>
                  ))}
                </div>
              </div> */}

              <div className="pr-4">
                <Link
                  href={{
                    pathname: "/beauty-store",
                  }}
                  passHref
                >
                  <div className="block cursor-pointer">
                    <a className="block cursor-pointer text-zinc-700 hover:text-blue-600 block font-semibold capitalize text-zinc-600 mb-4">
                      Visit Beauty Store
                    </a>
                    <Image
                      src="/assets/navbar/beauty-store.jpg"
                      height={320}
                      width={320}
                      objectFit="contain"
                      quality={98}
                      alt="Beauty Store"
                    />
                  </div>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default NavBarDropdown;
