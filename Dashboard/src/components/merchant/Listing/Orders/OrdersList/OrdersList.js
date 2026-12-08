import { useEffect, useState } from "react";
import OrdersActions from "./OrdersActions";
import OrdersTableActive from "../../../../admin/Listing/Orders/OrdersList/OrdersTableActive";
import ReactPaginate from "react-paginate";
// redux
import { useDispatch, useSelector } from "react-redux";

import { orderListMerchant } from "../../../../../redux/orders/ordersActions";
import { withRouter } from "../../../../../middleware/withRouter";
import { useLocation } from "react-router-dom";

const OrdersList = () => {
  const location = useLocation();
  const [pagenumber, setpagenumber] = useState(1);

  // hooks
  const dispatch = useDispatch();

  let query = new URLSearchParams(location.search);
  const type = query.get("type");

  const orderList = useSelector((state) => state.orderList);
  const { error, loading, orderProducts, orderProductsCount } = orderList;

  function handlePageClick({ selected: selectedPage }) {
    setpagenumber(selectedPage + 1);
  }

  useEffect(() => {
    dispatch(orderListMerchant(pagenumber, type));
  }, [type, pagenumber]);

  return (
    <section className="orders">
      <OrdersActions />
      {
        <>
          <OrdersTableActive pagenumber={pagenumber} data={orderProducts} loading={loading} />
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
      }
    </section>
  );
};

export default withRouter(OrdersList);
