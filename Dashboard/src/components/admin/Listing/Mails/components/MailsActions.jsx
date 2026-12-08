import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

const MailsAction = ({ startDate, expiryDate, setStartDate, setExpiryDate, fetchEmails }) => {
  return (
    <div className="py-3">
      <div className="flex items-center">
        <div className="mr-1 w-full">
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
        </div>
        <div className="w-full mr-1">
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
        </div>
        <button onClick={fetchEmails} className="btn--primary block -mt-3">
          Filter
        </button>
      </div>
    </div>
  );
};

export default MailsAction;
