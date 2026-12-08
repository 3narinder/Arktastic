import dynamic from "next/dynamic";

import { useState, useEffect, useRef, useContext } from "react";
import { AiFillPhone, AiOutlineDown } from "react-icons/ai";
import { HiInformationCircle } from "react-icons/hi";

import { ChatLoader, InMessage, OutMessage, TicketTopic } from "./components";
import { useDispatch, useSelector } from "react-redux";
import {
  addSupportTicket,
  addToChat,
  getSupportTicketChat,
  seenMessage,
  sendChatMessage,
} from "../../../redux/support/support.actions";
import { SocketContext } from "../../../context/socket";
import { SUPPORT_RESET } from "../../../redux/support/support.types";
import { isEmpty } from "../../../helpers/lodash";
import { useInView } from "react-intersection-observer";
import { IoSend } from "react-icons/io5";

const SupportBotHeader = dynamic(() => import("./SupportBotHeader"), {
  ssr: false,
});
const SupportBotBodyBase = dynamic(() => import("./SupportBotBodyBase"), {
  ssr: false,
});
const SupportBot = () => {
  const socket = useContext(SocketContext);
  const dispatch = useDispatch();
  const messagesEndRef = useRef(null);

  const [show, setshow] = useState(false);
  const [selected, setselected] = useState("");
  const [typing, settyping] = useState(false);

  // incoming socket responses
  const [incomingTyping, setincomingTyping] = useState(false);
  const [incomingOnline, setincomingOnline] = useState(false);

  const [content, setcontent] = useState("");

  // information to create ticket
  const [topicSelected, settopicSelected] = useState("");
  const [emailSelected, setemailSelected] = useState("");
  const [phoneNumberSelected, setphoneNumberSelected] = useState("");
  const [phoneNumberCodeSelected, setphoneNumberCodeSelected] = useState("+61");

  let [timeout, settimeout] = useState(undefined);

  // useEffect(() => {
  //   scrollToBottom();
  // }, [chat]);

  // STORE STATES
  const supportState = useSelector((state) => state.supportState);
  const { supportStatus, callAssigned, chat, supportPerson, ticket, loading } =
    supportState;

  const auth = useSelector((state) => state.auth);
  const { customerInfo } = auth;

  const { ref, inView, entry } = useInView({
    /* Optional options */
    threshold: 0,
  });

  useEffect(() => {
    if (ticket) {
      socket.emit("join", {
        ticketId: ticket?._id,
        user: ticket?.phoneNumber ? ticket?.phoneNumber.number : ticket.emailId,
      });
      settopicSelected(ticket?.subject);
      getChatRequest();

      if (ticket?.type === "CUSTOMER_CHAT") {
        setselected("CHAT");
        setemailSelected(ticket?.emailId || ticket?.raisedBy?.email);
      }
    } else if (!isEmpty(customerInfo)) {
      dispatch(
        addToChat({ from: "BOT", content: "Hi, Welcome to Arktastic Helpdesk" })
      );
      setemailSelected(customerInfo.email.toLowerCase());
      dispatch(
        addToChat({ from: "BOT", content: "Please Select topic from below" })
      );
    } else {
      dispatch(
        addToChat({ from: "BOT", content: "Hi, Welcome to Arktastic Helpdesk" })
      );
      dispatch(
        addToChat({ from: "BOT", content: "Please Enter Your Email Address" })
      );
    }

    if (ticket?.status !== "OPEN") setincomingOnline(false);
  }, [ticket]);

  useEffect(() => {
    if (!isEmpty(customerInfo)) {
      setemailSelected(customerInfo?.email);
    }
  }, [customerInfo]);

  useEffect(() => {
    if (entry) {
      let cId = entry?.target?.getAttribute("id");

      show &&
        socket.emit("isSeen", {
          id: cId,
          ticketId: ticket?._id,
          to: emailSelected,
        });
    }
  }, [entry]);

  useEffect(() => {
    if (chat?.length > 0) {
      scrollToBottom();
    }
  }, [chat]);

  useEffect(() => {
    socket.on("chatMessage", (data) => {
      setincomingTyping(false);
      dispatch(addToChat(data));
      scrollToBottom();
    });

    socket.on("assignedTicket", (data) => {
      getChatRequest(data);
    });

    socket.on("isOnline", (data) => {
      if (data.length > 1 && data.find((el) => el.email !== ticket?.email)) {
        setincomingOnline(true);
      } else {
        setincomingOnline(false);
      }
    });

    socket.on("isSeen", (data) => {
      dispatch(seenMessage(data));
    });

    socket.on("closeTicket", (data) => {
      resetBaseFunc();
    });

    socket.on("typing", (data) => {
      if (data.typing) {
        scrollToBottom();
        setincomingTyping(true);
      }
    });

    socket.on("notTyping", (data) => {
      if (data.notTyping) {
        setincomingTyping(false);
      }
    });

    return () => {
      socket.off("chatMessage");
      socket.off("assignedTicket");
      socket.off("typing");
      socket.off("notTyping");
      socket.off("closeTicket");
      socket.off("isOnline");
    };
  }, []);

  const getChatRequest = (id) => {
    dispatch(getSupportTicketChat(id ? id : ticket?._id));
  };

  const submitHandler = (e) => {
    e.preventDefault();
    if (!content) return;
    if (content.trim().length === 0) return;
    if (ticket) {
      dispatch(sendChatMessage(ticket?._id, { content, from: emailSelected }));
    } else {
      informationCollectHandler(content);
    }
    setcontent("");
    scrollToBottom();
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const resetHandler = () => {
    if (ticket) {
      socket.emit("closeTicket", ticket._id);
    }
    if (window.confirm("This action will close ticket")) {
      resetBaseFunc();
      dispatch(
        addToChat({ from: "BOT", content: "Hi, Welcome to Arktastic Helpdesk" })
      );
      dispatch(
        addToChat({ from: "BOT", content: "Please Enter Your Email Address" })
      );
    }
  };
  const resetBaseFunc = () => {
    window.localStorage.removeItem("supportSession");
    dispatch({ type: SUPPORT_RESET });
    settopicSelected("");
    setemailSelected("");
    setselected("");
  };

  const createTicketHandler = (subject) => {
    let body = {
      type: `CUSTOMER_${selected}`,
      source: "WEBSITE",
      subject,
      team: "SUPPORT",
    };

    if (selected === "CHAT") {
      body.emailId = emailSelected;
    } else {
      if (phoneNumberSelected.length > 10) {
        return;
      }
      if (phoneNumberSelected.length < 8) {
        return;
      }
      body.subject = "Call Scheduled";
      body.phoneNumber = {
        countryCode: phoneNumberCodeSelected,
        number: phoneNumberSelected,
      };
    }

    settopicSelected(subject);

    if (!isEmpty(customerInfo)) {
      body["raisedBy"] = customerInfo.id;
    }
    console.log(body);

    dispatch(addSupportTicket(body));
  };

  // information collection to create ticket
  const informationCollectHandler = (msg) => {
    let _msg = msg.trim();
    if (_msg[_msg.length - 1] === ".") {
      _msg = _msg.slice(0, -1);
    }
    if (
      _msg.length > 6 &&
      _msg
        .toLowerCase()
        .match(
          /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
        )
    ) {
      setemailSelected(_msg.toLowerCase());
      dispatch(
        addToChat({ from: _msg, content: _msg, isSeen: true, _id: "3523523" })
      );
      dispatch(
        addToChat({
          from: "BOT",
          content: "Thank you, Please Select topic from below",
        })
      );
    } else {
      dispatch(
        addToChat({
          from: "BOT",
          content:
            "It seems your email is incorrect, make sure to add correct email address without any spaces",
        })
      );
    }
  };

  function timeoutFunction() {
    settyping(false);
    socket.emit("notTyping", ticket ? ticket?._id : ticket?._id);
  }
  const checkTyping = (e) => {
    if (e.which != 13) {
      if (typing == false) {
        settyping(true);
        socket.emit("typing", ticket ? ticket?._id : ticket?._id);
        // timeout = setTimeout(timeoutFunction, 4000);
      } else {
        clearTimeout(timeout);
        timeout = setTimeout(timeoutFunction, 3000);
      }
    }
  };

  const openTriggerHandler = () => {
    setshow(true);
    scrollToBottom();
  };

  const getTimeAvailibility = () => {
    let date = new Date();

    let utcTime = date.getTime() + date.getTimezoneOffset() * 60000;

    let timeOffset = 8;
    let ausTime = new Date(utcTime + 3600000 * timeOffset);

    let hours = ausTime.getHours();
    let day = ausTime.getDay();

    if (day === 0 || day === 6) {
      return false;
    }
    if (hours > 9 && hours < 15) {
      return true;
    } else {
      return false;
    }
  };

  return (
    <>
      <div
        className={`flex z-30 flex-col bg-black md:h-[500px] h-[600px] md:w-96 w-full rounded-lg fixed shadow-xl ${
          show ? "md:bottom-16 bottom-0" : "-bottom-full"
        } transition-all md:right-6 right-0`}
      >
        {
          // getTimeAvailibility() ? (
          //   <>
          //     {/* Top Header */}
          //     <SupportBotHeader
          //       selected={selected}
          //       setselected={setselected}
          //       online={incomingOnline}
          //       resetHandler={resetHandler}
          //       resetCallHandler={resetBaseFunc}
          //       name={
          //         supportPerson
          //           ? supportPerson
          //           : !ticket
          //           ? null
          //           : "Executive is Joining"
          //       }
          //     />
          //     {/* Main area */}
          //     <div className="h-full border-b-2 rounded-lg bg-white pt-4 px-3 relative">
          //       {selected === "" ? (
          //         <SupportBotBodyBase setselected={setselected} />
          //       ) : selected === "CHAT" ? (
          //         <div className="transition-all duration-500">
          //           <div className="overflow-y-auto md:max-h-72 max-h-[340px] px-2 overflow-x-hidden">
          //             {chat?.map((msg) =>
          //               msg?.from === emailSelected ? (
          //                 <OutMessage key={msg?._id} msg={msg} />
          //               ) : (
          //                 <div key={msg?._id} className="text-left py-1">
          //                   <p
          //                     id={msg._id}
          //                     ref={ref}
          //                     className="py-2 px-5 whitespace-pre-wrap text-sm bg-gray-100 inline-block rounded"
          //                   >
          //                     {msg?.content}
          //                   </p>
          //                 </div>
          //               )
          //             )}
          //             {incomingTyping && <ChatLoader />}
          //             {emailSelected?.length > 0 &&
          //               topicSelected.length === 0 && (
          //                 <div className="py-2 flex items-center flex-wrap">
          //                   <TicketTopic
          //                     createTicketHandler={createTicketHandler}
          //                     title="Product Information"
          //                   />
          //                   <TicketTopic
          //                     createTicketHandler={createTicketHandler}
          //                     title="Problem with order"
          //                   />
          //                   <TicketTopic
          //                     createTicketHandler={createTicketHandler}
          //                     title="Help with delivery"
          //                   />
          //                   <TicketTopic
          //                     createTicketHandler={createTicketHandler}
          //                     title="Another Assistance"
          //                   />
          //                 </div>
          //               )}
          //             <div className="mb-8" ref={messagesEndRef} />
          //           </div>
          //           <form
          //             onSubmit={submitHandler}
          //             className="absolute w-full pr-3 flex transition-fix bottom-0 border-t border-solid border-slate-100"
          //           >
          //             <input
          //               type="text"
          //               className="w-full text-sm py-4 rounded-bl-lg outline-none focus:outline-none px-4 transition-fix"
          //               placeholder="Type your message here"
          //               value={content}
          //               onChange={(e) => setcontent(e.target.value)}
          //               onKeyPress={(e) => checkTyping(e)}
          //             />
          //             <button
          //               type="submit"
          //               className="w-1/4 text-slate-600 flex items-center font-semibold"
          //             >
          //               <IoSend className="mx-auto" />
          //             </button>
          //           </form>
          //         </div>
          //       ) : (
          //         <div className="px-4 mt-6">
          //           {ticket?.type === "CUSTOMER_CALL" || callAssigned ? (
          //             <div>
          //               <div className="text-lg font-semibold text-center text-green-500 my-2">
          //                 Call Scheduled
          //               </div>
          //               <div className="text-xs text-center text-gray-500 my-2">
          //                 Wait for few minutes, your call is Scheduled, our
          //                 customer support executive will call you soon,{" "}
          //                 <p className="font-semibold">
          //                   You can safely close or go back.
          //                 </p>
          //               </div>
          //             </div>
          //           ) : (
          //             <>
          //               <div className="flex flex-col">
          //                 <label htmlFor="phoneNumberSelected" className="mb-2">
          //                   Mobile Number
          //                 </label>
          //                 <div className="flex justify-center items-center w-full relative">
          //                   <div className="absolute top-1/2 left-1 transform -translate-y-1/2">
          //                     <select
          //                       onChange={(e) =>
          //                         setphoneNumberCodeSelected(e.target.value)
          //                       }
          //                       value={phoneNumberCodeSelected}
          //                       className="text-xs bg-gray-50 text-gray-600 py-2 outline-none w-10"
          //                     >
          //                       <option value="+61">+61</option>
          //                       <option value="+64">+64</option>
          //                     </select>
          //                   </div>
          //                   <input
          //                     onChange={(e) =>
          //                       setphoneNumberSelected(e.target.value)
          //                     }
          //                     value={phoneNumberSelected}
          //                     name="phoneNumberSelected"
          //                     maxLength="10"
          //                     min="9"
          //                     className="w-full text-sm text-gray-700 bg-gray-50 pr-4 pl-[55px] py-3 outline-none border rounded-md"
          //                     placeholder="xxx-xxx-xxx"
          //                     type="Phone"
          //                   />
          //                 </div>
          //               </div>
          //               <button
          //                 onClick={createTicketHandler}
          //                 disabled={phoneNumberSelected.length !== 9}
          //                 className="flex items-center gap-2 pr-5 pl-2 py-2 rounded-lg text-white mt-8 bg-blue-500 hover:bg-blue-600"
          //               >
          //                 <AiFillPhone className="text-sm cursor-pointer" />
          //                 <p className="text-sm cursor-pointer">Schedule Call</p>
          //               </button>
          //             </>
          //           )}
          //         </div>
          //       )}
          //     </div>
          //   </>
          // ) : (
          //   <div className="flex items-center justify-center w-full h-full bg-white p-6">
          //     <div className="text-center">
          //       <div className="font-black text-slate-200  mb-4 text-4xl">
          //         SORRY.
          //       </div>
          //       <div className="text-zinc-600">
          //         Live Support Available 9-5 Mon-Friday
          //       </div>
          //       <div className="mt-2 text-zinc-500 text-xs">
          //         However, feel free to contact us via email{" "}
          //         <a
          //           className="underline text-blue-500"
          //           href="mailto: support@arktastic.com"
          //         >
          //           support@arktastic.com
          //         </a>
          //         , we will reply you soon as possible.
          //       </div>
          //     </div>
          //   </div>
          // )
        }

        <div className="flex items-center justify-center w-full h-full bg-white p-6">
          <div className="text-center">
            <div className="font-black text-slate-200  mb-4 text-4xl">
              SORRY.
            </div>
            <div className="text-zinc-600">
              Our chat system is temporarily unavailable. Apologies for the
              inconvenience
            </div>
            <div className="mt-2 text-zinc-500 text-sm">
              However, feel free to contact us via email{" "}
              <a
                className="underline text-blue-500"
                href="mailto: support@arktastic.com"
              >
                support@arktastic.com
              </a>
              , we will reply you soon as possible.
            </div>
          </div>
        </div>
      </div>

      {show && (
        <button
          className="fixed z-30 2xl:top-48 md:top-32 top-16 md:right-6 right-2 bg-zinc-100 shadow-lg text-zinc-600 px-3 py-3 rounded-full"
          type="submit"
          onClick={() => setshow(false)}
        >
          <AiOutlineDown className="text-xl" />
        </button>
      )}

      <button
        className="fixed z-20 bottom-20  md:right-5 right-3 mt-6 bg-zinc-100 shadow-lg text-zinc-600 p-3.5 rounded-full"
        type="submit"
        onClick={openTriggerHandler}
      >
        {chat.some(
          (msg) => msg.from !== emailSelected && msg.isSeen == false
        ) && (
          <span className="absolute animate-pulse bg-blue-500 top-0 right-0 w-2 h-2 rounded-full"></span>
        )}
        <HiInformationCircle className="text-xl" />
      </button>
    </>
  );
};

export default SupportBot;
