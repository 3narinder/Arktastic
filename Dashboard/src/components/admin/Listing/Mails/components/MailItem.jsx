import moment from "moment";
import { AiOutlineCheck } from "react-icons/ai";

const MailItem = ({ el, onClick }) => {
  return (
    <div className="rounded-lg cursor-pointer bg-white  mb-4 px-6 py-5  group">
      <div className="flex justify-between">
        <div className="font-semibold text-zinc-800">
          <div>{el?.userName}</div>
          <div className="text-xs font-normal">{el?.mail?.to}</div>
        </div>
        <div className="text-xxs">Today 08:45 pm</div>
      </div>

      <div className="flex justify-between">
        <div className="mt-2 text-xs text-zinc-600">
          {el.isDelivered ? (
            <h5 className="text-xs font-solid font-semibold flex items-center">
              <span className="text-teal-600 flex items-center">
                Delivered
                <AiOutlineCheck className="ml-1" />
              </span>
              <span className="font-normal ml-1"> {moment(el?.deliveredAt).format("LLLL")}</span>
            </h5>
          ) : (
            <h5 className="flex items-center">
              <span className="text-yellow-600 flex items-center">Scheduled at</span>
              <span className="font-semibold ml-1">{moment(el?.scheduledAt).format("LLLL")}</span>
            </h5>
          )}
        </div>
        {!el.isDelivered && (
          <div className="group-hover:block hidden">
            <button
              onClick={() => onClick(el._id)}
              className="text-xxs text-blue-600 font-semibold"
            >
              Send Now
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default MailItem;
