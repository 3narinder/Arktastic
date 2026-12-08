// import $ from "jquery";
import Loader from "../../../Layout/Loader";
import moment from "moment";
import { useEffect, useState } from "react";
// import Avatar from "@material-ui/core/Avatar";
import { Table } from "../../../../components/reusable/reuseableComponents/Table";
import TableData from "../../../../components/reusable/reuseableComponents/TableData";
import { useDispatch, useSelector } from "react-redux";
import { getMerchantTickets, createTicket } from "../../../../redux/Ticket/ticketActions";
import { Link } from "react-router-dom";
import { FiMessageSquare } from "react-icons/fi";
import MyModal from "../../../reusable/reuseableComponents/MyModal";
import { SimpleInputField } from "../../../reusable/InputField/InputField";

const Tickets = () => {
  const dispatch = useDispatch();

  const ticket = useSelector((state) => state.ticket);
  const { loading, merchant, error } = ticket;

  const [message, setMessage] = useState({
    subject: "",
    content: "",
  });
  const [openModal, setOpenModal] = useState(false);

  useEffect(() => {
    dispatch(getMerchantTickets());
  }, [dispatch]);

  // useEffect(() => {
  //   $(".modal-toggle").on("click", function (e) {
  //     e.preventDefault();
  //     $(".tickets__modal").toggleClass("is-visible");
  //   });
  // }, []);

  const handleMessage = (e) => {
    const { name, value } = e.target;
    setMessage({ ...message, [name]: value });
  };

  const createticket = () => {
    dispatch(createTicket(message));
    setMessage({ subject: "", content: "" });
  };
  return (
    <>
      <div className="tickets">
        <header className="tickets__heading flex justify-between items-center mb-2">
          <button className="btn--primary ml-auto mr-2" onClick={() => setOpenModal(true)}>
            create a ticket
          </button>
        </header>
        <MyModal title={`Create a ticket`} isOpen={openModal} setIsOpen={setOpenModal}>
          <section>
            <div className="mt-2">
              <SimpleInputField
                label="subject"
                name="subject"
                placeholder="enter your ticket subject"
                value={message.subject}
                onChange={handleMessage}
              />
            </div>
            <div className="my-3">
              <label className="my-label">Message</label>
              <textarea
                rows={9}
                cols={50}
                value={message.content}
                onChange={handleMessage}
                name="content"
                className="shadow-sm outline-none mt-1 block p-2 w-full text-xs border border-gray-300 rounded-md"
                placeholder="Please enter your message"
                defaultValue={""}
              />
            </div>
            <button className="mt-2 btn--primary" onClick={createticket}>
              Raise Ticket
            </button>
          </section>
        </MyModal>

        <div className="ticketstable">
          <Table titles={["#", "subject", "status", "AssignedTo", "raisedAt", "closedAt"]}>
            {merchant?.length > 0 &&
              merchant.map((ticket, index) => (
                <TableData data={ticket} index={index + 1}>
                  <td className="px-6 py-5  text-sm text-zinc-500">{ticket.subject}</td>
                  <td className="px-6 py-4 whitespace-nowrap capitalize">
                    <span
                      className={`status ${
                        ticket.status === "OPEN"
                          ? "status-red"
                          : ticket.status === "PENDING"
                          ? "status-yellow"
                          : "status-green"
                      }`}
                    >
                      {ticket.status}
                    </span>
                  </td>
                  <td className="px-6 py-5  text-sm text-zinc-500">
                    {ticket?.assignTo?.firstName || "--"}
                  </td>
                  <td className="px-6 py-5  text-sm text-zinc-500">
                    {moment(merchant.raisedAt).format("YYYY-MM-DD")}
                  </td>
                  <td className="px-6 py-5  text-sm text-zinc-500">
                    {merchant?.closedAt ? moment(merchant.closedAt).format("YYYY-MM-DD") : "---"}
                  </td>

                  <td className="px-6 py-5  text-sm text-zinc-500">
                    {ticket?.assignTo ? (
                      <Link to={`/tickets/chat/${ticket._id}`}>
                        <FiMessageSquare size={21} />
                      </Link>
                    ) : (
                      <FiMessageSquare size={21} className="cursor-not-allowed" />
                    )}
                  </td>
                </TableData>
              ))}
          </Table>
        </div>
      </div>
    </>
  );
};

export default Tickets;
