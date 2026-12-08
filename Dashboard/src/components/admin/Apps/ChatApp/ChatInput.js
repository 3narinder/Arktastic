import React, { useState } from "react";
// import { Image } from "react-feather";

import { useDispatch, useSelector } from "react-redux";
import { sendMessage } from "../../../../redux/Chat/chatActions";
const ChatInput = () => {
  // hooks
  const dispatch = useDispatch();

  const chat = useSelector((state) => state.chat);
  const { conversation } = chat;

  // state
  const [content, setContent] = useState("");

  const onSubmitHandler = (e) => {
    e.preventDefault();
    dispatch(sendMessage(conversation, content));
    setContent("");
  };
  return (
    <div className="chat__footer">
      <form onSubmit={onSubmitHandler}>
        <div className="chat__footer--input">
          <input
            value={content}
            onChange={(e) => setContent(e.target.value)}
            type="text"
            placeholder="Type something and press enter"
          />
          <div className="chat__footer--img">
            <label for="file-input">{/* <Image size={12} /> */}</label>
            <input type="file" id="file-input" />
          </div>
        </div>
        <div className="chat__footer--send">
          <button type="submit" className="btn--primary">
            Send
          </button>
        </div>
      </form>
    </div>
  );
};

export default ChatInput;
