import { useEffect, useState } from "react";
// import * as Icon from "react-feather";
// import $ from "jquery";

// socket
// import socketIOClient from "socket.io-client";

// redux
import { useDispatch, useSelector } from "react-redux";
import { listChatUsers, getMessage } from "../../../../redux/Chat/chatActions";

import ChatBox from "./ChatBox";
import ChatInput from "./ChatInput";
import ChatProfile from "./ChatProfile";
// import { BACK_URI } from "../../../../config/keys";

const Chat = ({ userInfo }) => {
  // hooks
  const dispatch = useDispatch();

  const chat = useSelector((state) => state.chat);
  const { users, loading, messages, conversation } = chat;

  // state

  const [chosenUserId, setchosenUserId] = useState("");
  const [chosenUser, setchosenUser] = useState(null);
  const [clickUser, setclickUser] = useState("");

  useEffect(() => {
    // const socket = socketIOClient(BACK_URI);
    // if (!users) {
    //   dispatch(listChatUsers());
    // }
    // socket.on("newMessageSended", (data) => {
    //   setclickUser(chosenUser);
    // });
    if (clickUser) {
      selectContact("", clickUser, "no");
    }
    // $(".chat--menu").on("click", (e) => {
    //   $(".chat__list").addClass("active");
    // });
    // $(".chat--x").on("click", (e) => {
    //   $(".chat__list").removeClass("active");
    // });
    // $("#chat-profile").on("click", (e) => {
    //   $(".chat-profile").addClass("active");
    // });
    // $(".chat-profile--x").on("click", (e) => {
    //   $(".chat-profile").removeClass("active");
    // });
  }, [clickUser]);

  const selectContact = (e, user, no) => {
    // if (!no) {
    //   $(".chat-contact").removeClass("active");
    //   $(e.currentTarget).addClass("active");
    // }
    setchosenUserId(user._id);
    dispatch(getMessage(user._id));
    setchosenUser(user);
    setclickUser(user);
  };

  return (
    <div className="app chat">
      <ChatProfile userInfo={userInfo} />
      <div className="chat__list">
        <div className="chat__header">
          <div className="chat--me" id="chat-profile">
            <span>{userInfo?.firstName.slice(0, 1) + userInfo?.lastName.slice(0, 1)}</span>
          </div>
          <div className="chat__header--search">
            <span className="chat__header--search--icon">{/* <Icon.Search size={16} /> */}</span>
            <input type="text" placeholder="Search or start new chat" />
          </div>
          <span className="chat--x">{/* <Icon.X size={16} /> */}</span>
        </div>
        <div className="chat__listbody">
          <div className="chat--group">
            <h4>Chats</h4>
            {/* list starts */}
            <ul>
              {!loading &&
                users?.map((user) => (
                  <li
                    onClick={(e) => selectContact(e, user)}
                    className="chat-contact"
                    key={user._id}
                  >
                    <div className="chat--user">
                      <span>
                        {user.firstName.charAt(0)}
                        {user.lastName.charAt(0)}
                      </span>
                    </div>
                    <div className="chat-contact--body">
                      <h2>{user.firstName}</h2>
                      <p>Lorem ipsum dolor sit..</p>
                    </div>
                    <div className="chat-contact--time">08:45 PM</div>
                  </li>
                ))}
            </ul>
          </div>
        </div>
      </div>
      <div className="chat__chatbox">
        <div className="chat__header">
          <div className="chat__chatting-name">
            <span className="chat--menu">{/* <Icon.Menu size={16} /> */}</span>
            {chosenUser && (
              <div className="chat--me">
                <span>
                  {chosenUser.firstName.charAt(0)}
                  {chosenUser.lastName.charAt(0)}
                </span>
              </div>
            )}

            <div className="chat__chatting-name--username">
              {chosenUser && chosenUser.firstName}
            </div>
          </div>
          <div className="chat__chatting-name--options">
            {/* <Icon.MoreVertical size={16} /> */}
          </div>
        </div>
        <ChatBox messages={messages} coversation={conversation} userInfo={userInfo} />
        <ChatInput />
      </div>
    </div>
  );
};

export default Chat;
