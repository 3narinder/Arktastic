import moment from "moment";
const NotificationCard = ({ notification }) => {
  return (
    <div className="mb-6 mx-2 shadow rounded-lg p-6">
      <h4 className="font-semibold text-zinc-700">{notification.title}</h4>
      <p className="text-zinc-500 mt-2">{notification.content}</p>
      <p className="text-zinc-400 mt-4 text-sm">
        {moment(notification?.createdAt).format("DD-MM-YYYY")}
      </p>
    </div>
  );
};

export default NotificationCard;
