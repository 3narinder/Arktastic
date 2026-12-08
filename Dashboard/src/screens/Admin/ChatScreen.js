import React from "react";
import { useSelector } from "react-redux";
import Chat from "../../components/admin/Apps/ChatApp/Chat";
const ChatScreen = () => {
  const userState = useSelector((state) => state.userState);
  const { userInfo } = userState;
  return (
    <>
      <Chat userInfo={userInfo} />
    </>
  );
};

export default ChatScreen;
