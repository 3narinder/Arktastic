import { AiFillCheckCircle, AiOutlineCheck, AiOutlineCheckCircle } from "react-icons/ai";

const OutMessage = ({ msg }) => {
  return (
    <div className="text-right py-1 relative">
      <div className="py-2 pl-5 pr-6 bg-blue-500 inline-block text-white text-sm rounded">
        {msg?.content}
        <div className="absolute bottom-4 right-1.5">
          {msg.isSeen ? <AiFillCheckCircle size={12} /> : <AiOutlineCheckCircle size={12} />}
        </div>
      </div>
    </div>
  );
};

export default OutMessage;
