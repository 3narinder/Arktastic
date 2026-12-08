import React from "react";

const InMessage = ({ msg }) => {
  return (
    <div className="text-left py-1">
      <p className="py-2 px-5 text-sm bg-zinc-100 inline-block rounded-lg">{msg?.content}</p>
    </div>
  );
};

export default InMessage;
