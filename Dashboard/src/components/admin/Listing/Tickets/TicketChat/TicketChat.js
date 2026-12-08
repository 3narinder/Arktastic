import moment from "moment";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router";
// import Avatar from "@material-ui/core/Avatar";
import { useDispatch, useSelector } from "react-redux";
import {
  getSingleTicket,
  sendMessage,
  closeTicket,
} from "../../../../../redux/Ticket/ticketActions";
import { SimpleInputField } from "../../../../reusable/InputField/InputField";

const TicketChat = ({ tid }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const singleticket = useSelector((state) => state.ticket);
  const { loading, ticket, error, message, closed } = singleticket;
  console.log(ticket, message);
  const [content, setContent] = useState("");

  useEffect(() => {
    dispatch(getSingleTicket(tid));
  }, [dispatch]);

  const sendmessage = () => {
    dispatch(sendMessage(tid, content));
  };
  return (
    <>
      <div className="w-full py-4 bg-zinc-50 border-solid border-gray-200 border-b border-l border-t px-4 flex items-center justify-between">
        <div className="flex items-center">
          <p className="text-xs mr-4">#{ticket?._id}</p>
          <h4 className="text-sm font-bold">{ticket?.status}</h4>
        </div>
        <div>
          <button
            className="btn--secondary mr-2"
            disabled={ticket?.closedAt}
            onClick={() => dispatch(closeTicket(tid))}
          >
            Close Ticket
          </button>
        </div>
      </div>

      <div className="flex lg:flex-row flex-col h-full ">
        {/* SIDEBAR */}
        <div className="border-r border-l border-solid border-gray-200 bg-zinc-50 lg:w-4/12 w-full pt-6 pl-6 pr-6 pb-20">
          <h4 className="mt-2 mb-4">Requester</h4>
          {
            <SimpleInputField
              label="Company Name"
              defaultValue={ticket?.merchant.companyName}
              readonly
            />
          }
          {
            <SimpleInputField
              label="Merchant Name"
              defaultValue={ticket?.merchant?.name}
              readonly
            />
          }
          <hr />

          <h4 className="my-4">Team</h4>
          {
            <SimpleInputField
              label="Assignee"
              defaultValue={ticket?.assignTo?.firstName}
              readonly
            />

            // <p className="text-zinc-600 text-xs mb-4">N/A</p>
          }

          <hr />

          <h4 className="my-4">Information</h4>

          <SimpleInputField
            label="Raised At"
            defaultValue={moment(ticket?.raisedAt).format("ll")}
            readonly
          />
          <SimpleInputField
            label="Closed At"
            defaultValue={moment(ticket?.closedAt).format("ll")}
            readonly
          />
        </div>
        {/* CHAT */}
        <div className="w-full flex flex-col">
          <>
            <div className="border-b border-gray-200 border-solid p-4">
              <p className="text-zinc-500 text-xs">subject</p>
              <h5>{ticket?.subject}</h5>
            </div>
            <div style={{ maxHeight: "60vh" }} className="overflow-y-auto pl-4 pr-4 pb-12">
              {ticket?.chat?.map((data, i) => (
                <>
                  <div
                    key={data.i}
                    className="bg-green-100 py-3 px-5 flex flex-col rounded-l-lg rounded-br-lg relative float-right clear-both my-1.5 text-sm "
                  >
                    <span className=" top-0 left-0 text-xxs text-black whitespace-nowrap capitalize">
                      {data?.sender}
                    </span>
                    {data.content}
                  </div>
                </>
              ))}
            </div>
            {error && <h5 className="text-red-400 text-xs whitespace-nowrap">{error}</h5>}
            <div className="mt-2 py-2 px-4 flex items-center">
              <input
                type="text"
                className="bg-zinc-50 rounded-lg py-2 px-4 w-full "
                name="content"
                placeholder="Type here to send message"
                value={content}
                onChange={(e) => setContent(e.target.value)}
              />
              <button
                onClick={sendmessage}
                disabled={ticket?.closedAt}
                className="btn--secondary ml-4"
              >
                Send Message
              </button>
            </div>
          </>
        </div>
      </div>
    </>
  );
};

export default TicketChat;
