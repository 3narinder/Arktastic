import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  allOrderSingleSearch,
  AllOrdersList,
} from "../../../../redux/orders/ordersActions";
import ReactPaginate from "react-paginate";
import Loader from "../../../Layout/Loader";
import { Table } from "../../../reusable/reuseableComponents/Table";
import TableData from "../../../reusable/reuseableComponents/TableData";
import moment from "moment";
import { Link } from "react-router-dom";
import { sendCustomersReviewMail } from "../../../../redux/Email/emailActions";
import { AiFillCreditCard, AiOutlineCheck } from "react-icons/ai";
import CustomerSearch from "../Customer/CustomerSearch/CustomerSearch";
import { BsInboxesFill } from "react-icons/bs";
import { SimpleInputField } from "../../../reusable/InputField/InputField";

//arrow down
import { RiArrowDownSLine } from "react-icons/ri";

const Allorderslist = () => {
  const [pagenumber, setpagenumber] = useState(1);
  const [pagesize, setPagesize] = useState(30);
  const [statea, setStatea] = useState(null);

  const dispatch = useDispatch();
  const orderList = useSelector((state) => state.orderList);
  const { loading, orders, ordersCount, searchLoading } = orderList;
  const [user, setUser] = useState(null);

  //arrow down msg
  const [orderState, setorderState] = useState(null);

  console.log(orders);

  useEffect(() => {
    dispatch(AllOrdersList(pagenumber, pagesize, user, statea));
  }, [pagenumber, pagesize, user, statea]);

  function handlePageClick({ selected: selectedPage }) {
    setpagenumber(selectedPage + 1);
  }

  const handleMailSend = () => {
    if (window.confirm("are you sure ?")) {
      dispatch(sendCustomersReviewMail());
    }
  };

  const getTotalItems = (data) => {
    let total = 0;
    for (let order of data) {
      // total += products
      total += order.products.length;
    }
    return total;
  };

  function searchFromOrderProduct(id, searchType) {
    setUser(id);
  }

  function resetSearch() {
    // dispatch(orderListMerchant(page, "", mid, null, abandoned));
    dispatch(AllOrdersList(pagenumber, pagesize, null));
  }

  function orderProductSearch(id) {
    dispatch(allOrderSingleSearch(id));
  }

  // console.log(pagesize);
  return (
    <div>
      <div className="pb-5">
        <div className="w-full py-3 pt-2 flex items-center justify-between">
          <div className="w-full">
            <CustomerSearch
              handleSearch={searchFromOrderProduct}
              reset={resetSearch}
              orderSearch={orderProductSearch}
            />
          </div>
          <div>
            <button
              className="btn bg-blue-200 text-blue-700 ml-2  mr-4 md:ml-auto"
              onClick={handleMailSend}
            >
              send Review Mails
            </button>
          </div>
        </div>

        <div className="my-4 flex md:items-center md:flex-row flex-col md:justify-between px-6">
          <div class="flex items-center md:mx-2 ">
            <div className="text-base text-zinc-500 tracking-wide mr-4">
              Select page size:
            </div>
            <select
              className="bg-gray-50 border w-24 border-gray-300 text-gray-700 tracking-wide text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
              onChange={(e) => setPagesize(e.target.value)}
              value={pagesize}
            >
              <option value="30">30</option>
              <option value="40">40</option>
              <option value="50">50</option>
              <option value="80">80</option>
              <option value="100">100</option>
            </select>
          </div>

          <div className="flex items-center md:mt-0 mt-4 ">
            <div className="text-base text-zinc-500 tracking-wide mr-4">
              Select State:
            </div>
            <select
              className="bg-gray-50 border border-gray-300 text-gray-700 tracking-wide text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
              name="type"
              label="type"
              onChange={(e) => setStatea(e.target.value)}
            >
              <option className="text-sm py-2" selected value="">
                All
              </option>

              <option className="text-sm py-2" value="Victoria">
                Victoria
              </option>

              <option className="text-sm py-2" value="Queensland">
                Queensland
              </option>

              <option className="text-sm py-2" value="Western Australia">
                Western australia
              </option>

              <option className="text-sm py-2" value="South Australia">
                South australia
              </option>

              <option className="text-sm py-2" value="New South Wales">
                New South Wales
              </option>

              <option className="text-sm py-2" value="Tasmania">
                Tasmania
              </option>
            </select>
          </div>
        </div>

        {loading || searchLoading ? (
          <div className="relative h-screen w-full bg-white">
            <Loader />
          </div>
        ) : (
          <>
            <Table
              titles={[
                "#",
                "InvoiceID",
                "paymentMode",
                "customer",
                "address",
                "merchants",
                "total",
                "items",
                "ordered Date",
                "process status",
              ]}
            >
              {!orders ? (
                <Loader />
              ) : orders?.length > 0 ? (
                orders.map((order, index) => (
                  <>
                    <TableData
                      index={
                        pagenumber == 1
                          ? index + 1
                          : pagesize * (pagenumber - 1) + index + 1
                      }
                      data={order}
                    >
                      <td className="px-6 py-5 w-16 text-xs font-semibold tracking-wide text-zinc-400">
                        {order?.orderBy?.purchaseCount === 1 && (
                          <div className="text-center text-red-400 mb-0.5 bg-red-100 px-1 rounded-sm text-xxs tracking-wider">
                            First order
                          </div>
                        )}
                        #{order?.invoiceID}
                      </td>
                      <td className="px-6 py-5 text-sm w-6 font-bold ">
                        {order?.paymentProvider ? (
                          <img
                            src={`/assets/payees/${order?.paymentProvider}.png`}
                            alt={order?.paymentProvider}
                            className="w-7"
                          />
                        ) : (
                          <AiFillCreditCard
                            size={28}
                            className="text-zinc-500"
                          />
                        )}
                        {/* {order?.paymentProvider} */}
                      </td>

                      <td className="px-6 py-5 text-sm text-zinc-500">
                        {`${order?.orderBy?.user?.firstName || "---"}   ${
                          order?.orderBy?.user?.lastName || "---"
                        }`}
                      </td>
                      <td className="px-6 py-5 w-48  text-sm text-zinc-500">
                        {order?.orderBy?.address &&
                          order?.orderBy?.address?.street +
                            " , " +
                            order?.orderBy?.address?.suburb +
                            " , " +
                            order?.orderBy?.address?.state +
                            " , " +
                            order?.orderBy?.address?.zipcode}
                      </td>
                      <td className="px-6 py-5 text-sm text-zinc-500 w-24">
                        {order?.orderProducts?.map((order) => (
                          <>
                            <p className="mb-2">{order?.merchant?.name}</p>
                          </>
                        ))}
                      </td>

                      <td className="px-6 py-5  text-sm text-zinc-500 font-medium">
                        {order?.totalAmount}
                      </td>
                      <td className="px-6 py-5  text-sm text-zinc-500 w-8">
                        {getTotalItems(order?.orderProducts)}
                      </td>
                      <td className="px-6 py-5  text-sm text-zinc-500">
                        {moment(order.createdAt).format("lll")}
                      </td>

                      <td className="px-6 py-5 text-xs text-zinc-500 ">
                        {order?.orderProducts?.map((order) => (
                          <p
                            className={`p-1 mb-1 text-center rounded text-xs ${
                              order.processingStatus === "PARTIALLY_PROCESSED"
                                ? "text-white bg-red-500"
                                : order.processingStatus === "FULLY_PROCESSED"
                                ? "text-white bg-green-500"
                                : order.processingStatus === "CART_CREATED"
                                ? "text-blue-600 bg-blue-100"
                                : order.processingStatus === "CART_CHECKED"
                                ? "text-blue-600 bg-blue-100"
                                : order.processingStatus === "ON_PRIORITY"
                                ? "text-pink-600 bg-pink-100"
                                : "text-yellow-700 bg-yellow-50"
                            }`}
                          >
                            {order.processingStatus.split("_").join(" ") ||
                              "N/A"}
                          </p>
                        ))}
                        {order?.shipmentTime && (
                          <div
                            className={`tracking-wide uppercase ${
                              order?.shipmentTime === "1-2 days"
                                ? "bg-blue-100 text-blue-700"
                                : "bg-orange-100 text-orange-700"
                            } text-center py-0.5`}
                          >
                            {order?.shipmentTime}
                          </div>
                        )}
                      </td>

                      <td className="relative w-20">
                        <Link
                          to={{
                            pathname: `/AllOrders/list/${order._id}`,
                            state: order,
                          }}
                          target="_blank"
                        >
                          {order?.userProvider === "guest" && (
                            <span className="absolute -top-4 md:top-3 right-1 bg-orange-400 text-white rounded-full px-2 text-xs">
                              Guest
                            </span>
                          )}
                          <span className="text-green-500 my-2 font-medium">
                            view
                          </span>
                          {order?.reviewMailFlag && (
                            <span className="absolute opacity-70  text-black font-medium bottom-2 left-0 flex items-center whitespace-nowrap text-xxs">
                              <AiOutlineCheck /> Review Mail
                            </span>
                          )}
                        </Link>
                      </td>

                      {/* Arrow down msg
                      <td className="my-auto text-center cursor-pointer ">
                        <div
                          onMouseEnter={() => setorderState(order)}
                          onMouseLeave={() => setorderState(null)}
                          className="flex items-center mr-5 md:mr-6 justify-center flex-1 min-h-4 p-1 min-w-4  bg-zinc-50 hover:bg-blue-200 shadow-lg border-r-2 rounded-lg"
                        >
                          <div className="relative">
                            <RiArrowDownSLine />
                          </div>
                        </div> */}
                      {/* </td> */}
                    </TableData>
                  </>
                ))
              ) : (
                <div className="grid palce-items-center bg-zinc-100 mx-auto w-full">
                  <div className="p-4 flex items-center  justify-center ">
                    <BsInboxesFill className=" mr-2 text-zinc-300" size={25} />
                    <h1 className="capitalize text-zinc-800 ">
                      no result found
                    </h1>
                  </div>
                </div>
              )}
            </Table>

            {/* {orderState && (
              <div className="px-5 pt-16 pb-10 flex lg:w-1/2 md:8/12 w-11/12 bg-white shadow-lg gap-4 fixed transform md:-translate-y-1/2 -translate-x-1/2 md:top-1/2 top-0 pointer-events-none left-1/2 z-50">
                <div className=" absolute top-5 left-5 uppercase underline">
                  {`${orderState?.orderBy?.user?.firstName || "---"}   ${
                    orderState?.orderBy?.user?.lastName || "---"
                  }`}
                </div>
                {orderState?.orderProducts.map((op) => (
                  <div className="md:w-1/2 w-full">
                    <div className="mb-3">{op?.merchant?.name}</div>

                    {op.messageLogs?.length > 0 ? (
                      op.messageLogs.map((messageLog) => (
                        <div className="p-2 bg-white border-b border-solid border-gray-100 mb-1">
                          <div className="w-full text-xs mb-1">
                            {moment(messageLog.createdAt).format("LLL")}
                          </div>
                          <div className="w-full">
                            <span
                              className={`px-3 py-1 text-xs font-semibold rounded-lg mr-2 ${
                                messageLog?.actionType === "Email"
                                  ? "bg-orange-50 text-orange-600"
                                  : "bg-blue-100 text-blue-600"
                              }`}
                            >
                              {messageLog?.actionType}
                            </span>
                            <span className="text-sm"> {messageLog.message}</span>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="w-full text-sm">No Notes Found</div>
                    )}
                  </div>
                ))}
              </div>
            )} */}

            <ReactPaginate
              previousLabel={"previous"}
              nextLabel={"next"}
              breakLabel={"..."}
              breakClassName={"break-me"}
              pageCount={ordersCount / pagesize}
              marginPagesDisplayed={2}
              pageRangeDisplayed={5}
              onPageChange={handlePageClick}
              containerClassName={"pagination"}
              subContainerClassName={"pages pagination"}
              activeClassName={"active"}
              forcePage={pagenumber - 1}
            />
          </>
        )}
      </div>
    </div>
  );
};

export default Allorderslist;
