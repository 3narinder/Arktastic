import { SearchInputField, SimpleInputField } from "../../../../reusable/InputField/InputField";
import debounce from "lodash/debounce";
import { debounceDelay } from "../../../../../config/Reusable";
import { useCallback, useState } from "react";
import { BiSearch } from "react-icons/bi";
import DatePicker from "react-datepicker";
import MyModal from "../../../../reusable/reuseableComponents/MyModal";
import { customerListAdmin } from "../../../../../redux/customer/customerActions";
import { sendAbandonedMails } from "../../../../../redux/Email/emailActions";
import { IoIosRefresh } from "react-icons/io";

const UserActions = ({
  totalCustomers,
  setsearch,
  dispatch,
  setpagenumber,
  error,
  datestart,
  dateend,
  setshowabandoned,
  setdatestart,
  setdateend,
}) => {
  const [openModal, setOpenModal] = useState(false);
  const [offerType, setofferType] = useState("NORMAL");

  const [customerType, setcustomerType] = useState(null);
  const [couponCode, setcouponCode] = useState(null);
  const [giftprice, setgiftprice] = useState(null);
  const [giftexpiry, setgiftexpiry] = useState(null);

  const [couponTime, setcouponTime] = useState("");

  const debounceCustomerSearch = useCallback(
    debounce((name) => {
      setsearch(name.split("@")[0]);
    }, 600),
    []
  );

  const getAbondonedCustomer = () => {
    dispatch(customerListAdmin(1, null, datestart, dateend, true));
    // alert("yes");
    setshowabandoned(true);
    // setpagenumber(1);
  };

  const getNormalCustomer = () => {
    // dispatch(customerListAdmin(1));
    setshowabandoned(false);
    setdatestart(null);
    setdateend(null);
    // setpagenumber(1);
  };

  const submitHandler = (e) => {
    e.preventDefault();
    dispatch(
      sendAbandonedMails({
        datestart,
        dateend,
        offerType,
        customerType,
        couponTime,
        couponCode,
        giftprice,
        giftexpiry,
      })
    );
  };
  return (
    <div className="mx-2 pt-4">
      {/* <div className="flex flex-wrap space-y-5 justify-between md:space-y-0  md:space-x-32 mb-4">
        <div className="flex items-center justify-around p-6 bg-white w-64 rounded-xl space-x-2 ml-1  shadow-sm border-2 border-gray-50">
          <div>
            <span className="text-sm font-semibold text-zinc-400">
              Total Customers
            </span>
            <h1 className="text-2xl font-medium">{totalCustomers}</h1>
          </div>
          <div>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-8 w-8 text-green-400"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" />
            </svg>
          </div>
        </div>
        <div className="flex items-center justify-around p-6 bg-white w-64 rounded-xl space-x-2  shadow-sm border-2 border-gray-50">
          <div>
            <span className="text-sm font-semibold text-zinc-400">
              Joined this month
            </span>
            <h1 className="text-2xl font-medium">-</h1>
          </div>
          <div>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-8 w-8 text-green-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M5 11l7-7 7 7M5 19l7-7 7 7"
              />
            </svg>
          </div>
        </div>
        <div className="flex items-center justify-around p-6 bg-white w-64 rounded-xl space-x-2  shadow-sm border-2 border-gray-50">
          <div>
            <span className="text-sm font-semibold text-zinc-400">
              Joined this Weak
            </span>
            <h1 className="text-2xl font-medium">-</h1>
          </div>
          <div>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-8 w-8 text-green-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M8 13v-1m4 1v-3m4 3V8M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z"
              />
            </svg>
          </div>
        </div>
      </div> */}

      <div className="w-full">
        <div className="w-full relative  overflow-hidden ">
          <BiSearch className="absolute left-3 top-6 transform -translate-y-1/2 text-zinc-400" />
          <input
            placeholder="Search for customer"
            className="placeholder-opacity-75 focus:outline-none w-full text-sm text-black placeholder-gray-500 border border-gray-200 rounded-md py-3 pl-10"
            type="text"
            onChange={(e) => debounceCustomerSearch(e.target.value)}
          />
        </div>
      </div>
      <div className="w-full mb-2 flex flex-wrap items-end justify-between">
        <div className="flex items-start flex-wrap mt-3">
          <div className="-mb-2 mr-4">
            {/* <label htmlFor="" className="my-label">
              Start Date:
            </label> */}

            <DatePicker
              className="my-input"
              selected={datestart}
              // minDate={new Date()}
              required
              name="datestart"
              onChange={(date) => setdatestart(date)}
              placeholderText="click to start date"
            />
          </div>
          <div className="-mb-2 mr-6">
            {/* <label htmlFor="" className="my-label">
              Ending Date:
            </label> */}

            <DatePicker
              className="my-input"
              selected={dateend}
              // maxDate={new Date()}
              required
              name="dateend"
              onChange={(date) => setdateend(date)}
              placeholderText="click to end date"
            />
          </div>
          <button className="btn--secondary" onClick={getAbondonedCustomer}>
            get customers
          </button>
          <button className={`ml-3 btn--primary`} onClick={() => setOpenModal(true)}>
            Send Abandoned Mail
          </button>
          <IoIosRefresh
            className="cursor-pointer my-2 mx-2  font-medium  text-green-500"
            size={26}
            onClick={getNormalCustomer}
          />
        </div>
      </div>
      <div>
        <MyModal label={`send abondoned mail`} isOpen={openModal} setIsOpen={setOpenModal}>
          <div className="w-102 capitalize" style={{ minHeight: "29rem" }}>
            <div className="w-10/12">
              <div>
                <label htmlFor="" className="my-label">
                  select Email Offer type (DEFAULT NORMAL):
                </label>
                <select
                  className="my-input capitalize"
                  onChange={(e) => setofferType(e.target.value)}
                  name="brandtype"
                  id=""
                  required
                >
                  <option value="" aria-readonly={true} disabled>
                    Select Type
                  </option>
                  <option selected value="NORMAL">
                    NORMAL
                  </option>
                  <option value="COUPON">COUPON OFFER</option>
                  <option value="GIFT_CARD">GIFT CARD OFFER</option>
                </select>
              </div>
            </div>

            <form onSubmit={submitHandler}>
              {offerType == "COUPON" && (
                <div>
                  <p className="text-zinc-600 text-sm whitespace-nowrap my-4">
                    select coupon offer options :
                  </p>
                  <div>
                    <label htmlFor="" className="my-label">
                      Expiry Time:
                    </label>
                    <DatePicker
                      className="my-input"
                      selected={couponTime}
                      minDate={new Date()}
                      excludeDates={[new Date()]}
                      required
                      name="time"
                      onChange={(date) => setcouponTime(date)}
                      placeholderText="click to select expiry time"
                    />
                  </div>
                  <SimpleInputField
                    label="coupon name"
                    type="text"
                    placeholder="EX. xmas10 "
                    value={couponCode}
                    name="couponCode"
                    required
                    onChange={(e) => setcouponCode(e.target.value)}
                  />
                  {/* <SimpleInputField
                    label="time"
                    type="text"
                    placeholder="EX.1 hours, 1 Day , 1Week"
                    value={couponTime}
                    name="name"
                    required
                    onChange={(e) => setcouponTime(e.target.value)}
                  /> */}
                </div>
              )}

              {offerType == "GIFT_CARD" && (
                <article className="bg-white flex flex-col w-full mx-auto overflow-hidden rounded-lg mt-5">
                  <div className="w-80 bg-white mx-auto">
                    <img
                      // src="https://m.media-amazon.com/images/M/MV5BZjUyOTJlZmMtMzVkNS00MTNkLTk5ZTAtOTEzNWMwNmNiY2MyXkEyXkFqcGdeQXVyMDM2NDM2MQ@@._V1_.jpg"
                      src="/assets/logonew.png"
                      alt="arktastic"
                    />
                  </div>

                  <div className="grid grid-cols-2 justify-start   text-black">
                    <div className="mr-5">
                      <SimpleInputField
                        label="gift price"
                        type="number"
                        placeholder="EX. 5$ , 10 $ "
                        value={giftprice}
                        step=".01"
                        required
                        onChange={(e) => setgiftprice(e.target.value)}
                      />
                    </div>

                    <div>
                      <label htmlFor="" className="my-label">
                        Expiry Date:
                      </label>
                      <DatePicker
                        className="my-input"
                        selected={giftexpiry}
                        minDate={new Date()}
                        excludeDates={[new Date()]}
                        required
                        name="giftexpiry"
                        onChange={(date) => setgiftexpiry(date)}
                        placeholderText="click to select date"
                      />
                    </div>
                  </div>
                </article>
              )}
              <div>
                <label htmlFor="" className="my-label">
                  select Coupon for customer type:
                </label>
                <select
                  className="my-input capitalize"
                  value={customerType}
                  onChange={(e) => setcustomerType(e.target.value)}
                  id=""
                  required
                >
                  <option value="" aria-readonly={true} selected disabled>
                    Select Customer Type
                  </option>
                  <option value="ALL">All Customers</option>
                  <option value="NEW_PURCHASE">NEW Customers</option>
                  <option value="REGULAR_PURCHASE">BUYER Customers</option>
                </select>
              </div>

              <button type="submit" className="btn--primary mt-4">
                send {offerType} mail
              </button>
            </form>
          </div>
        </MyModal>
        {/* {error && <h5 className="text-red-400 ml-3 capitalize">{error}</h5>} */}
      </div>
    </div>
  );
};

export default UserActions;
