import { useEffect, useState } from "react";
import Loader from "./../../../Layout/Loader";
import { useDispatch, useSelector } from "react-redux";
import { orderListMerchant } from "../../../../redux/orders/ordersActions";
import PayoutsActions from "./PayoutsActions";
import PayoutsTable from "./PayoutsTable";
import ReactPaginate from "react-paginate";

const Payouts = () => {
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
    <div className="payouts">
      {userInfo.role === "ROLE_ADMIN" && <PayoutsActions setMerchant={setMerchant} />}
      {loading ? <Loader /> : <PayoutsTable orderProducts={orderProducts} role={userInfo.role} />}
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
    </div>
  );
};

export default Payouts;
