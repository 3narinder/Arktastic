import React, { useState } from "react";
import { Link } from "react-router-dom";
import ReportInsightList from "../../components/admin/Listing/Reports/components/ReportInsightList";

import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import moment from "moment";

const ReportsAdvanceScreen = () => {
  const [startDate, setStartDate] = useState(moment().subtract(1, "week").toDate());
  const [endDate, setEndDate] = useState(new Date());

  const onChange = (dates) => {
    const [start, end] = dates;
    setStartDate(start);
    setEndDate(end);
  };

  return (
    <div className="pt-20">
      <div className="flex items-center px-6 pb-9">
        <div className="mr-6 flex">
          <Link to="/reports">
            <div className="btn--secondary h-10 mr-2">Reports</div>
          </Link>
        </div>

        <DatePicker
          selected={startDate}
          onChange={onChange}
          startDate={startDate}
          endDate={endDate}
          selectsRange
          maxDate={new Date()}
          className="p-2.5 rounded-md outline-none text-sm text-slate-500"
        />
      </div>

      <ReportInsightList title="TRENDING" startDate={startDate} endDate={endDate} sort="default" />

      <ReportInsightList
        title="POTENTIAL"
        startDate={startDate}
        endDate={endDate}
        sort="potential"
      />

      <ReportInsightList title="IMPROVE" startDate={startDate} endDate={endDate} sort="improve" />

      <ReportInsightList
        title="UNPOPULAR"
        startDate={startDate}
        endDate={endDate}
        sort="unpopular"
      />
    </div>
  );
};

export default ReportsAdvanceScreen;
