import { useEffect, useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

const LoggerAction = ({ startDate, expiryDate, setStartDate, setExpiryDate }) => {
  return (
    <div className="mt-2 mb-4">
      <div className="mt-2 mb-4__left">
        <span className="mr-3">
          <DatePicker
            className="my-input"
            selected={startDate}
            maxDate={new Date()}
            required
            onChange={(date) => setStartDate(date)}
            name="startDate"
            dateFormat="dd/MM/yyyy"
            placeholderText="Start date"
          />
        </span>
        <span>
          <DatePicker
            className="my-input"
            selected={expiryDate}
            maxDate={new Date()}
            required
            onChange={(date) => setExpiryDate(date)}
            dateFormat="dd/MM/yyyy"
            name="expiryDate"
            placeholderText="End date"
          />
        </span>
      </div>
    </div>
  );
};

export default LoggerAction;
