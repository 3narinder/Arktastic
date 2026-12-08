/* eslint-disable react/jsx-no-target-blank */
import { useState } from "react";
import { IoIosAdd } from "react-icons/io";
import moment from "moment";
import { useDispatch } from "react-redux";
import { adminSingleOrderMessageAdd } from "../../../redux/orders/ordersActions";
const MessageLogsComponent = ({ messageLogs, singleOrderId }) => {
  const [openBox, setOpenBox] = useState(false);
  const [message, setMessage] = useState("");
  const dispatch = useDispatch();

  const handleAddMessage = (e) => {
    e.preventDefault();
    dispatch(
      adminSingleOrderMessageAdd(message, singleOrderId, () => {
        setOpenBox(false);
      })
    );
  };

  return (
    <section className="py-1 md:mx-4 mx-2 bg-blueGray-50">
      <div className="w-full xl:mb-0 mx-auto my-4">
        <div className="relative flex flex-col min-w-0 break-words bg-white w-full mb-4 shadow-sm rounded ">
          <div className="rounded-t mb-0 px-4 py-3 border-0">
            <div className="flex flex-wrap items-center justify-between">
              <div className="relative w-full px-4 max-w-full flex-grow flex-1">
                <h3 className="font-semibold text-base text-blueGray-700">Message Logs</h3>
              </div>

              <button
                onClick={() => setOpenBox(!openBox)}
                className="bg-blue-500 cursor-pointer flex items-center text-white active:bg-indigo-600 text-xs font-bold uppercase px-4 py-2 rounded outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                type="button"
              >
                <IoIosAdd size={25} />
                Add New
              </button>
            </div>
          </div>
          {openBox && (
            <form onSubmit={handleAddMessage} className="mx-6 mb-7">
              <textarea
                type="text"
                rows="7"
                cols="50"
                className="my-input"
                placeholder="Enter Your Message"
                value={message}
                required
                onChange={(e) => setMessage(e.target.value)}
              />
              <button type="submit" className="btn mt-6 bg-blue-500 text-white ml-auto">
                submit message
              </button>
            </form>
          )}

          <div className="block w-full overflow-x-auto">
            <table className="items-center bg-transparent w-full border-collapse ">
              <thead>
                <tr>
                  <th className="px-6 bg-blueGray-50 text-blueGray-500 align-middle border border-solid border-blueGray-100 py-3 text-xs uppercase border-l-0 border-r-0 whitespace-nowrap font-semibold text-left">
                    name
                  </th>
                  <th className="px-6 bg-blueGray-50 text-blueGray-500 align-middle border border-solid border-blueGray-100 py-3 text-xs uppercase border-l-0 border-r-0 whitespace-nowrap font-semibold text-left">
                    action type
                  </th>
                  <th className="px-6 bg-blueGray-50  text-blueGray-500 align-middle border border-solid border-blueGray-100 py-3 text-xs uppercase border-l-0 border-r-0 whitespace-nowrap font-semibold text-left">
                    Message
                  </th>
                  <th className="px-6 bg-blueGray-50 text-blueGray-500 align-middle border border-solid border-blueGray-100 py-3 text-xs uppercase border-l-0 border-r-0 whitespace-nowrap font-semibold text-left">
                    Added at
                  </th>
                </tr>
              </thead>

              <tbody>
                {messageLogs
                  ?.sort((a, b) =>
                    a.createdAt > b.createdAt ? -1 : b.createdAt > a.createdAt ? 1 : 0
                  )
                  ?.map((log) => (
                    <tr className="border-b border-gray-100">
                      <th className="border-t-0 px-6 align-middle border-l-0 border-r-0 text-xs whitespace-nowrap p-4 text-left font-normal ">
                        {log?.adminId?.firstName}
                      </th>
                      <td className="border-t-0 px-6 align-middle border-l-0 border-r-0 text-xs whitespace-nowrap p-4 ">
                        <div
                          className={`${
                            log?.actionType === "Notes"
                              ? "bg-blue-100 text-blue-900"
                              : "status-yellow"
                          } px-2 flex items-center  inline-flex text-xs leading-5 font-semibold rounded-full`}
                        >
                          <p
                            className={`h-2 w-2 ${
                              log?.actionType === "Notes" ? "bg-blue-800" : "bg-yellow-600"
                            } rounded-full mr-2`}
                          ></p>
                          {log?.actionType}
                        </div>
                      </td>
                      <td className="border-t-0 px-6 w-96 align-center border-l-0 border-r-0 text-xs p-4">
                        {log?.message}
                      </td>
                      <td className="border-t-0 px-6 align-middle border-l-0 border-r-0 text-xs whitespace-nowrap p-4">
                        {moment(log?.createdAt).format("LLL")}
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MessageLogsComponent;
