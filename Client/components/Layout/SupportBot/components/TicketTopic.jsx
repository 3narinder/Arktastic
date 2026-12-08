import React from "react";

const TicketTopic = ({ createTicketHandler, title }) => {
  return (
    <div
      onClick={() => createTicketHandler(title)}
      className="px-5 py-2 rounded-lg mr-2 mb-2 bg-indigo-500 hover:bg-indigo-400 transition-all text-sm text-white cursor-pointer"
    >
      {title}
    </div>
  );
};

export default TicketTopic;
