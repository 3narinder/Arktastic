import {
  AiOutlineCheck,
  AiOutlineDown,
  AiOutlineLoading,
  AiOutlineMail,
  AiOutlineMessage,
  AiOutlineSend,
} from "react-icons/ai";
import { forwardRef, useState } from "react";
import { IoCheckmarkDone, IoCheckmarkOutline } from "react-icons/io5";
import moment from "moment";
import ChatLoader from "../admin/Listing/CustomerSupport/components/ChatLoader";
const parse = require("html-react-parser");

const InMessage = ({ name, source, chatItem }) => {
  return (
    <div className="px-6 py-3 my-2 bg-zinc-100 rounded-lg inline-block w-10/12 relative">
      <div className="flex items-center">
        <span className="font-semibold text-sm text-zinc-800">{name}</span>{" "}
        <span className="text-zinc-400 ml-4 text-xs">Via {source}</span>
      </div>
      <div className="text-zinc-600 text-sm">{chatItem.content}</div>
      <div className="absolute bottom-1 right-2 flex items-center">
        <div className="text-zinc-400 mr-2 text-xs font-semibold">
          {moment(chatItem.createdAt).fromNow()}
        </div>
        <IoCheckmarkOutline className=" text-zinc-400" />
      </div>
    </div>
  );
};
const OutMessage = ({ chatItem }) => {
  return (
    <div className="text-right mt-3 mb-8 relative">
      <div className="px-6 py-3 bg-indigo-500 rounded-lg inline-block">
        <div className="text-white text-left text-sm">{chatItem.content}</div>
      </div>
      <div className="absolute -bottom-5 right-0 flex items-center">
        {chatItem?.isSeen ? (
          <IoCheckmarkDone className=" text-zinc-400" />
        ) : (
          <IoCheckmarkOutline className=" text-zinc-400" />
        )}
        <div className="text-zinc-400 mr-2 text-xs font-semibold">
          {moment(chatItem.createdAt).fromNow()}
        </div>
      </div>
    </div>
  );
};

const ChatBox = forwardRef(
  (
    {
      name,
      assignTo,
      chat,
      submitHandler,
      setcontent,
      content,
      onKeyPress,
      typing,
      online,
      enable,
      inputType,
      setinputType,
      closureEmailFlag,
      sendTranscriptHandler,
      loading,
      userInfo,
    },
    ref
  ) => {
    const [floating, setfloating] = useState(false);
    const { ref1, ref2 } = ref;
    // TODO -  make it reusable for all type of customers
    // TODO - make suggestions

    const suggestionHandler = (val) => {
      if (val === "hi") {
        setcontent(`Hi I am ${userInfo?.firstName} and I will be assisting you today.`);
      } else if (val === "bye1") {
        setcontent(
          "Since we haven’t heard from you in a while we won’t be able to hold this chat anymore."
        );
      } else if (val === "bye2") {
        setcontent(
          "Thank you for choosing Arktastic. Do let us know in case of any other help. Have a good day!"
        );
      }
    };

    return (
      <>
        {floating && (
          <div className="w-full h-full flex items-center justify-center">
            <div>Chat is in Floating Mode</div>
          </div>
        )}
        <div
          className={`${
            floating ? "fixed bottom-4 right-4 z-[990] bg-white w-96 shadow" : "w-full relative"
          }`}
        >
          {/* Top Header */}
          <div className="border-b bg-zinc-100 flex items-center justify-between px-5">
            <div className="py-3 text-zinc-700 font-semibold flex items-center">
              Chatting With {name}
              {online ? (
                <div className="bg-green-400 w-2 h-2 rounded-full ml-2" />
              ) : (
                <div className="bg-zinc-300 w-2 h-2 rounded-full ml-2" />
              )}
            </div>
            <AiOutlineDown
              onClick={() => setfloating(!floating)}
              size={16}
              className="text-zinc-600 cursor-pointer"
            />
          </div>

          <div className="overflow-y-auto p-5 max-h-[454px] min-h-[454px] block">
            {chat?.map((chatItem) =>
              chatItem.from?.toLowerCase() === assignTo?.email ||
              chatItem.from?.toLowerCase() === "BOT" ? (
                <>
                  <OutMessage chatItem={chatItem} />
                </>
              ) : (
                <div
                  key={chatItem._id}
                  className="px-6 py-3 my-2 bg-zinc-100 rounded-lg inline-block w-10/12 relative"
                >
                  <div>
                    <div className="flex items-center">
                      <span className="font-semibold text-sm text-zinc-800">{name}</span>{" "}
                      <span className="text-zinc-400 ml-4 text-xs">Via {chatItem?.source}</span>
                    </div>
                    <div id={chatItem._id} ref={ref2} className="text-zinc-600 text-sm">
                      {chatItem.content}
                    </div>
                    <div className="absolute bottom-1 right-2 flex items-center">
                      <div className="text-zinc-400 mr-2 text-xs font-semibold">
                        {moment(chatItem.createdAt).fromNow()}
                      </div>
                    </div>
                  </div>
                  {chatItem?.source == "EMAIL" && (
                    <div className="mt-2 bg-teal-50">
                      <div id={chatItem._id} ref={ref2} className="text-sm">
                        {chatItem?.htmlContent && parse(chatItem?.htmlContent)}
                      </div>
                    </div>
                  )}
                </div>
              )
            )}
            {typing && (
              <div className="w-full">
                <ChatLoader />
              </div>
            )}
            <div className="pb-10" ref={ref1} />
          </div>
          {enable ? (
            <div className="p-4 w-full">
              <form onSubmit={(e) => e.preventDefault()}>
                <div>
                  <div className="px-2 py-2 w-full border-t border-l border-r border-solid border-gray-200 rounded">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        {inputType === "EMAIL" ? (
                          <div
                            onClick={() => setinputType("CHAT")}
                            className="flex items-center cursor-pointer"
                          >
                            <AiOutlineMessage size={14} className="text-zinc-500 mr-2" />
                            <div className="mr-2 text-zinc-500 text-sm">Reply Via Chat</div>
                            <AiOutlineDown size={12} className="text-zinc-400" />
                          </div>
                        ) : (
                          <div
                            onClick={() => setinputType("EMAIL")}
                            className="flex items-center cursor-pointer"
                          >
                            <AiOutlineMail size={14} className="text-zinc-500 mr-2" />
                            <div className="mr-2 text-zinc-500 text-sm">Reply Via Mail</div>
                            <AiOutlineDown size={12} className="text-zinc-400" />
                          </div>
                        )}
                        <div className="flex items-center flex-wrap ml-2">
                          <div
                            onClick={() => suggestionHandler("hi")}
                            className="border cursor-pointer border-solid mb-0.5 border-slate-200 hover:border-blue-400 mr-1 rounded px-2 py-0.5 text-xs text-zinc-500"
                          >
                            Hi
                          </div>
                          <div
                            onClick={() => suggestionHandler("bye1")}
                            className="border cursor-pointer border-solid mb-0.5 border-slate-200 hover:border-blue-400 mr-1 rounded px-2 py-0.5 text-xs text-zinc-500"
                          >
                            Bye1
                          </div>
                          <div
                            onClick={() => suggestionHandler("bye2")}
                            className="border cursor-pointer border-solid mb-0.5 border-slate-200 hover:border-blue-400 mr-1 rounded px-2 py-0.5 text-xs text-zinc-500"
                          >
                            Bye2
                          </div>
                        </div>
                      </div>

                      <div
                        onClick={sendTranscriptHandler}
                        className={`border flex items-center justify-center py-2 px-4 border-solid border-gray-200 ${
                          closureEmailFlag || loading
                            ? "bg-zinc-100 pointer-events-none"
                            : "bg-white cursor-pointer"
                        } rounded text-xs text-zinc-600 `}
                      >
                        {loading ? (
                          <AiOutlineLoading className="animate-spin" />
                        ) : (
                          <div className="flex items-center">
                            {closureEmailFlag && <AiOutlineCheck className="text-green-500 mr-1" />}
                            <span>Transcript</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="relative">
                    {inputType === "CHAT" ? (
                      <div className="flex items-center">
                        <textarea
                          placeholder="Type to reply"
                          onChange={(e) => setcontent(e.target.value)}
                          value={content}
                          className="w-full px-6 py-2.5 border border-solid text-sm border-slate-200 active:outline-none focus:outline-none"
                          onKeyPress={onKeyPress}
                        />
                        <AiOutlineSend
                          className="ml-1 text-primary cursor-pointer"
                          onClick={submitHandler}
                        />
                      </div>
                    ) : (
                      <div className="flex items-center">
                        <textarea
                          placeholder="Type mail body"
                          onChange={(e) => setcontent(e.target.value)}
                          value={content}
                          rows={5}
                          className="w-full px-6 py-2.5 border border-solid text-sm border-slate-200 active:outline-none focus:outline-none"
                          onKeyPress={onKeyPress}
                        />
                        <AiOutlineSend
                          className="ml-1 text-primary cursor-pointer"
                          onClick={submitHandler}
                        />
                      </div>
                    )}
                  </div>
                </div>
              </form>
            </div>
          ) : (
            <div className="px-4 py-9 bg-zinc-50 text-center text-sm w-full">
              Not Allowed / Ticket not Assigned
            </div>
          )}
        </div>
      </>
    );
  }
);

export default ChatBox;
