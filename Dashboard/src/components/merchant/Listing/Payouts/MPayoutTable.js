import { useEffect, useState } from "react";
import Loader from "../../../Layout/Loader";
import { useDispatch, useSelector } from "react-redux";
import { orderListMerchant } from "../../../../redux/orders/ordersActions";
import { Table } from "../../../reusable/reuseableComponents/Table";
import TableData from "../../../reusable/reuseableComponents/TableData";
import { Link } from "react-router-dom";
import moment from "moment";
import { RiEditBoxLine } from "react-icons/ri";
import ReactPaginate from "react-paginate";

const Payout = () => {
  const dispatch = useDispatch();
  const [pagenumber, setpagenumber] = useState(1);
  const [merchant, setMerchant] = useState(null);
  const orderList = useSelector((state) => state.orderList);
  const { loading, orderProducts, orderProductsCount } = orderList;

  const userState = useSelector((state) => state.userState);
  const { userInfo } = userState;

  useEffect(() => {
    dispatch(orderListMerchant(pagenumber, "", merchant));
  }, [pagenumber, merchant]);

  function handlePageClick({ selected: selectedPage }) {
    setpagenumber(selectedPage + 1);
  }
  return (
    <>
      {loading ? (
        <div className="w-full h-full relative">
          <Loader />
        </div>
      ) : (
        <>
          <Table
            titles={["due date", "status", "payout amount", "agent", "deliverydate", "returndate"]}
          >
            {orderProducts?.length > 0 &&
              orderProducts.map((order) => (
                <>
                  <TableData data={order}>
                    <td className="px-6 py-5  text-sm text-zinc-500">
                      {order.returnEligibilityDate
                        ? moment(order.returnEligibilityDate).add(1, "day").format("ll")
                        : "--"}
                    </td>
                    <td className="px-6 py-4  capitalize text-center">
                      <span
                        className={`status text-center whitespace-nowrap ${
                          order.isPaid ? "status-green" : "status-red"
                        }`}
                      >
                        {order.isPaid
                          ? "paid"
                          : moment().isAfter(order.returnEligibilityDate)
                          ? "pending"
                          : "not eligible"}
                      </span>
                    </td>
                    <td className="px-6 py-5  text-sm text-zinc-500">
                      {(
                        order?.payoutAmounts?.rawTotal -
                        (order?.payoutAmounts?.importDuty + order?.payoutAmounts?.delivery)
                      ).toFixed(2)}
                    </td>
                    <td className="px-6 py-5  text-sm text-zinc-500">
                      {order.deliveryAgent || "--"}
                    </td>
                    <td className="px-6 py-5  text-sm text-zinc-500">
                      {order.deliveryDate
                        ? moment(order?.deliveryDate).format("ll")
                        : "Not Available"}
                    </td>
                    <td className="px-6 py-5  text-sm text-zinc-500">
                      {order.returnEligibilityDate
                        ? moment(order.returnEligibilityDate).format("ll")
                        : "Not Available"}
                    </td>

                    <td className="mx-auto my-auto">
                      <Link to={`/payout/view/${order._id}`}>
                        <RiEditBoxLine size={20} />
                      </Link>
                    </td>
                  </TableData>
                </>
              ))}
          </Table>
          <ReactPaginate
            previousLabel={"previous"}
            nextLabel={"next"}
            breakLabel={"..."}
            breakClassName={"break-me"}
            pageCount={orderProductsCount / 30}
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
    </>
  );
};

export default Payout;
