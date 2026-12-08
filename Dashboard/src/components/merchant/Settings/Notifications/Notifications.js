import React from "react";
import NotificationCard from "../../../reusable/NotificationComponents/NotificationCard";
import NotificationDraw from "../../../reusable/NotificationComponents/NotificationDraw";

const Notifications = () => {
  return (
    <div className="flex pb-12">
      <div className="py-2 w-1/6">
        <NotificationDraw />
      </div>
      <div className="px-4 py-2 w-5/6">
        {[
          {
            subject: "Order is Placed",
            title: "Order is placed by Vipanpreet for ProductName",
            isSeen: false,
            content:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
            createdAt: "2021-05-18T07:35:22.059+00:00",
          },
          {
            subject: "Order is Accepted",
            title: "Your order #34923043 has been accepted",
            isSeen: false,
            content:
              "Enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
            createdAt: "2021-05-12T07:35:22.059+00:00",
          },
          {
            subject: "Order is Accepted",
            title: "Your order #34923043 has been accepted",
            isSeen: true,
            content:
              "Enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
            createdAt: "2021-05-11T07:35:22.059+00:00",
          },

          {
            subject: "Order is Accepted",
            title: "Your order #34923043 has been accepted",
            isSeen: true,
            content:
              "Enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
            createdAt: "2021-05-11T07:35:22.059+00:00",
          },
          {
            subject: "Order is Accepted",
            title: "Your order #34923043 has been accepted",
            isSeen: true,
            content:
              "Enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
            createdAt: "2021-05-10T07:35:22.059+00:00",
          },
          {
            subject: "Order is Accepted",
            title: "Your order #34923043 has been accepted",
            isSeen: true,
            content:
              "Enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
            createdAt: "2021-05-09T07:35:22.059+00:00",
          },
        ].map((notification) => (
          <NotificationCard notification={notification} />
        ))}
        <div className="px-2">
          <button className="btn--simple">Load previous</button>
        </div>
      </div>
    </div>
  );
};

export default Notifications;
