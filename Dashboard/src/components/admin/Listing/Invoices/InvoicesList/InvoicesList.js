import { useEffect, useState, lazy } from "react";
import { useDispatch, useSelector } from "react-redux";

import Loader from "../../../../Layout/Loader";

import ReactPaginate from "react-paginate";
import InvoicesActions from "./InvoicesActions";
import { orderListAdmin } from "../../../../../redux/orders/ordersActions";
const InvoicesTable = lazy(() => import("./InvoicesTable"));

const BrandsList = () => {
  // hooks
  const dispatch = useDispatch();

  // states
  const [sortby, setsortby] = useState("name");
  const [sortdirection, setsortdirection] = useState("asc");
  const [pagenumber, setpagenumber] = useState(1);

  // global states
  const orderList = useSelector((state) => state.orderList);
  const { loading, orderProducts, orderProductsCount } = orderList;

  useEffect(() => {
    dispatch(orderListAdmin(pagenumber));
  }, [dispatch, pagenumber, sortby]);

  function handlePageClick({ selected: selectedPage }) {
    setpagenumber(selectedPage + 1);
  }

  return (
    <>
      <div className="pb-5">
        <InvoicesActions />
        {loading ? (
          <Loader />
        ) : (
          <>
            <InvoicesTable invoices={orderProducts} />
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
      </div>
    </>
  );
};

export default BrandsList;
