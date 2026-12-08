import React from "react";

const _offline = () => {
  return (
    <div className="w-full h-screen flex items-center justify-center">
      <div className="text-center">
        <div className="text-2xl tracking-wider">You are offline</div>
        <p className="text-zinc-500 mt-2 tracking-wider font-serif">
          Please check your network &amp; try again.
        </p>
      </div>
    </div>
  );
};

export default _offline;
