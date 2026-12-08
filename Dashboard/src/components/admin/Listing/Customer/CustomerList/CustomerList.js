import React, { lazy, useEffect, useState } from "react";
import CustomerActions from "./CustomerActions";
import { useDispatch, useSelector } from "react-redux";
import { customerListAdmin } from "../../../../../redux/customer/customerActions";
import Loader from "../../../../Layout/Loader";
import ReactPaginate from "react-paginate";

// import mytable
const CustomerTable = lazy(() => import("./CustomerTable"));

const CustomerList = () => {
  const dispatch = useDispatch();
  const [pagenumber, setpagenumber] = useState(1);
  const [datestart, setdatestart] = useState(null);
  const [dateend, setdateend] = useState(null);
  const [search, setsearch] = useState(null);
  const [showabandoned, setshowabandoned] = useState(false);
  // Selector
  const customerList = useSelector((state) => state.customerList);
  const { loading, customers, totalCustomerCount, error: searchError } = customerList;

  useEffect(() => {
    if (showabandoned) {
      dispatch(customerListAdmin(pagenumber, search, datestart, dateend, true));
    } else {
      dispatch(customerListAdmin(search?.length > 2 ? 1 : pagenumber, search));
    }
  }, [pagenumber, search, showabandoned, dispatch]);

  function handlePageClick({ selected: selectedPage }) {
    setpagenumber(selectedPage + 1);
  }
  return (
    <>
      <CustomerActions
        setsearch={setsearch}
        setpagenumber={setpagenumber}
        dispatch={dispatch}
        datestart={datestart}
        dateend={dateend}
        setdatestart={setdatestart}
        setshowabandoned={setshowabandoned}
        setdateend={setdateend}
        error={searchError}
        totalCustomers={totalCustomerCount}
      />
      {loading ? (
        <Loader />
      ) : (
        <>
          <CustomerTable data={customers} error={searchError} />
          <ReactPaginate
            previousLabel={"previous"}
            nextLabel={"next"}
            breakLabel={"..."}
            breakClassName={"break-me"}
            pageCount={totalCustomerCount / 30}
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

export default CustomerList;
