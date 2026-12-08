import moment from "moment";
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { RiEditBoxLine, RiArrowDownSLine, RiGiftFill } from "react-icons/ri";
import { Table } from "../../../../reusable/reuseableComponents/Table";
import TableData from "../../../../reusable/reuseableComponents/TableData";
import CustomerOrders from "./CustomerOrders";
import { useDispatch, useSelector } from "react-redux";
import { sendCustomerGiftCard } from "../../../../../redux/Email/emailActions";
import MyModal from "../../../../reusable/reuseableComponents/MyModal";
import { SimpleInputField } from "../../../../reusable/InputField/InputField";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

export default function CustomerTable({ data, error }) {
  const [open, setOpen] = useState(null);
  const [openGiftModal, setopenGiftModal] = useState(false);
  const [giftprice, setGiftprice] = useState(null);
  const [minCartAmount, setminCartAmount] = useState(null);
  const [expiryDate, setExpiryDate] = useState(new Date());
  const dispatch = useDispatch();
  const { loading, success } = useSelector((state) => state.emailsState);
  const sendGiftCard = (e, email) => {
    e.preventDefault();

    let finalObj = {
      email,
      giftprice,
      // minCartAmount,
      expiryDate,
    };
    // console.log(finalObj)
    dispatch(sendCustomerGiftCard(finalObj));
  };
  return (
    <Table titles={["customer", "banned", "verified", "joined on"]}>
      {data?.length > 0 && !error ? (
        data.map((customer, index) => (
          <>
            <TableData
              // dataFields={["user.isBanned", "user.isActivated"]}
              // statusFields={['user.isBanned','user.isActivated']}
              data={customer}
              type="customer"
            >
              <td className="px-6 py-4  whitespace-nowrap capitalize">
                <span
                  className={`status ${customer.user?.isBanned ? "status-red" : "status-green"}`}
                >
                  {customer.user?.isBanned ? "yes" : "no"}
                </span>
              </td>
              <td className="px-6 py-4  whitespace-nowrap capitalize">
                <span
                  className={`status ${customer.user?.isActivated ? "status-green" : "status-red"}`}
                >
                  {customer.user?.isActivated ? "yes" : "no"}
                </span>
              </td>

              <td className="px-6 py-5  text-sm text-zinc-500 ">
                {moment(customer?.createdAt).format("DD-MM-YYYY")}
              </td>
              <td className="flex items-center justify-around my-auto mt-6 text-center">
                <RiGiftFill
                  size={22}
                  color="#6ECB63"
                  className="cursor-pointer"
                  onClick={() => {
                    setopenGiftModal(true);
                    setOpen(index + 1);
                  }}
                />
                {open == index + 1 && openGiftModal && (
                  <MyModal
                    title={`Send Gift Card`}
                    isOpen={openGiftModal}
                    setIsOpen={setopenGiftModal}
                  >
                    <div className="w-96 relative">
                      <p className="text-sm text-zinc-600 -mb-3">{customer?.user?.email}</p>
                      <article className="bg-white flex flex-col w-full mx-auto overflow-hidden rounded-lg mt-5">
                        <div className="w-80 bg-white mx-auto">
                          <img
                            // src="https://m.media-amazon.com/images/M/MV5BZjUyOTJlZmMtMzVkNS00MTNkLTk5ZTAtOTEzNWMwNmNiY2MyXkEyXkFqcGdeQXVyMDM2NDM2MQ@@._V1_.jpg"
                            src="/assets/logonew.png"
                            alt="arktastic"
                          />
                        </div>

                        <form
                          className=" py-1 flex  flex-col w-full items-center justify-between"
                          onSubmit={(e) => sendGiftCard(e, customer?.user?.email)}
                        >
                          <div className="flex items-center justify-between text-black">
                            <div className="w-full">
                              <div className="mb-2 w-full">
                                <input
                                  className="outline placeholder-black-100  placeholder-opacity-20 border w-full bg-white text-black rounded py-1 px-3 mb-3 border-green-400 font-bold text-2xl focus:outline-none focus:border-primary"
                                  value={giftprice}
                                  type="text"
                                  placeholder="0.00"
                                  onChange={(e) => setGiftprice(e.target.value)}
                                  required
                                />
                              </div>
                            </div>
                          </div>
                          <hr />
                          <div className="flex items-center justify-between text-black">
                            <div className="w-full mx-2">
                              <label htmlFor="" className="my-label">
                                Expiry Date:
                              </label>

                              <DatePicker
                                className="my-input"
                                selected={expiryDate}
                                minDate={new Date()}
                                excludeDates={[new Date()]}
                                required
                                name="expiryDate"
                                onChange={(date) => setExpiryDate(date)}
                                placeholderText="click to select date"
                              />
                            </div>
                            <div className="w-36 mx-2 flex items-end justify-end">
                              <button disabled={loading} className="btn btn--primary" type="submit">
                                send
                              </button>
                            </div>
                          </div>
                        </form>
                      </article>
                    </div>
                  </MyModal>
                )}
                <Link to={`/customer/${customer._id}`}>
                  <RiEditBoxLine size={22} />
                </Link>
                <td
                  className="my-auto text-center cursor-pointer "
                  // onClick={() => setOpen(open ? null : index + 1)}
                  onClick={() => setOpen(index + 1)}
                >
                  <div className="flex items-center mr-5 md:mr-0 justify-center flex-1 min-h-4 p-1 min-w-4  bg-zinc-50 shadow-lg border-r-2 rounded-lg md:static absolute bottom-0 right-10">
                    <div className="relative">
                      <RiArrowDownSLine />
                    </div>
                  </div>
                </td>
              </td>
            </TableData>
            <tr>
              {open == index + 1 && (
                <CustomerOrders cart={customer.cart} wishlist={customer.wishlist} />
              )}
            </tr>
          </>
        ))
      ) : (
        <h1 className="p-3 text-center text-3xl text-uppercase text-zinc-400 min-w-full mx-auto">
          no customer found
        </h1>
      )}
    </Table>
  );
}
