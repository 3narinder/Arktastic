import React from "react";
import { ReportCouponTable, ReportProductTable, ReportSearchTable } from "./ReportTables";

const Reports = ({ list, pagenumber, reportType }) => {
  return (
    <>
      {reportType === "ProductMetrics" ? (
        <ReportProductTable list={list} pagenumber={pagenumber} />
      ) : reportType === "SearchMetrics" ? (
        <ReportSearchTable list={list} pagenumber={pagenumber} />
      ) : (
        <ReportCouponTable list={list} pagenumber={pagenumber} />
      )}
    </>
  );
};

export default Reports;
