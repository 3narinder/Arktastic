import { useEffect, useState } from "react";
import OrdersActions from "./OrdersActions";
import OrdersTableActive from "./OrdersTableActive";
import ReactPaginate from "react-paginate";
import { useLocation, useNavigate } from "react-router-dom";
import { BiSearch, BiCaretDown, BiBox } from "react-icons/bi";
import { SearchInputField } from "../../../../reusable/InputField/InputField";
import { RiUser3Fill } from "react-icons/ri";
import { BsArrowDownUp } from "react-icons/bs";
import { FaUserCircle } from "react-icons/fa";
// redux
import { useDispatch, useSelector } from "react-redux";

import { orderListMerchant, orderSigleSearch } from "../../../../../redux/orders/ordersActions";
import CustomerSearch from "../../Customer/CustomerSearch/CustomerSearch";

const OrdersList = ({ mname, mid }) => {
  // hooks
  const dispatch = useDispatch();
  const location = useLocation();
  const [pagenumber, setpagenumber] = useState(1);
  const [abandoned, setabandoned] = useState(false);
  const [searchType, setsearchType] = useState("customer");
  const [user, setUser] = useState(null);

  const navigate = useNavigate();
  const orderList = useSelector((state) => state.orderList);
  const { loading, orderProducts, orderProductsCount } = orderList;

  const queryParams = new URLSearchParams(location.search);
  const page = queryParams.get("page");

  useEffect(() => {
    // setpagenumber(page);
    dispatch(orderListMerchant(page, "", mid, user, abandoned));
    setpagenumber(page);
  }, [abandoned, dispatch, pagenumber, user]);

  function handlePageClick({ selected: selectedPage }) {
    navigate(`?page=${selectedPage + 1}`);
    setpagenumber(selectedPage + 1);
  }

  function searchFromOrderProduct(id, searchType) {
    setUser(id);
  }

  function resetSearch() {
    dispatch(orderListMerchant(page, "", mid, null, abandoned));
  }

  function orderSearch(id) {
    dispatch(orderSigleSearch(id));
  }
  return (
    <section>
      {
        <>
          <div className="py-3">
            <CustomerSearch
              handleSearch={searchFromOrderProduct}
              reset={resetSearch}
              orderSearch={orderSearch}
            />
          </div>
          <OrdersTableActive pagenumber={pagenumber} data={orderProducts} />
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

export default OrdersList;
