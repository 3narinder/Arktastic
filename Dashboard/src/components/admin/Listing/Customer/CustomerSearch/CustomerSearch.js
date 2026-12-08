/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState, Fragment, useCallback } from "react";
import { BiSearch, BiCaretDown, BiBox } from "react-icons/bi";
import { RiUser3Fill, RiCloseLine, RiArrowDownSLine, RiArrowUpSLine } from "react-icons/ri";
import { BsArrowDownUp, BsInboxesFill } from "react-icons/bs";
import { FaUserCircle } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { getCustomerSearch } from "../../../../../redux/customer/customerActions";
import { orderSigleSearch } from "../../../../../redux/orders/ordersActions";
import { Menu, Dialog, Transition } from "@headlessui/react";
// import debounce from "lodash/debounce";
// import { debounceDelay } from "../../../../../config/Reusable";

const CustomerSearch = ({ handleSearch, reset, orderSearch }) => {
  const dispatch = useDispatch();
  const [searchType, setsearchType] = useState("customer");
  const [searchText, setsearchText] = useState(null);
  const [isOpen, setisOpen] = useState(false);

  const customerList = useSelector((state) => state.customerList);
  const { loading, customerResult, error } = customerList;

  const orderList = useSelector((state) => state.orderList);
  const { searchLoading, searchSuccess, searchError } = orderList;

  // useEffect(() => {
  //   if (searchText && searchType === "customer") {
  //     dispatch(
  //       getCustomerSearch(searchText, () => {
  //         setisOpen(true);
  //       })
  //     );
  //   }
  // }, []);

  // const debounceCustomerSearch = useCallback(
  //   debounce((name) => {

  //   }, debounceDelay),
  //   []
  // );

  const handleSearchSet = (e) => {
    if (e.target.value === "") {
      reset();
    }
    if (searchType === "customer") {
      setsearchText(e.target.value);
      dispatch(
        getCustomerSearch(e.target.value, () => {
          setisOpen(true);
        })
      );
      // debounceCustomerSearch(e.target.value);
    } else if (searchType === "orders") {
      setsearchText(e.target.value);
      orderSearch(e.target.value);
      // dispatch(orderSigleSearch(e.target.value));
    }
  };

  const handleClearSearch = () => {
    reset();
    setsearchText("");
    customerResult.length > 0 && dispatch({ type: "CUSTOMER_SEARCH_RESET" });
  };

  return (
    <div className="h-auto flex items-center pr-4 mx-2">
      <div className="flex relative items-center justify-between mx-2 w-full">
        <div className=" relative w-full  overflow-hidden ">
          <BiSearch className="z-50 absolute left-3 top-5 transform -translate-y-1/2 text-zinc-400" />
          <input
            className="placeholder-opacity-75 relative placeholder-gray-400 lowercase focus:outline-none w-full text-sm text-black   rounded-md py-2 pl-10"
            type="text"
            placeholder="search using customer information or by order id"
            onChange={(e) => handleSearchSet(e)}
            value={searchText}
          />
          {(searchText || searchSuccess || searchError) && (
            <div
              onClick={() => handleClearSearch()}
              className="cursor-pointer my-auto rounded flex items-center font-medium uppercase bg-zinc-100 px-2 text-xs  text-zinc-700 absolute top-3 right-10"
            >
              <RiCloseLine size={15} className="mr-1  text-zinc-800 rounded-full" />
              Clear Filter
            </div>
          )}
          {customerResult?.length > 0 && (
            <div className="p-2 border bg-white b-gray-400 absolute top-0 right-0 bottom-0">
              {isOpen ? (
                <RiArrowUpSLine size={20} onClick={() => setisOpen(false)} />
              ) : (
                <RiArrowDownSLine size={20} onClick={() => setisOpen(true)} />
              )}
            </div>
          )}
        </div>
        {searchType === "customer" && (
          <div className="absolute top-full h-auto w-full shadow-xl rounded mt-2 z-50 bg-white">
            {loading ? (
              <div className=" p-4 max-w-sm w-full ">
                <div className="animate-pulse flex space-x-3">
                  <div className="rounded-full bg-zinc-200 h-8 w-8"></div>
                  <div className="flex-1 space-y-2 my-auto py-1">
                    <div className="h-1 bg-zinc-200 rounded"></div>
                    <div className="space-y-1">
                      <div className="h-1 bg-zinc-200 rounded"></div>
                    </div>
                  </div>
                </div>
              </div>
            ) : searchText && customerResult?.length === 0 ? (
              <div className="p-4 flex items-center  justify-center">
                <BsInboxesFill className=" mr-2 text-zinc-300" size={25} />
                <h1 className="capitalize text-zinc-300 ">no result found</h1>
              </div>
            ) : (
              isOpen &&
              customerResult.length > 0 &&
              customerResult?.map((customer) => (
                <div
                  onClick={() => {
                    handleSearch(customer._id);
                    setisOpen(false);
                  }}
                  className="cursor-pointer hover:bg-zinc-100 w-full border-gray-100 border-b "
                >
                  <div className="flex w-full items-center p-2 pl-2 border-transparent border-l-2 relative hover:border-teal-100">
                    <div className="w-6 flex flex-col items-center">
                      <div className="flex relative w-5 h-5 bg-zinc-500 justify-center items-center m-1 mr-2  mt-1 rounded-full ">
                        <img
                          className="rounded-full"
                          alt="A"
                          src="https://randomuser.me/api/portraits/women/62.jpg"
                        />
                        {/* <FaUserCircle size={20} className="text-zinc-400"/> */}
                      </div>
                    </div>
                    <div className="w-full items-center flex">
                      <div className="mx-2 -mt-1  capitalize">
                        {`${customer?.firstName}  ${customer?.lastName}`}
                        <div className="text-xs truncate w-full normal-case font-normal -mt-1 text-zinc-500">
                          {customer.email}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>

      <div className="w-44">
        <Menu as="div" className="w-full relative inline-block text-left ">
          <div>
            <Menu.Button className="w-full btn--outline capitalize outline--green">
              {searchType === "customer" ? (
                <>
                  <RiUser3Fill size={15} className="text-zinc-400 mx-2" />
                  customers
                </>
              ) : (
                <>
                  <BiBox size={20} className="text-zinc-400 mx-2" />
                  Order id
                </>
              )}

              {/* <BiSort size={17} className="ml-2" /> */}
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
            <Menu.Items className="z-40 origin-top-right absolute -right-20 md:right-0 mt-2 w-40 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 focus:outline-none">
              <div className="py-1 max-h-60">
                <Menu.Item>
                  {({ active }) => (
                    <>
                      <p
                        href="#"
                        className={
                          " flex items-center  px-4 py-2 text-sm capitalize cursor-pointer "
                        }
                        onClick={() => setsearchType("customer")}
                      >
                        <RiUser3Fill size={15} className="text-zinc-400 mx-2" />
                        customers
                      </p>
                      <p
                        href="#"
                        onClick={() => setsearchType("orders")}
                        className={
                          " flex items-center px-4 py-2 text-sm capitalize cursor-pointer "
                        }
                      >
                        <BiBox size={20} className="text-zinc-400 mx-2" />
                        Order id
                      </p>
                    </>
                  )}
                </Menu.Item>
              </div>
            </Menu.Items>
          </Transition>
        </Menu>
      </div>
    </div>
  );
};

export default CustomerSearch;
