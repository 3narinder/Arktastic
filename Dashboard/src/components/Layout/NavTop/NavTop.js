import { useContext, useEffect, useState, useCallback } from "react";
import isEmpty from "lodash/isEmpty";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../../redux/user/userActions";
import { RiMenu2Line, RiSearch2Fill } from "react-icons/ri";
import { SocketContext } from "../../../context/socket";

import {
  getNotifications,
  updateNotification,
} from "../../../redux/notifications/notificationsActions";

import NavtopProfile from "./components/NavtopProfile";
import NavtopNotifications from "./components/NavtopNotifications";
import { IoCreate } from "react-icons/io5";
import { BiFullscreen } from "react-icons/bi";
import Lookup from "../Lookup";

const NavTop = ({ setIsOpen, isOpen }) => {
  const dispatch = useDispatch();
  // const socket = socketIOClient(DASH_URI);
  const socket = useContext(SocketContext);

  const [activeClass, setactiveClass] = useState("");
  const [isLookup, setisLookup] = useState(false);

  const userState = useSelector((state) => state.userState);
  const { userInfo, userData } = userState;

  const notificationState = useSelector((state) => state.notificationState);
  const { notifications, updatedId } = notificationState;

  const handleLogout = () => {
    dispatch(logout());
  };
  useEffect(() => {
    if (!isEmpty(userInfo)) {
      // subscribe to socket events

      userInfo.role === "ROLE_MERCHANT" &&
        socket.on("newOrderProduct", (data) => {
          if (data == userInfo?.id) {
            dispatch(getNotifications(userInfo?.id));
          }
        });
      socket.on("updateOrderProduct", (data) => {
        console.log(data);
        dispatch(getNotifications(userInfo?.id));
      });
    }

    if (!isEmpty(userInfo)) {
      updatedId && dispatch(getNotifications(userInfo?.id));
      dispatch(getNotifications(userInfo?.id));
    }

    return () => {
      socket.off("newOrderProduct");
      socket.off("updateOrderProduct");
    };
  }, [updatedId]);

  const markNotification = (noti) => {
    noti.isSeen === false && dispatch(updateNotification(noti._id));
  };

  function requestFullScreen(element) {
    // Supports most browsers and their versions.
    var requestMethod =
      element.requestFullScreen ||
      element.webkitRequestFullScreen ||
      element.mozRequestFullScreen ||
      element.msRequestFullScreen;

    if (requestMethod) {
      // Native full screen.
      requestMethod.call(element);
    }
  }
  const fullScreenHandler = () => {
    var elem = document.body; // Make the body go full screen.
    if (!window.screenTop && !window.screenY) {
      document.exitFullscreen();
    } else {
      requestFullScreen(elem);
    }
  };

  return (
    <>
      <Lookup setisLookup={setisLookup} isLookup={isLookup} />
      <div className="fixed z-40 h-20 w-auto border-b border-solid border-slate-100 bg-white top-0 lg:left-20 left-0 right-0 flex justify-end items-center px-5">
        <div
          className="top-1/2 transform -translate-y-1/2 left-3 lg:hidden block absolute"
          onClick={() => setIsOpen(!isOpen)}
        >
          <RiMenu2Line />
        </div>

        <div className="relative flex items-center top-0.5">
          <div
            onClick={() => setactiveClass("")}
            className={`w-screen fixed h-screen bg-zinc-200 bg-opacity-40 top-0 left-0  ${
              activeClass ? "block" : "hidden"
            }`}
          ></div>
          <div className="mr-4" onClick={() => setisLookup(true)}>
            <RiSearch2Fill className="text-zinc-600 cursor-pointer hover:text-blue-500" size={24} />
          </div>
          <div onClick={() => fullScreenHandler()}>
            <BiFullscreen className="text-zinc-600 cursor-pointer hover:text-blue-500" size={20} />
          </div>
          {/* Notifications */}
          <NavtopNotifications markNotification={markNotification} notifications={notifications} />
          {/* Profile */}
          <NavtopProfile userInfo={userInfo} handleLogout={handleLogout} />
        </div>
      </div>
    </>
  );
};

export default NavTop;
