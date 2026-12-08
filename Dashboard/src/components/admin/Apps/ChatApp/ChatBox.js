import React from "react";
import PerfectScrollbar from "react-perfect-scrollbar";
import Moment from "react-moment";

const ChatBox = ({ messages, userInfo }) => {
  return (
    <>
      <div className="chat-arena">
        <PerfectScrollbar component="ul">
          <ul>
            {messages &&
              messages.map((el, i) => (
                <>
                  {el.user !== userInfo.id && (
                    <li key={el._id} className="chat--incoming">
                      <span>{el.content}</span>
                    </li>
                  )}
                  {el.user === userInfo.id && (
                    <li key={el._id} className="chat--outgoing">
                      <span>{el.content}</span>
                      {/* <h5 className="chat--date">
                        <Moment format="HH:DD-MM-YYYY">{el.createdAt}</Moment>
                      </h5> */}
                    </li>
                  )}
                </>
              ))}
          </ul>
        </PerfectScrollbar>
      </div>
    </>
  );
};

export default ChatBox;
