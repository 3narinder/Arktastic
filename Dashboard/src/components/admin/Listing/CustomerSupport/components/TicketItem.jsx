import moment from "moment";
import {
  BiAbacus,
  BiChat,
  BiCube,
  BiMessageSquareDetail,
  BiSupport,
  BiTagAlt,
} from "react-icons/bi";
import { BsCheck2All } from "react-icons/bs";
import { Link } from "react-router-dom";

const TicketItem = ({ ticket, email }) => {
  return (
    <div
      className={`mb-6 w-full bg-white rounded-lg shadow-lg p-8 ${
        ticket?.phoneNumber ? "cursor-default" : "cursor-pointer"
      } hover:shadow-md transition-all relative`}
    >
      <div className="flex justify-between items-center">
        <div className="flex items-center">
          <div className="bg-teal-50 mr-2 w-9 h-9 rounded-full flex items-center justify-center">
            <BiMessageSquareDetail className="text-teal-600" />
          </div>
          <div className="flex md:items-center items-start md:flex-row flex-col">
            <div className="font-semibold text-sm mr-2">Ticket #{ticket.ticketId}</div>
            <div className="font-semibold text-xs text-zinc-500">({ticket?.source})</div>
          </div>
        </div>
        <div className="text-zinc-500 text-xs">{moment(ticket.createdAt).format("LLL")}</div>
      </div>

      {/* Subject  */}
      <div className="flex items-center justify-between">
        <div className="font-semibold text-lg text-zinc-800">{ticket?.subject}</div>
        <div
          className={`text-xxs font-semibold tracking-wide px-2 py-0.5 ${
            ticket?.status === "OPEN"
              ? "text-green-600 bg-green-50"
              : ticket?.status === "INPROGRESS"
              ? "text-primary bg-red-50"
              : "text-secondary bg-blue-50"
          } `}
        >
          {ticket?.status}
        </div>
      </div>

      {/* First Message from customer */}
      <div className="flex justify-between">
        {ticket?.lastMessage?.content && (
          <div className="text-xs leading-5 tracking-wide text-font/80 flex items-center">
            <span>{ticket.lastMessage.content}</span>

            <span>
              {ticket?.lastMessage?.from === email && ticket.lastMessage.isSeen && (
                <BsCheck2All className="ml-1 text-green-600" size={14} />
              )}
            </span>

            {ticket?.lastMessage.from !== email && !ticket.lastMessage.isSeen && (
              <span className="bg-teal-500 h-1.5 w-1.5 rounded-full ml-2 mt-0.5 animate-pulse"></span>
            )}
          </div>
        )}

        <div className="text-xs leading-5 tracking-wide text-font">
          {ticket.type === "CUSTOMER_CALL"
            ? ticket?.phoneNumber.countryCode + "" + ticket?.phoneNumber.number
            : ticket?.emailId || ticket?.raisedBy?.firstName}
        </div>
      </div>

      {/* Department & Admin */}
      <div className="flex items-center justify-between mt-3">
        {!ticket?.phoneNumber ? (
          <div className="flex items-center">
            <BiSupport size={12} className="text-secondary" />
            <div className="text-zinc-900 text-sm ml-1">
              {ticket?.assignTo?.firstName || "Not Assigned"}
            </div>
          </div>
        ) : (
          <div></div>
        )}

        <div className="flex items-center">
          {ticket.relatedTickets.length > 0 &&
            ticket?.relatedTickets.some((el) => el.relation === "parent") && (
              <div className="flex items-center mr-3">
                <BiCube size={12} className="text-zinc-500" />
                <div className="ml-1 text-zinc-500 text-xs font-semibold">
                  {" "}
                  {ticket?.relatedTickets.map(
                    (el) =>
                      el.relation === "parent" && (
                        <Link to={`/customer-support/${el.ticket}`}>
                          <span className="text-blue-500 underline">PARENT</span>
                        </Link>
                      )
                  )}
                </div>
              </div>
            )}
          <div
            className={`flex items-center mr-2 ${
              ticket?.priority === "LOW"
                ? "text-teal-500"
                : ticket?.priority === "MEDIUM"
                ? "text-yellow-600"
                : ticket?.priority === "HIGH"
                ? "text-primary"
                : "text-red-600"
            }`}
          >
            <BiAbacus size={12} className="text-inherit" />
            <div className="ml-1 text-inherit text-xs font-semibold">{ticket?.priority}</div>
          </div>
          <div className="flex items-center mr-3">
            <BiTagAlt size={12} className="text-zinc-500" />
            <div className="ml-1 text-zinc-500 text-xs font-semibold">{ticket?.team}</div>
          </div>

          <div className="flex items-center">
            <BiChat size={12} className="text-zinc-500" />
            <div className="ml-1 text-zinc-500 text-xs font-semibold">
              {ticket.type.replace("_", " ")}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TicketItem;
