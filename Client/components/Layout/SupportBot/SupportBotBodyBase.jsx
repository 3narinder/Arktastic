import { FaFacebookF, FaInstagram, FaWhatsapp } from "react-icons/fa";
import { AiFillMessage, AiFillPhone, AiFillWechat, AiOutlinePhone } from "react-icons/ai";
import { MdPhoneInTalk } from "react-icons/md";

const SupportBotBodyBase = ({ setselected }) => {
  return (
    <div className="md:py-4 py-8 transition-all duration-500">
      <div className="text-center border-b border-solid border-slate-100 md:pb-4 pb-10 pt-2">
        <div className="font-black text-zinc-200  mb-4 text-8xl">Hi.</div>
        <div className="font-bold text-zinc-500 text-lg">Welcome to Arktastic Helpdesk</div>
        <div className="text-zinc-500 text-sm mt-2">
          Talk to real experts in minutes to get best advice or assistance.
        </div>
      </div>

      <div className="mx-10 md:py-4 py-12">
        <div className="pb-4 text-center text-sm text-zinc-500">
          How do you wish to get started?
        </div>
        <div
          className="flex items-center justify-center mb-2 pr-5 pl-2 py-2.5 text-center w-full rounded-lg cursor-pointer text-white bg-teal-500 hover:bg-teal-600"
          onClick={() => setselected("CHAT")}
        >
          <AiFillMessage size={16} className="text-2xl cursor-pointer mr-2" />
          <p className="text-sm cursor-pointer">Chat with support</p>
        </div>

        <div
          className="flex items-center justify-center pr-5 pl-2 py-2.5 rounded-lg cursor-pointer text-zinc-600 bg-zinc-200 hover:bg-zinc-100"
          onClick={() => setselected("CALL")}
        >
          <AiFillPhone size={16} className="text-2xl text-inherit cursor-pointer mr-2" />
          <p className="text-sm cursor-pointer">Schedule Call</p>
        </div>
      </div>
    </div>
  );
};

export default SupportBotBodyBase;
