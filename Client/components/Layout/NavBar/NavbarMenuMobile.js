import React from "react";
import { AiOutlineRight, AiOutlineLeft, AiOutlineLink } from "react-icons/ai";
import Link from "next/link";

const NavbarMenuMobile = ({ setdropdown, subNavMenu, setsubNavMenu, navCloseHandler }) => {
  const handleSetDropdown = (name) => {
    setdropdown(name);
    setsubNavMenu("");
  };

  return (
    <div className="no-tap">
      <div
        className={`md:hidden fixed right-0  top-20  bg-white shadow-lg w-72 cursor-pointer h-screen pb-28 z-40  px-8 pt-10 ${
          subNavMenu == "" && "hidden"
        }`}
      >
        {subNavMenu != "" && (
          <div
            onClick={() => setsubNavMenu("")}
            className="mb-6 top-5 md:text-base text-sm text-bold capitalize  flex items-center justify-between"
          >
            <div className="flex items-center">
              <AiOutlineLeft size={9} className="mr-2" /> Back
            </div>
          </div>
        )}

        {subNavMenu == "women" && (
          <div className="uppercase md:text-base text-sm font-medium cursor-pointer">
            {/* MEN MENU OPTION */}
            <div onClick={() => setdropdown("w_watches")}>
              <span className="md:hidden text-lg capitalize flex cursor-pointer items-center mb-7">
                Watches <AiOutlineRight size={12} className="ml-2" />
              </span>
            </div>

            <div onClick={() => setdropdown("w_sunglasses")}>
              <span className="md:hidden text-lg capitalize flex cursor-pointer items-center mb-7">
                Sunglasses <AiOutlineRight size={12} className="ml-2" />
              </span>
            </div>

            {/* MEN MENU OPTION */}
            {/* <div onClick={() => setdropdown("w_clothing")}> */}
            <Link href="/dresses">
              <span className="md:hidden text-lg capitalize flex cursor-pointer items-center mb-7">
                Dresses <AiOutlineLink size={12} className="ml-2" />
              </span>
            </Link>
            <Link href="/tops">
              <span className="md:hidden text-lg capitalize flex cursor-pointer items-center mb-7">
                Tops <AiOutlineLink size={12} className="ml-2" />
              </span>
            </Link>
            <Link href="/sets">
              <span className="md:hidden text-lg capitalize flex cursor-pointer items-center mb-7">
                Sets <AiOutlineLink size={12} className="ml-2" />
              </span>
            </Link>
            {/* </div> */}
          </div>
        )}

        {subNavMenu == "men" && (
          <div className="uppercase md:text-base text-sm font-medium cursor-pointer">
            {/* MEN MENU OPTION */}
            <div onClick={() => setdropdown("m_watches")}>
              <span className="md:hidden text-lg capitalize cursor-pointer flex items-center mb-7">
                Watches <AiOutlineRight size={12} className="ml-2" />
              </span>
            </div>

            <div onClick={() => setdropdown("m_sunglasses")}>
              <span className="md:hidden text-lg capitalize cursor-pointer flex items-center mb-7">
                Sunglasses <AiOutlineRight size={12} className="ml-2" />
              </span>
            </div>
          </div>
        )}

        {subNavMenu == "beauty" && (
          <div className="uppercase md:text-base text-sm font-medium cursor-pointer">
            <Link href="/beauty-store">
              <span
                onClick={navCloseHandler}
                className="md:hidden text-red-400 text-lg capitalize  flex  items-center mb-7"
              >
                Beauty Store
              </span>
            </Link>
            <div onClick={() => setdropdown("beauty_by_brands")}>
              <span className="md:hidden text-lg capitalize flex items-center mb-7">
                Shop By Brands <AiOutlineRight size={12} className="ml-2" />
              </span>
            </div>

            <div onClick={() => setdropdown("bskincare")}>
              <span className="md:hidden text-lg capitalize  flex  items-center mb-7">
                Skincare <AiOutlineRight size={12} className="ml-2" />
              </span>
            </div>

            <div onClick={() => setdropdown("bmakeup")}>
              <span className="md:hidden text-lg capitalize  flex  items-center mb-7">
                make up <AiOutlineRight size={12} className="ml-2" />
              </span>
            </div>

            <div onClick={() => setdropdown("bhair")}>
              <span className="md:hidden text-lg capitalize  flex  items-center mb-7">
                Hair & Body
                <AiOutlineRight size={12} className="ml-2" />
              </span>
            </div>

            {/* <Link href="/beauty?filter_origin=k-beauty">
              <span
                onClick={navCloseHandler}
                className="md:hidden text-zinc-700 text-lg capitalize flex items-center mb-7"
              >
                K Beauty
              </span>
            </Link>

            <Link href="/j-beauty">
              <span
                onClick={navCloseHandler}
                className="md:hidden text-zinc-700 text-lg capitalize flex items-center mb-7"
              >
                J Beauty
              </span>
            </Link> */}
          </div>
        )}
      </div>
    </div>
  );
};

export default NavbarMenuMobile;
