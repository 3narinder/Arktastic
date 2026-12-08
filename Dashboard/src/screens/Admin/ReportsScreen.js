import React, { useEffect, useState } from "react";
import { Table } from "../../components/reusable/reuseableComponents/Table";
import TableData from "../../components/reusable/reuseableComponents/TableData";
import MySelect from "../../components/reusable/reuseableComponents/MySelect";
import { RiCoupon2Line } from "react-icons/ri";
import { BsBag, BsCart, BsCheck2All } from "react-icons/bs";
import { useDispatch, useSelector } from "react-redux";
import { reportList } from "../../redux/report/reportAction";
import Reports from "../../components/admin/Listing/Reports";
import ReactPaginate from "react-paginate";
import Loader from "../../components/Layout/Loader";

import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { Link } from "react-router-dom";

const ReportsScreen = () => {
  const dispatch = useDispatch();
  const [reportType, setreportType] = useState("ProductMetrics");
  const [pagenumber, setpagenumber] = useState(1);
  const [datef, setdatef] = useState(new Date());

  const reportState = useSelector((state) => state.reportState);
  const { loading, total, list } = reportState;

  useEffect(() => {
    dispatch(reportList({ reportType, pagenumber, datef }));
  }, [dispatch, reportType, pagenumber, datef]);

  function handlePageClick({ selected: selectedPage }) {
    setpagenumber(selectedPage + 1);
  }

  return (
    <div className="pt-20">
      <div className="flex items-center px-6 pb-6">
        <div className="mr-6 flex">
          <Link to="/reports/advance">
            <div className="btn--green h-10 mr-2">Insights</div>
          </Link>

          <MySelect
            className={"btn--secondary text-white"}
            title={reportType.split("Metrics")[0]}
            items={[
              {
                icon: <BsBag className="" />,
                text: "Product",
                onClick: () => setreportType("ProductMetrics"),
              },
              {
                icon: <BsCheck2All />,
                text: "Search",
                onClick: () => setreportType("SearchMetrics"),
              },
              {
                icon: <RiCoupon2Line />,
                text: "Coupons",
                onClick: () => setreportType("CouponMetrics"),
              },
            ]}
          />
          <DatePicker
            className="my-input ml-2"
            selected={datef}
            maxDate={new Date()}
            required
            onChange={(date) => setdatef(date)}
            name="date"
            placeholderText="click to select date"
          />
        </div>
      </div>

      {loading ? (
        <Loader />
      ) : (
        <>
          {" "}
          <Reports list={list} pagenumber={pagenumber} reportType={reportType} />
          <ReactPaginate
            previousLabel={"previous"}
            nextLabel={"next"}
            breakLabel={"..."}
            breakClassName={"break-me"}
            pageCount={total / 30}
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
  );
};

export default ReportsScreen;
