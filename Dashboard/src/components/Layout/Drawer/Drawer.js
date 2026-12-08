import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link, useLocation, useNavigate } from "react-router-dom";
import NavTop from "../NavTop/NavTop";
import "react-perfect-scrollbar/dist/css/styles.css";
import { RiMailSendLine, RiSearch2Fill } from "react-icons/ri";
import { GiCutDiamond } from "react-icons/gi";
import {
  AiFillAppstore,
  AiFillDashboard,
  AiFillShopping,
  AiFillDatabase,
} from "react-icons/ai";
import {
  RiUser2Fill,
  RiSettings4Fill,
  RiArrowRightSLine,
  RiArrowLeftSLine,
} from "react-icons/ri";

import { SiGoogleassistant } from "react-icons/si";
import {
  listMerchants,
  removeMerchantAction,
  searchFromMerchant,
  selectMerchant,
} from "../../../redux/merchant/merchantActions";
import Loader from "../Loader";
import {
  FiBookmark,
  FiDatabase,
  FiDollarSign,
  FiGitBranch,
  FiHome,
  FiLayers,
  FiMessageCircle,
  FiMessageSquare,
  FiPercent,
  FiTag,
  FiUpload,
  FiUser,
  FiUserPlus,
  FiUsers,
  FiCheckSquare,
} from "react-icons/fi";
import IsMobile from "../../Others/IsMobile/IsMobile";
import NavItem from "./Components/NavItem";
import NavItemsContainer from "./Components/NavItemsContainer";

const Drawer = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [drawerMinimize, setdrawerMinimize] = useState(false);
  const [menu, setmenu] = useState("dashboard");
  const [merchantSearch, setmerchantSearch] = useState("");
  let isMobile = IsMobile();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const userState = useSelector((state) => state.userState);
  const { userInfo, userData } = userState;

  const merchantState = useSelector((state) => state.merchantState);
  const { merchants, loading, selectedMerchant } = merchantState;

  const AdminMerchantsCall = () => {
    setmenu("management");
    dispatch(listMerchants());
  };

  const AdminLinksApps = () => {
    return (
      <NavItemsContainer
        list={[
          {
            link: "/",
            text: "Emails (coming soon)",
          },
          {
            link: "/",
            text: "Live Chat (coming soon)",
          },
        ]}
        title="Applications"
        setIsOpen={setIsOpen}
      />
    );
  };

  const AdminLinksDashboard = () => {
    return (
      <NavItemsContainer
        list={[
          {
            link: "/admin",
            text: "Overview",
          },
          {
            link: "/admin",
            text: "Coming Soon",
          },
        ]}
        title="Dashboard"
        setIsOpen={setIsOpen}
      />
    );
  };

  const AdminCustomerList = () => {
    return (
      <NavItemsContainer
        list={[
          {
            permission: "R_CUSTOMERS",
            link: "/customerlist",
            text: "Customers",
          },
          {
            permission: "R_ENQUIRIES",
            link: "/enquiry",
            text: "Enquiries",
          },
          {
            permission: "W_MAILS",
            link: "/mails",
            text: "E-Mail System (0.50)b",
          },
          {
            permission: "R_COUPONS",
            link: "/coupon/list",
            text: "Manage Coupons",
          },
          {
            permission: "R_TICKETS",
            link: "/tickets",
            text: "Tickets",
          },
          {
            permission: "R_TICKETS",
            link: "/reviews",
            text: "User Reviews",
          },
          {
            permission: "R_TICKETS",
            link: "/customer-support",
            text: "Customer Support",
          },
        ]}
        title="Customer &amp; Services"
        setIsOpen={setIsOpen}
      />
    );
  };

  const AdminListings = () => {
    return (
      <NavItemsContainer
        list={[
          // {
          //   link: "/pages-old",
          //   text: "Pages",
          //   permission: "R_PAGES",
          // },
          {
            link: "/pages",
            text: "Pages",
            permission: "R_PAGES",
          },
          {
            link: "/collection/list",
            text: "Collections",
            permission: "R_COLLECTIONS",
          },

          {
            link: "/tags",
            text: "Manage Tags",
            permission: "W_TAGS",
          },
          {
            link: "/AllOrders/list",
            text: "All Orders",
            permission: "R_ORDERS",
          },
          {
            link: "/category",
            text: "Categories",
            permission: "W_CATEGORIES",
          },
          {
            link: "/brands",
            text: "Brands",
            permission: "R_BRANDS",
          },
          {
            link: "/invoices/list",
            text: "Invoices",
            permission: "R_ORDERS",
          },
          {
            link: "/blog",
            text: "Blog",
          },
          {
            link: "/reports",
            text: "Reports",
          },

          {
            link: "/routine",
            text: "Routines",
          },
        ]}
        title="Listings &amp; Layout"
        setIsOpen={setIsOpen}
      />
    );
  };
  const AdminSeo = () => {
    return (
      <NavItemsContainer
        list={[
          {
            link: "/exports",
            text: "Export Products",
            permission: "R_SEO",
          },
        ]}
        title="SEO &amp; Marketing"
        setIsOpen={setIsOpen}
      />
    );
  };
  const AdminSettings = () => {
    return (
      <>
        <NavItemsContainer
          list={[
            // {
            //   link: "/",
            //   text: "Account",
            // },
            {
              link: "/admin/settings",
              text: "Settings",
            },
            {
              link: "/admin/settings?page=config",
              text: "System Config 0.50",
            },
          ]}
          title="Preferences"
          setIsOpen={setIsOpen}
        />
        {/* admin/settings */}
      </>
    );
  };

  const MerchantLinksApp = () => {
    return (
      <NavItemsContainer
        list={[
          {
            link: "/todo",
            text: "To-Do List",
          },
          {
            link: "/!",
            text: "Live Chat (coming soon)",
          },
        ]}
        title="Applications"
        setIsOpen={setIsOpen}
      />
    );
  };
  const MerchantLinksDashboard = () => {
    return (
      <NavItemsContainer
        list={[
          {
            link: "/",
            text: "Overview",
          },
          {
            link: "/",
            text: "Analytics (coming soon)",
          },
        ]}
        title="Dashboard"
        setIsOpen={setIsOpen}
      />
    );
  };

  const MerchantLinksListing = () => {
    return (
      <NavItemsContainer
        list={[
          {
            link: `/products?mid=${userData?._id}&status=all`,
            text: "Your Products",
          },
          {
            link: "/orders",
            text: "Your Orders",
          },
          {
            link: "/payout",
            text: "Payouts",
          },
        ]}
        title="Management"
        setIsOpen={setIsOpen}
      />
    );
  };

  const MerchantLinksSettings = () => {
    return (
      <NavItemsContainer
        list={[
          {
            link: "/ticket",
            text: "Tickets",
          },
          {
            link: "/orders",
            text: "FAQ`s (coming soon)",
          },
        ]}
        title="Support &amp; Settings"
        setIsOpen={setIsOpen}
      />
    );
  };

  // const AdminLinksListing = () => {
  //   return (
  //     <>
  //       <li
  //         className={`my-2.5 px-2.5 text-sm bg-transparent ${
  //           userData && userData.permissions?.includes("R_MERCHANTS")
  //             ? "cursor-pointer text-zinc-600 pointer-all"
  //             : "pointer-events-none cursor-not-allowed text-zinc-400"
  //         }`}
  //       >
  //         <Link
  //           to="/merchant/list"
  //           onClick={() => {
  //             isMobile && setIsOpen(false);
  //           }}
  //         >
  //           <FiUser size={18} />
  //         </Link>
  //       </li>
  //       <li
  //         className={`my-2.5 px-2.5 text-sm bg-transparent ${
  //           userData && userData.permissions?.includes("W_MERCHANTS")
  //             ? "cursor-pointer text-zinc-600 pointer-all"
  //             : "pointer-events-none cursor-not-allowed text-zinc-400"
  //         }`}
  //       >
  //         <Link
  //           to="/createmerchant"
  //           onClick={() => {
  //             isMobile && setIsOpen(false);
  //           }}
  //         >
  //           <FiUserPlus size={18} />
  //         </Link>
  //       </li>
  //       <li
  //         className={`my-2.5 px-2.5 text-sm bg-transparent ${
  //           userData && userData.permissions?.includes("R_COLLECTIONS")
  //             ? "cursor-pointer text-zinc-600 pointer-all"
  //             : "pointer-events-none cursor-not-allowed text-zinc-400"
  //         }`}
  //       >
  //         <Link to="/collection/list">
  //           <FiDatabase size={18} />
  //         </Link>
  //       </li>
  //       <li
  //         className={`my-2.5 px-2.5 text-sm bg-transparent ${
  //           userData && userData.permissions?.includes("R_TICKETS")
  //             ? "cursor-pointer text-zinc-600 pointer-all"
  //             : "pointer-events-none cursor-not-allowed text-zinc-400"
  //         }`}
  //       >
  //         <Link to="/tickets">
  //           <FiBookmark size={18} />
  //         </Link>
  //       </li>
  //       <li
  //         className={`my-2.5 px-2.5 text-sm bg-transparent ${
  //           userData && userData.permissions?.includes("W_TAGS")
  //             ? "cursor-pointer text-zinc-600 pointer-all"
  //             : "pointer-events-none cursor-not-allowed text-zinc-400"
  //         }`}
  //       >
  //         <Link to="/tags">
  //           <FiTag size={18} />
  //         </Link>
  //       </li>
  //       <li
  //         className={`my-2.5 px-2.5 text-sm bg-transparent ${
  //           userData && userData.permissions?.includes("R_COUPONS")
  //             ? "cursor-pointer text-zinc-600 pointer-all"
  //             : "pointer-events-none cursor-not-allowed text-zinc-400"
  //         }`}
  //       >
  //         <Link to="/coupon/list">
  //           <FiPercent size={18} />
  //         </Link>
  //       </li>
  //       <li
  //         className={`my-2.5 px-2.5 text-sm bg-transparent ${
  //           userData && userData.permissions?.includes("W_CATEGORIES")
  //             ? "cursor-pointer text-zinc-600 pointer-all"
  //             : "pointer-events-none cursor-not-allowed text-zinc-400"
  //         }`}
  //       >
  //         <Link to="/category">
  //           <FiLayers size={18} />
  //         </Link>
  //       </li>
  //       <li
  //         className={`my-2.5 px-2.5 text-sm bg-transparent ${
  //           userData && userData.permissions?.includes("R_CUSTOMERS")
  //             ? "cursor-pointer text-zinc-600 pointer-all"
  //             : "pointer-events-none cursor-not-allowed text-zinc-400"
  //         }`}
  //       >
  //         <Link to="/customerlist">
  //           <FiUsers size={18} />
  //         </Link>
  //       </li>
  //       <li
  //         className={`my-2.5 px-2.5 text-sm bg-transparent ${
  //           userData && userData.permissions?.includes("W_MAILS")
  //             ? "cursor-pointer text-zinc-600 pointer-all"
  //             : "pointer-events-none cursor-not-allowed text-zinc-400"
  //         }`}
  //       >
  //         <Link to="/mails">
  //           <RiMailSendLine size={18} />
  //         </Link>
  //       </li>
  //       <li
  //         className={`my-2.5 px-2.5 text-sm bg-transparent ${
  //           userData && userData.permissions?.includes("R_COMMENTS")
  //             ? "cursor-pointer text-zinc-600 pointer-all"
  //             : "pointer-events-none cursor-not-allowed text-zinc-400"
  //         }`}
  //       >
  //         <Link to="/comments">
  //           <FiMessageSquare size={18} />
  //         </Link>
  //       </li>
  //       <li
  //         className={`my-2.5 px-2.5 text-sm bg-transparent ${
  //           userData && userData.permissions?.includes("R_BRANDS")
  //             ? "cursor-pointer text-zinc-600 pointer-all"
  //             : "pointer-events-none cursor-not-allowed text-zinc-400"
  //         }`}
  //       >
  //         <Link to="/brands">
  //           <FiGitBranch size={18} />
  //         </Link>
  //       </li>

  //       {/* <li className="my-2.5 px-2.5 text-sm bg-transparent pointer-events-none cursor-not-allowed">
  //         <Link to="/permissions">
  //           <Icon.Lock size={18} /> <span>permissions</span>
  //         </Link>
  //       </li> */}

  //       <li
  //         className={`my-2.5 px-2.5 text-sm bg-transparent ${
  //           userData && userData.permissions?.includes("R_ORDERS")
  //             ? "cursor-pointer text-zinc-600 pointer-all"
  //             : "pointer-events-none cursor-not-allowed text-zinc-400"
  //         }`}
  //       >
  //         <Link to="/invoices/list">
  //           <FiDollarSign size={18} />
  //         </Link>
  //       </li>

  //       <li
  //         className={`my-2.5 px-2.5 text-sm bg-transparent ${
  //           userData && userData.permissions?.includes("R_ENQUIRIES")
  //             ? "cursor-pointer text-zinc-600 pointer-all"
  //             : "pointer-events-none cursor-not-allowed text-zinc-400"
  //         }`}
  //       >
  //         <Link to="/enquiry">
  //           <FiMessageCircle size={18} />
  //         </Link>
  //       </li>

  //       <li
  //         className={`my-2.5 px-2.5 text-sm bg-transparent ${
  //           userData && userData.permissions?.includes("R_SEO")
  //             ? "cursor-pointer text-zinc-600 pointer-all"
  //             : "pointer-events-none cursor-not-allowed text-zinc-400"
  //         }`}
  //       >
  //         <Link to="/exports">
  //           <FiUpload size={18} />
  //         </Link>
  //       </li>
  //     </>
  //   );
  // };

  const SuperAdminLinksListing = () => {
    return (
      <>
        <NavItemsContainer
          list={[
            {
              link: "/dashboard",
              text: "Dashboard",
            },
            {
              link: "/super/merchants",
              text: "Merchants",
            },
            {
              link: "/super/admins",
              text: "Admins",
            },
            {
              link: "/super/logs",
              text: "Logs",
            },
          ]}
          title="Listings &amp; Layout"
          setIsOpen={setIsOpen}
        />
        {/* <li className="my-2.5 px-2.5 bg-transparent cursor-pointer text-zinc-600 pointer-all">
          <Link
            to={`${
              userInfo?.role == "ROLE_ADMIN"
                ? "/admin"
                : userInfo?.role == "ROLE_SUPER_ADMIN"
                ? "/dashboard"
                : "/"
            }`}
          >
            <FiHome size={18} />
          </Link>
        </li>
        <li className={`my-2.5 px-2.5 bg-transparent cursor-pointer text-zinc-600 pointer-all`}>
          <Link to="/super/merchants">
            <FiUsers size={18} />
          </Link>
        </li>

        <li className={`my-2.5 px-2.5 bg-transparent cursor-pointer text-zinc-600 pointer-all`}>
          <Link to="/super/admins">
            <FiGitBranch size={18} />
          </Link>
        </li>

        <li className={`my-2.5 px-2.5 bg-transparent cursor-pointer text-zinc-600 pointer-all`}>
          <Link to="/super/logs">
            <FiGitBranch size={18} />
          </Link>
        </li> */}
      </>
    );
  };
  // const SadminLinksApp = () => {
  //   return (
  //     <li className="my-2.5 px-2.5 text-sm bg-transparent  cursor-pointer text-zinc-600 pointer-all">
  //       <Link to="/super/todo">
  //         <FiCheckSquare size={18} />
  //       </Link>
  //     </li>
  //   );
  // };

  // list of merchants
  const dispatchMerchant = (merchant) => {
    dispatch(selectMerchant(merchant.name, merchant._id));
    navigate(`/merchant/view/${merchant?._id}`);
  };
  const removeMerchant = () => {
    dispatch(removeMerchantAction());
  };
  const searchMerchantHandler = (e) => {
    e.preventDefault();
    dispatch(searchFromMerchant(merchantSearch));
  };
  const AdminMerchants = () => {
    const [merchantArr, setMerchantArr] = useState(merchants);

    const handleSearch = (e) => {
      let filtered = merchants.filter((m) =>
        m.name.toLowerCase().includes(e.target.value)
      );
      setMerchantArr(filtered);
    };
    return (
      <>
        {userData && userData.permissions?.includes("R_MERCHANTS") && (
          <>
            <div className="flex flex-col ">
              <div className="flex items-center justify-between">
                <div className="">
                  <h4 className="ml-1.5 mb-0 text-sm text-zinc-700">
                    Select merchant
                  </h4>
                  <p className="text-zinc-400 text-xs mb-4 pl-1.5 font-light">
                    click a card to get started
                  </p>
                </div>

                <div className="">
                  <Link
                    to="/createmerchant"
                    onClick={() => {
                      isMobile && setIsOpen(false);
                    }}
                  >
                    <FiUserPlus size={20} color="#716F81" />
                  </Link>
                </div>
              </div>
              <div className="w-100">
                <input
                  type="text"
                  className=" text-xs appearance-none border rounded w-full py-2 px-3 text-zinc-600 leading-tight focus:outline-none focus:shadow-outline"
                  placeholder="search for merchant"
                  onChange={(e) => handleSearch(e)}
                />
              </div>
            </div>
            <div className="mt-1 mb-2">
              {/* <form onSubmit={(e) => searchMerchantHandler(e)}>
                <input
                  type="text"
                  placeholder="Search for merchant"
                  className="appearance-none rounded bg-zinc-50 text-xs py-2 px-2"
                  defaultValue=""
                  onChange={(e) => setmerchantSearch(e.target.value)}
                  value={merchantSearch}
                />
              </form> */}
            </div>
            <div style={{ maxHeight: "70vh" }} className=" overflow-y-scroll">
              {loading ? (
                <Loader />
              ) : (
                merchantArr?.map((merchant) => (
                  <div
                    key={merchant._id}
                    onClick={() => dispatchMerchant(merchant)}
                    className="mt-4 mb-5 shadow mx-0.5 rounded-md pt-2 pb-4 px-2  hover:shadow-md hover:bg-zinc-50 transition-all cursor-pointer bg-white"
                  >
                    <div className="text-zinc-700 text-sm py-2 uppercase border-solid border-b border-gray-100">
                      {merchant.name}
                    </div>
                    <p className="text-zinc-400 text-xs">
                      {merchant?.brands?.length || 0} Brands in Inventory
                    </p>
                    <p className="text-zinc-400 text-xs">
                      Deals in <b>{merchant?.currencyType || "000"}</b>
                    </p>
                  </div>
                ))
              )}
            </div>
          </>
        )}
      </>
    );
  };

  const AdminMerchantItem = () => {
    return (
      <>
        <div className="flex justify-between items-center mb-4 mt-6">
          <h4 className="text-zinc-700 text-base pl-1.5">
            {selectedMerchant?.name}
          </h4>
          <span
            onClick={() => removeMerchant()}
            className="text-xs text-zinc-600 underline cursor-pointer"
          >
            Change
          </span>
        </div>

        <div className="my-2.5">
          <li
            className={`my-2.5 px-2.5 text-sm bg-transparent ${
              userData && userData.permissions?.includes("W_MERCHANTS")
                ? "cursor-pointer text-zinc-600 pointer-all"
                : "pointer-events-none cursor-not-allowed text-zinc-400"
            }`}
          >
            <Link
              to={`/merchant/view/${selectedMerchant?.id}`}
              onClick={() => {
                isMobile && setIsOpen(false);
              }}
            >
              <span>Overview</span>
            </Link>
          </li>
          <li
            className={`my-2.5 px-2.5 text-sm bg-transparent ${
              userData && userData.permissions?.includes("W_MERCHANTS")
                ? "cursor-pointer text-zinc-600 pointer-all"
                : "pointer-events-none cursor-not-allowed text-zinc-400"
            }`}
          >
            <Link
              to={`/merchant/products?mid=${selectedMerchant?.id}&status=all`}
              onClick={() => {
                isMobile && setIsOpen(false);
              }}
            >
              <span>Manage Products</span>
            </Link>
          </li>
          <li
            className={`my-2.5 px-2.5 text-sm bg-transparent ${
              userData && userData.permissions?.includes("W_MERCHANTS")
                ? "cursor-pointer text-zinc-600 pointer-all"
                : "pointer-events-none cursor-not-allowed text-zinc-400"
            }`}
          >
            <Link
              to={`/merchant/listbrands/${selectedMerchant?.id}`}
              onClick={() => {
                isMobile && setIsOpen(false);
              }}
            >
              <span>Manage Brands</span>
            </Link>
          </li>
          <li
            className={`my-2.5 px-2.5 text-sm bg-transparent ${
              userData && userData.permissions?.includes("R_ORDERS")
                ? "cursor-pointer text-zinc-600 pointer-all"
                : "pointer-events-none cursor-not-allowed text-zinc-400"
            }`}
          >
            <Link
              to={`/admin/orders/${selectedMerchant?.name}/${selectedMerchant?.id}?page=1`}
              onClick={() => {
                isMobile && setIsOpen(false);
              }}
            >
              <span>Manage Orders</span>
            </Link>
          </li>
          <li className="my-2.5 px-2.5 text-sm bg-transparent cursor-pointer text-zinc-600 pointer-all">
            <Link
              to={`/payouts`}
              onClick={() => {
                isMobile && setIsOpen(false);
              }}
            >
              <span>Payouts</span>
            </Link>
          </li>
        </div>
      </>
    );
  };

  const setMenuHandler = (name) => {
    setmenu(name);
    if (!isMobile && drawerMinimize) {
      setdrawerMinimize(false);
    }
  };

  return (
    <>
      {/login|unauthorized|reset|pageview|postedit/.test(location?.pathname) ? (
        <div>{children}</div>
      ) : (
        <div className="w-screen max-h-screen flex">
          <NavTop isOpen={isOpen} setIsOpen={setIsOpen} />
          {/* LEFT SIDE OF DRAWER */}
          <div className="flex w-screen">
            <div
              className={`h-auto ${
                drawerMinimize ? "w-20" : "w-96"
              } overflow-hidden z-50 md:relative fixed bg-zinc-800 transition-all md:mt-0 mt-10 ${
                isOpen ? `left-0 w-full ` : `-left-full`
              } md:left-0  `}
            >
              {/* ICON PART OF DRAWER */}
              <div className={`text-center md:relative fixed`}>
                <div className="w-full flex h-screen justify-center bg-zinc-800 text-zinc-500">
                  <div className="mt-6 w-20 px-4">
                    {/* MINIMIZE MAXIMIZE ARROW */}
                    {!isMobile && (
                      <div
                        className={` absolute z-10 top-2 hover:text-primary cursor-pointer ${
                          drawerMinimize
                            ? "right-6 p-2 bg-zinc-800 text-white"
                            : "right-2 p-1 bg-zinc-50"
                        } rounded-sm shadow-sm `}
                        onClick={() => setdrawerMinimize(!drawerMinimize)}
                      >
                        {drawerMinimize ? (
                          <RiArrowRightSLine size={18} />
                        ) : (
                          <RiArrowLeftSLine size={18} />
                        )}
                      </div>
                    )}

                    {/* LOGO DIAMOND */}
                    <div className="text-4xl mt-6 text-sky-600 mb-5">
                      <GiCutDiamond />
                    </div>
                    <ul>
                      {userInfo?.role === "ROLE_ADMIN" ? (
                        <>
                          <li
                            className={`drawer-icon  ${
                              menu === "apps" && "active"
                            }`}
                            onClick={() => setMenuHandler("apps")}
                          >
                            <AiFillAppstore />
                          </li>
                          <li
                            className={`drawer-icon  ${
                              menu === "dashboard" && "active"
                            }`}
                            onClick={() => setMenuHandler("dashboard")}
                          >
                            <AiFillDashboard />
                          </li>
                          <li
                            className={`drawer-icon  ${
                              menu === "management" && "active"
                            }`}
                            onClick={() => {
                              AdminMerchantsCall("management");
                              !isMobile &&
                                drawerMinimize &&
                                setdrawerMinimize(false);
                            }}
                          >
                            <AiFillShopping />
                          </li>
                          <li
                            className={`drawer-icon  ${
                              menu === "customer" && "active"
                            }`}
                            onClick={() => setMenuHandler("customer")}
                          >
                            <RiUser2Fill />
                          </li>
                          <li
                            className={`drawer-icon  ${
                              menu === "listing" && "active"
                            }`}
                            onClick={() => setMenuHandler("listing")}
                          >
                            <AiFillDatabase />
                          </li>
                          <li
                            className={`drawer-icon  ${
                              menu === "seo" && "active"
                            }`}
                            onClick={() => setMenuHandler("seo")}
                          >
                            <SiGoogleassistant />
                          </li>
                          <li
                            className={` drawer-icon   ${
                              menu === "settings" && "active"
                            }`}
                            onClick={() => setMenuHandler("settings")}
                          >
                            <RiSettings4Fill />
                          </li>
                        </>
                      ) : userInfo?.role === "ROLE_MERCHANT" ? (
                        <>
                          <li
                            className={`drawer-icon  ${
                              menu === "apps" && "active"
                            }`}
                            onClick={() => setMenuHandler("apps")}
                          >
                            <AiFillAppstore />
                          </li>
                          <li
                            className={`drawer-icon  ${
                              menu === "dashboard" && "active"
                            }`}
                            onClick={() => setMenuHandler("dashboard")}
                          >
                            <AiFillDashboard />
                          </li>
                          <li
                            className={`drawer-icon  ${
                              menu === "management" && "active"
                            }`}
                            onClick={() => {
                              AdminMerchantsCall("management");
                              !isMobile &&
                                drawerMinimize &&
                                setdrawerMinimize(false);
                            }}
                          >
                            <AiFillShopping />
                          </li>

                          <li
                            className={` drawer-icon   ${
                              menu === "settings" && "active"
                            }`}
                            onClick={() => setMenuHandler("settings")}
                          >
                            <RiSettings4Fill />
                          </li>
                        </>
                      ) : (
                        <>
                          <li
                            className={`drawer-icon  ${
                              menu === "apps" && "active"
                            }`}
                            onClick={() => setMenuHandler("apps")}
                          >
                            <AiFillAppstore />
                          </li>
                        </>
                      )}
                    </ul>
                    {/* --------------APPS----------- */}
                    {/* <ul className="drawer-left__group">
                  {userInfo?.role == "ROLE_ADMIN"
                    ? AdminLinksApp()
                    : userInfo?.role == "ROLE_SUPER_ADMIN"
                    ? SadminLinksApp()
                    : MerchantLinksApp()}
                </ul> */}
                  </div>
                  {/* Actual Menu */}
                  <div
                    className={`${
                      !isMobile && drawerMinimize ? "hidden" : "block"
                    } md:w-full w-11/12 h-screen list-none text-left pt-6 pr-4 pb-0 pl-4 transition-all border-r-2 border-gray-50 border-solid bg-white ${
                      menu === "management"
                    }`}
                  >
                    <figure className="flex items-center cursor-default">
                      <div className="w-10 h-10 overflow-hidden">
                        <img
                          className="w-full h-full rounded-md overflow-hidden"
                          src="/user.jpg"
                          alt="da"
                        />
                      </div>
                      <div className="pl-2">
                        <h2 className="text-md text-zinc-900">
                          {userInfo?.firstName +
                            " " +
                            (userInfo?.lastName || "")}
                        </h2>
                        <p className="text-zinc-400 text-xs">
                          {userInfo?.role === "ROLE_ADMIN"
                            ? "Adminstrator"
                            : "Merchant"}
                        </p>
                      </div>
                    </figure>

                    {/* NAV LINKS */}
                    <div className="mt-4">
                      {userInfo?.role === "ROLE_ADMIN" ? (
                        <div>
                          {menu === "apps" && <AdminLinksApps />}
                          {menu === "dashboard" && <AdminLinksDashboard />}
                          {menu === "management" &&
                            (selectedMerchant ? (
                              <AdminMerchantItem />
                            ) : (
                              <AdminMerchants />
                            ))}
                          {menu === "customer" && <AdminCustomerList />}
                          {menu === "listing" && <AdminListings />}
                          {menu === "seo" && <AdminSeo />}
                          {menu === "settings" && <AdminSettings />}
                        </div>
                      ) : userInfo?.role === "ROLE_MERCHANT" ? (
                        <div>
                          {menu === "apps" && <MerchantLinksApp />}
                          {menu === "dashboard" && <MerchantLinksDashboard />}
                          {menu === "management" && <MerchantLinksListing />}
                          {menu === "settings" && <MerchantLinksSettings />}
                        </div>
                      ) : (
                        <div>
                          {menu === "apps" && <SuperAdminLinksListing />}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="h-auto w-full bg-zinc-100 py-4 drawer-main">
              {children}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Drawer;
