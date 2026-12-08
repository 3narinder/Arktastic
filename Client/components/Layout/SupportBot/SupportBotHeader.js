import { IoIosArrowBack } from "react-icons/io";
const SupportBotHeader = ({ selected, online, name, resetHandler, resetCallHandler }) => {
  const closeChatHandler = () => {
    resetHandler();
  };
  return (
    <>
      {selected === "" ? (
        <div className="flex flex-col gap-3 items-center pt-4 pb-3 text-white bg-black px-6 rounded-t-lg transition-all duration-500">
          <p className=" font-bold tracking-wider text-sm uppercase">Arktastic Helpdesk</p>
        </div>
      ) : selected === "CHAT" ? (
        <div className="flex flex-row gap-4 items-center md:h-32 h-28 text-white bg-black px-6 rounded-t-lg transition-all duration-500 ">
          <div
            className="w-9 flex items-center justify-center h-8 bg-zinc-700 rounded-full"
            onClick={closeChatHandler}
          >
            <IoIosArrowBack className="text-lg cursor-pointer" />
          </div>
          <div className="flex items-center justify-between w-full">
            <div className="capitalize md:text-lg text-base flex items-center">
              {name ? (
                <>
                  {name}
                  {online ? (
                    <div className="bg-green-400 w-2 h-2 rounded-full ml-2" />
                  ) : (
                    <div className="bg-zinc-300 w-2 h-2 rounded-full ml-2" />
                  )}
                </>
              ) : (
                <>
                  We are Live
                  <div className="bg-green-400 w-2 h-2 rounded-full ml-2" />
                </>
              )}
            </div>

            {name === "Executive is Joining" ? (
              <div className="text-xs bg-zinc-800 py-2 px-6 rounded text-white">ETA: 2min</div>
            ) : (
              <div
                className="text-xs bg-zinc-800 py-2 px-6 rounded text-white cursor-pointer"
                onClick={closeChatHandler}
              >
                New Ticket
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="flex flex-row gap-4 items-center md:h-32 h-28 text-white bg-black px-6 rounded-t-lg transition-all duration-500 ">
          <IoIosArrowBack className="text-xl cursor-pointer" onClick={resetCallHandler} />
          <p className="capitalize text-xl">Want help with anything?</p>
        </div>
      )}
    </>
  );
};

export default SupportBotHeader;
