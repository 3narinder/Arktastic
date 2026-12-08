import { Link } from "react-router-dom";
import moment from "moment";
import Loader from "../../../../Layout/Loader";
import PermissionWrapper from "../../../../../config/PermissionWrapper";
import { Table } from "../../../../reusable/reuseableComponents/Table";
import TableData from "../../../../reusable/reuseableComponents/TableData";
import { BsInboxesFill } from "react-icons/bs";

import { useSelector } from "react-redux";

const OrdersTableActive = ({ data, pagenumber }) => {
  const userState = useSelector((state) => state.userState);
  const { userInfo } = userState;

  const orderList = useSelector((state) => state.orderList);
  const { loading, searchLoading } = orderList;

  const isAdmin = userInfo?.role === "ROLE_ADMIN" || false;

  return (
    <div className="min-h-screen relative ">
      {loading || searchLoading ? (
        <div className="w-full h-screen bg-white relative">
          <Loader />
        </div>
      ) : (
        <Table
          titles={[
            "#",
            "status",
            "agent",
            "address",
            "customer",
            "items",
            "qty",
            "price",
            "processing",
            "ordered",
          ]}
        >
          {data && data.length > 0 ? (
            data.map((order, index) => (
              <TableData
                data={order}
                dataFields={["orderStatus"]}
                statusFields={["orderStatus"]}
                index={pagenumber == 1 ? index + 1 : 30 * (pagenumber - 1) + index + 1}
              >
                {/* {isAdmin && (
                    <img
                      className="paymentprovider"
                      src={`/${order.order.paymentProvider}.png`}
                      alt=""
                    />
                  )} */}

                <td className="px-6 py-5  text-sm text-zinc-500">{order?.deliveryAgent || "--"}</td>
                <td className="px-6 py-5  text-sm text-zinc-600">
                  {order?.deliverAddress &&
                    order?.deliverAddress?.street +
                      " , " +
                      order?.deliverAddress?.suburb +
                      " , " +
                      order?.deliverAddress?.state +
                      " , " +
                      order?.deliverAddress?.zipcode}
                </td>
                <td className="px-6 py-5  text-sm text-zinc-600">
                  {order?.deliverAddress?.addressUser || "--"}
                </td>
                <td className="px-6 py-5  text-sm text-zinc-500">{order?.products.length}</td>
                <td className="px-6 py-5 flex items-start flex-col  w-24 text-sm font-semibold text-zinc-500">
                  {order.products.map((product) => (
                    <div className="flex items-end my-auto">
                      <p className="whitespace-nowrap">
                        {" "}
                        <span className="text-xxs font-light ">1 x &nbsp;</span>
                        <span className="font-medium text-zinc-500">{product.quantity}</span>
                      </p>
                      <br />
                    </div>
                  ))}
                </td>
                <td className="px-6 py-5  text-sm font-semibold text-zinc-500">{order.price}</td>
                <td className={`px-6 py-5 text-xxs `}>
                  {" "}
                  <span
                    className={`p-1 rounded ${
                      order.processingStatus === "PARTIALLY_PROCESSED"
                        ? "text-white bg-red-500"
                        : order.processingStatus === "FULLY_PROCESSED"
                        ? "text-white bg-green-500"
                        : "text-yellow-700 bg-yellow-50"
                    }`}
                  >
                    {order.processingStatus || "N/A"}
                  </span>
                </td>

                <td className="px-6 py-5  text-sm text-zinc-500 whitespace-nowrap">
                  {moment(order.createdAt).format("lll")}
                </td>
                <td className="relative">
                  {isAdmin ? (
                    <div>
                      <PermissionWrapper allowance="W_ORDERS">
                        <Link to={`/admin/order/${order._id}`}>
                          <span className="text-green-500 font-medium">view</span>
                        </Link>
                      </PermissionWrapper>
                      {order?.order?.userProvider === "guest" && (
                        <span className="absolute top-2 right-0 bg-orange-400 text-white rounded-full px-2 text-xxs">
                          Guest
                        </span>
                      )}
                    </div>
                  ) : (
                    <Link to={`/order/${order._id}`}>
                      <span className="text-green-500 uppercase text-sm">view</span>
                    </Link>
                  )}
                </td>
              </TableData>
            ))
          ) : (
            <>
              <div className="p-4 flex items-center bg-zinc-100 justify-center">
                <BsInboxesFill className=" mr-2 text-zinc-300" size={25} />
                <h1 className="capitalize text-zinc-700 ">no result found</h1>
              </div>
            </>
          )}
        </Table>
      )}
    </div>
  );
};

export default OrdersTableActive;
