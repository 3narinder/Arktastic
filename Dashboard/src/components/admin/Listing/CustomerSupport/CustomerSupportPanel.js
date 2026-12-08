import { useContext, useEffect, useState, useRef } from "react";

import TicketHead from "./components/TicketHead";
import ChatBox from "../../../Layout/ChatBox";
// import PanelDetails from "./PanelComponents/PanelDetails";
import TicketInput from "./components/TicketInput";
import { useDispatch, useSelector } from "react-redux";
import { SocketContext } from "../../../../context/socket";
import {
  addSupportTicket,
  getSingleSupport,
  seenMessage,
  sendChatMessage,
  sendTranscript,
  updateSupport,
} from "../../../../redux/Support/supportActions";
import { ADDTO_CHAT_SUCCESS } from "../../../../redux/Support/supportType";
import PanelManagent from "./PanelComponents/PanelManagent";
import TicketSelect from "./components/TicketSelect";

import { useInView } from "react-intersection-observer";
import Loader from "../../../Layout/Loader";
import { loadCustomerByEmail } from "../../../../redux/user/userActions";
import PanelCustomer from "./PanelComponents/PanelCustomer";

const CustomerSupportPanel = ({ id }) => {
  const dispatch = useDispatch();
  const socket = useContext(SocketContext);
  const [content, setcontent] = useState("");

  // CONDITIONAL RENDER
  const [selected, setselected] = useState("wishlist");
  const [selectedR, setselectedR] = useState("user");

  const [inputType, setinputType] = useState("CHAT");

  // INCOMING STATUSES
  const [typing, settyping] = useState(false);
  const [incomingTyping, setincomingTyping] = useState(false);
  const [incomingOnline, setincomingOnline] = useState(false);

  // New Ticket
  const [subject, setsubject] = useState("");
  const [type, settype] = useState("MODIFICATION");
  const [team, setteam] = useState("IT");

  let [timeout, settimeout] = useState(undefined);

  const messagesEndRef = useRef(null);

  const supportState = useSelector((state) => state.supportState);
  const { singleTicket, chat, loading } = supportState;

  const userState = useSelector((state) => state.userState);
  const { userInfo, customer, error, customerOrders } = userState;

  const { ref, inView, entry } = useInView({
    /* Optional options */
    threshold: 0,
  });

  useEffect(() => {
    if (id) {
      socket.emit("checkOnline", { ticketId: id, user: singleTicket?.emailId });
    }
  }, [id]);

  useEffect(() => {
    if (singleTicket) {
      scrollToBottom();
      if (singleTicket?.source === "EMAIL") {
        setinputType("EMAIL");
      }
      if (singleTicket?.type === "CUSTOMER_CHAT") {
        dispatch(loadCustomerByEmail(singleTicket?.raisedBy?.email || singleTicket?.emailId));
      }
      if (singleTicket?.status === "CLOSED") {
        console.log("INCALLED EFECT");
        setincomingOnline(false);
      }
    }
  }, [singleTicket]);

  useEffect(() => {
    socket.emit("join", { ticketId: id, user: userInfo.email });

    dispatch(getSingleSupport(id));
    scrollToBottom();
    socket.on("assignedCustomerAnnounce", (data) => {
      dispatch(getSingleSupport(id));
    });

    socket.on("chatMessage", (data) => {
      // if (data?.reference == singleTicket?._id) {
      // temporary disabling mem check
      scrollToBottom();
      dispatch({ type: ADDTO_CHAT_SUCCESS, payload: data });
      // }
    });
    socket.on("closeTicket", (data) => {
      if (data === singleTicket?._id) {
        dispatch(getSingleSupport(data));
      }
    });

    socket.on("typing", (data) => {
      if (data.id == id && data?.typing) {
        setincomingTyping(true);
        scrollToBottom();
      }
    });
    socket.on("notTyping", (data) => {
      if (data.id == id && data?.notTyping) {
        setincomingTyping(false);
      }
    });

    socket.on("isSeen", (data) => {
      dispatch(seenMessage(data));
    });

    socket.on("isOnline", (data) => {
      if (data.length > 1 && data.find((el) => el.email !== userInfo?.email)) {
        setincomingOnline(true);
      } else {
        setincomingOnline(false);
      }
    });

    return () => {
      socket.off("chatMessage");
      socket.off("assignedCustomerAnnounce");
      socket.off("typing");
      socket.off("closeTicket");
      socket.off("notTyping");
      socket.off("isOnline");
    };
  }, []);

  useEffect(() => {
    if (entry) {
      let cId = entry?.target?.getAttribute("id");
      socket.emit("isSeen", { id: cId, ticketId: id, to: userInfo?.email });
    }
  }, [entry]);

  function timeoutFunction() {
    settyping(false);
    socket.emit("notTyping", id);
  }

  const checkTyping = (e) => {
    if (e.which != 13) {
      if (typing == false) {
        settyping(true);
        socket.emit("typing", id);
        // timeout = setTimeout(timeoutFunction, 2000);
      } else {
        clearTimeout(timeout);
        timeout = setTimeout(timeoutFunction, 3000);
      }
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const assignHandler = () => {
    let body = { ...singleTicket, assignTo: userInfo.id, status: "INPROGRESS" };
    dispatch(updateSupport(id, body));
    socket.emit("assignedTicket", id);
  };

  const submitHandler = (e) => {
    e.preventDefault();
    if (!content) return;
    if (content.trim().length === 0) return;

    let data = {
      from: userInfo?.email,
      content,
      source: inputType === "CHAT" ? "WEBSITE" : "EMAIL",
    };

    dispatch(sendChatMessage(id, data));
    setcontent("");
    scrollToBottom();
  };

  const raiseTicketHandler = () => {
    // newTicket -  subject, type
    if (!subject) return;

    let body = {
      ...singleTicket,
      parentId: singleTicket._id,
      chat: [],
      assignTo: null,
      emailId: null,
      raisedBy: userInfo.id,
      source: "DASHBOARD",
      subject,
      type,
      team,
    };
    dispatch(addSupportTicket(body));
  };

  const changeSubUpdate = (val, key) => {
    let body = { ...singleTicket, [key]: val };
    dispatch(updateSupport(id, body));
  };

  const closeTicketHandler = () => {
    let body = { ...singleTicket, status: "CLOSED" };
    dispatch(updateSupport(id, body));
  };

  const sendTranscriptHandler = () => {
    dispatch(sendTranscript({ reference: id }));
  };
  return (
    <div className="flex justify-between items-start md:flex-row flex-col-reverse">
      {!singleTicket ? (
        <div className="relative h-screen w-screen">
          <Loader />
        </div>
      ) : (
        <>
          {/* Ticket detail */}
          <div className="md:w-9/12 w-full bg-white h-full">
            {/* Top Selector Bar */}
            <div className="flex items-center px-4 border-b border-solid border-gray-200">
              {singleTicket?.relatedTickets?.length > 0 ? (
                singleTicket?.relatedTickets?.find((o) => o.relation === "parent") ? (
                  <>
                    {/* PARENT HAI ISS CH */}
                    {singleTicket?.relatedTickets?.map((rel) => (
                      <a key={rel?.ticket?.ticketId} href={`/customer-support/${rel?.ticket?._id}`}>
                        <div
                          key={rel?.ticket?.ticketId}
                          className="text-zinc-600 border-b-2 border-solid border-transparent px-4 py-4 cursor-pointer"
                        >
                          <div className="text-inherit text-sm font-semibold flex items-center">
                            #{rel?.ticket?.ticketId}{" "}
                            {rel?.ticket?.team && (
                              <span className="text-xxs ml-1 text-zinc-500">
                                ({rel?.ticket?.team})
                              </span>
                            )}
                          </div>
                        </div>
                      </a>
                    ))}
                    <div className="text-zinc-400 border-b-2 border-solid border-primary px-4 py-4 cursor-pointer">
                      <div className="text-inherit text-sm font-semibold">
                        #{singleTicket?.ticketId}
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="text-zinc-600 border-b-2 border-solid border-primary px-4 py-4 cursor-pointer">
                      <div className="text-inherit text-sm font-semibold">
                        #{singleTicket?.ticketId}
                      </div>
                    </div>
                    {/* PARENT HAI ISS CH */}
                    {singleTicket?.relatedTickets?.map((rel) => (
                      <a key={rel?.ticket?.ticketId} href={`/customer-support/${rel?.ticket?._id}`}>
                        <div
                          key={rel?.ticket?.ticketId}
                          className="text-zinc-400 border-b-2 border-solid border-transparent px-4 py-4 cursor-pointer"
                        >
                          <div className="text-inherit text-sm font-semibold flex items-center">
                            Raised: #{rel?.ticket?.ticketId}{" "}
                            {rel?.ticket?.team && (
                              <span className="text-xxs ml-1 text-zinc-500">
                                ({rel?.ticket?.team})
                              </span>
                            )}
                          </div>
                        </div>
                      </a>
                    ))}
                  </>
                )
              ) : (
                <div className="text-zinc-600 border-b-2 border-solid border-primary px-4 py-4 cursor-pointer">
                  <div className="text-inherit text-sm font-semibold">
                    #{singleTicket?.ticketId}
                  </div>
                </div>
              )}
            </div>

            {/* BODY LEFT */}
            <div className="w-full flex md:flex-row flex-col">
              {/* Left Details */}
              <div className="md:w-4/12 w-full border-r border-solid border-gray-200">
                <TicketHead name="Ticket Details" />
                <div className="p-4">
                  {singleTicket?.originalRaisedBy && (
                    <TicketInput
                      label="Original Requester"
                      name="originalRaisedBy"
                      value={singleTicket?.originalRaisedBy}
                    />
                  )}
                  <TicketInput
                    label="Requester"
                    name="requester"
                    value={singleTicket?.raisedBy?.firstName || singleTicket?.emailId}
                  />
                  <TicketInput label="Subject" name="subject" value={singleTicket?.subject} />

                  <TicketInput
                    onClick={assignHandler}
                    button={
                      singleTicket?.assignTo
                        ? null
                        : userInfo?.email === singleTicket?.raisedBy?.email
                        ? null
                        : "Take it"
                    }
                    label="Assignee"
                    value={singleTicket?.assignTo?.firstName}
                  />

                  <TicketInput label="Type" value={singleTicket?.type?.split("_").join(" ")} />

                  <TicketInput label="Source" value={singleTicket?.source} />

                  <TicketSelect
                    onChange={(e) => changeSubUpdate(e.target.value, "status")}
                    value={singleTicket?.status}
                    label="Status"
                    name="status"
                  >
                    <option value="OPEN">OPEN</option>
                    <option value="INPROGRESS">INPROGRESS</option>
                    <option value="CLOSED">CLOSED</option>
                  </TicketSelect>

                  <TicketSelect
                    onChange={(e) => changeSubUpdate(e.target.value, "priority")}
                    value={singleTicket?.priority}
                    label="Priority"
                    name="priority"
                  >
                    <option value="LOW">LOW</option>
                    <option value="MEDIUM">MEDIUM</option>
                    <option value="HIGH">HIGH</option>
                    <option value="CRITICAL">CRITICAL</option>
                  </TicketSelect>

                  {/* <TicketInput
                label="Tags"
                defaultValue={tags}
                enabled
                options={["Old", "Green", "Project"]}
              /> */}
                </div>
              </div>

              {/* Chat Box */}
              <div className="md:w-8/12 w-full">
                <ChatBox
                  ref={{
                    ref1: messagesEndRef,
                    ref2: ref,
                  }}
                  assignTo={singleTicket.assignTo}
                  userInfo={userInfo}
                  // scrollRef={messagesEndRef}
                  online={incomingOnline}
                  chat={chat}
                  submitHandler={submitHandler}
                  setcontent={setcontent}
                  content={content}
                  setinputType={setinputType}
                  inputType={inputType}
                  loading={loading}
                  name={
                    singleTicket?.source === "DASHBOARD"
                      ? singleTicket?.raisedBy?.email === userInfo?.email
                        ? singleTicket?.assignTo?.firstName
                        : singleTicket?.raisedBy?.firstName
                      : singleTicket?.raisedBy?.firstName || singleTicket?.emailId
                  }
                  typing={incomingTyping}
                  enable={
                    singleTicket?.status === "CLOSED"
                      ? false
                      : singleTicket?.source === "DASHBOARD"
                      ? true
                      : singleTicket?.assignTo?.email === userInfo?.email
                  }
                  closureEmailFlag={singleTicket?.closureEmailFlag}
                  sendTranscriptHandler={sendTranscriptHandler}
                  onKeyPress={(e) => checkTyping(e)}
                />
              </div>
            </div>
          </div>
          <div className="md:w-3/12 w-full bg-white border-l">
            <div className="flex items-center px-4 border-b border-solid border-gray-200">
              <div
                onClick={() => setselectedR("user")}
                className={`text-zinc-600 border-b-2 border-solid ${
                  selectedR === "user" ? "border-primary" : "border-transparent"
                } px-4 py-4 cursor-pointer`}
              >
                <div className="text-inherit text-sm font-semibold">User</div>
              </div>
              <div
                onClick={() => setselectedR("management")}
                className={`text-zinc-600 border-b-2 border-solid ${
                  selectedR === "management" ? "border-primary" : "border-transparent"
                } px-4 py-4 cursor-pointer`}
              >
                <div className="text-inherit text-sm font-semibold">Managment</div>
              </div>
            </div>

            {selectedR === "user" && (
              <PanelCustomer
                user={singleTicket?.raisedBy?.firstName || singleTicket?.emailId}
                customer={customer}
                orders={customerOrders}
                error={error}
                selected={selected}
                setselected={setselected}
              />
            )}

            {selectedR === "management" && (
              <PanelManagent
                singleTicket={singleTicket}
                raiseTicketHandler={raiseTicketHandler}
                closeTicketHandler={closeTicketHandler}
                subject={subject}
                setsubject={setsubject}
                type={type}
                settype={settype}
                team={team}
                setteam={setteam}
              />
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default CustomerSupportPanel;
