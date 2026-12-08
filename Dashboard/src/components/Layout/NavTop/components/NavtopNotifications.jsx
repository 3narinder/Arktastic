import { GoBell } from "react-icons/go";
import { IoAlert } from "react-icons/io5";
import { Link } from "react-router-dom";
import CustomPopover from "../../../elements/Native/CustomPopover";
import moment from "moment";

const NavtopNotifications = ({ notifications, markNotification }) => {
  // const [selected, setselected] = useState("all");

  return (
    <CustomPopover
      name={
        <div className="flex items-center justify-center px-4 py-1">
          <div className="relative ">
            <GoBell className="text-zinc-600" size={20} />
            <span className="absolute top-0 animate-pulse -right-1 bg-secondary w-1.5 h-1.5 rounded-full"></span>
          </div>
        </div>
      }
      width="w-80"
    >
      <div>
        <div className="bg-secondary px-5 h-20 py-4 w-full relative">
          <div className="flex items-center justify-between">
            <div className="text-white font-semibold text-lg">Notifications</div>
            <div className="bg-white/10 px-4 text-sm py-0.5 text-white font-semibold rounded">
              4 New
            </div>
          </div>

          <div className="flex items-center absolute bottom-0">
            <div className="bg-white py-1 text-sm mr-2 px-4 rounded-tl-md cursor-pointer rounded-tr-md">
              All ({notifications?.length})
            </div>
            <div className="bg-secondary py-1 text-sm mr-2 px-4 text-zinc-300 cursor-pointer rounded-tl-md rounded-tr-md">
              Messages
            </div>
            <div className="bg-secondary py-1 text-sm mr-2 px-4 text-zinc-300 cursor-pointer rounded-tl-md rounded-tr-md">
              Tasks
            </div>
          </div>
        </div>
        {/* All */}
        <div className="p-4 overflow-y-auto max-h-96">
          {notifications?.map((notification) => (
            <Link
              target="_blank"
              to={`${
                notification?.subject === "Shipment Initiated"
                  ? `/admin/order/${notification?.itemId}`
                  : `/order/${notification?.itemId}`
              }`}
              key={notification._id}
            >
              <li
                onClick={() => markNotification(notification)}
                className={`item block flex items-center p-2 ${
                  notification.isSeen ? "bg-zinc-100" : "bg-white"
                }`}
              >
                <div className="text-primary mr-3 bg-primary/20 w-9 h-8 rounded-full flex items-center justify-center">
                  I
                </div>
                <div>
                  <div className="text-sm">{notification.subject}</div>
                  <div className="text-xs text-zinc-400">{notification.title}</div>
                  <div className="text-xs text-zinc-500">
                    {moment(notification?.createdAt).startOf("hour").fromNow()}
                  </div>
                </div>
              </li>
            </Link>
          ))}
        </div>
      </div>
    </CustomPopover>
  );
};

export default NavtopNotifications;
