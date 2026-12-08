import { useEffect, useContext } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Loader from "../../../Layout/Loader";

import { adminStatus, getAllSupports } from "../../../../redux/Support/supportActions";
import { SocketContext } from "../../../../context/socket";
import SoundPlay from "../../../reusable/SoundPlay/SoundPlay";
import TicketItem from "./components/TicketItem";
import { BiPlus, BiSearch } from "react-icons/bi";
const CustomerSupport = () => {
  const dispatch = useDispatch();
  const socket = useContext(SocketContext);

  useEffect(() => {
    dispatch(getAllSupports());
    socket.on("createdTicket", (data) => {
      SoundPlay();
      dispatch(getAllSupports());
    });
    socket.on("assignedCustomerAnnounce", (data) => {
      dispatch(getAllSupports());
    });
  }, []);

  const supportState = useSelector((state) => state.supportState);
  const { tickets, loading, total } = supportState;

  // console.log(supports);

  const userState = useSelector((state) => state.userState);
  const { userData, userInfo } = userState;

  const statusChangeHandler = (avail) => {
    let body = {};
    if (avail === "call") {
      body["callAvailability"] = true;
    } else if (avail === "noCall") {
      body["callAvailability"] = false;
    } else if (avail === "chat") {
      body["chatAvailability"] = true;
    } else if (avail === "noChat") {
      body["chatAvailability"] = false;
    }

    dispatch(adminStatus(userData._id, body));
  };

  return (
    <>
      {loading ? (
        <div className="relative h-screen w-full bg-white">
          <Loader />
        </div>
      ) : (
        <div className=" md:px-12 px-1 pt-4">
          <div className="flex items-center justify-between">
            <div>
              <Link to="/ticket/create">
                <button className="btn--primary">
                  <BiPlus className="mr-1" /> New Ticket
                </button>
              </Link>
            </div>
            <div className="flex items-center">
              <button
                onClick={() => statusChangeHandler(userData?.callAvailability ? "noCall" : "call")}
                className={`mr-2 tracking-wide ${
                  userData?.callAvailability ? "btn--green" : "btn--simple"
                }`}
              >
                {userData?.callAvailability ? "Available for Call" : "Unavailable for call"}
              </button>
              <button
                onClick={() => statusChangeHandler(userData?.chatAvailability ? "noChat" : "chat")}
                className={` tracking-wide ${
                  userData?.chatAvailability ? "btn--green" : "btn--simple"
                }`}
              >
                {userData?.chatAvailability ? "Available for chat" : "Unavailable for chat"}
              </button>
            </div>
          </div>
          <div className="mt-4">
            {tickets?.map((ticket) => (
              <Link
                key={ticket._id}
                to={ticket.phoneNumber ? "#" : `/customer-support/${ticket._id}`}
              >
                <TicketItem ticket={ticket} email={userInfo.email} />
              </Link>
            ))}
          </div>
        </div>
      )}
    </>
  );
};

export default CustomerSupport;
