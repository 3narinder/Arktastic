import React, { useState } from "react";

import Main from "../components/joinus/Main";
import JoinFaq from "../components/joinus/JoinFaq";
import JoinForm from "../components/joinus/JoinForm";
import HowToJoin from "../components/joinus/HowToJoin";

const Tabs = () => {
  const [activeTab, setActiveTab] = useState(1);

  const handleTabClick = (tabNumber) => {
    setActiveTab(tabNumber);
    window.scrollTo(0, 0);
  };

  return (
    <div className="h-full  relative">
      <div className="mt-14 fixed top-0 left-0 w-full z-10 pt-10 pb-4 flex md:flex-wrap md:px-0 px-4  justify-center bg-white">
        <div
          className={`${
            activeTab === 1 ? "active" : ""
          } font-semibold tracking-wide text-zinc-600 text-lg hover:text-zinc-500 cursor-pointer`}
          onClick={() => handleTabClick(1)}
        >
          About us
        </div>
        <div
          className={`${
            activeTab === 2 ? "active" : ""
          } md:ml-12 ml-4 font-semibold tracking-wide text-zinc-600 text-lg hover:text-zinc-500 cursor-pointer`}
          onClick={() => handleTabClick(2)}
        >
          How to join?
        </div>
        <div
          className={`${
            activeTab === 3 ? "active" : ""
          } md:ml-12 ml-4 font-semibold tracking-wide text-zinc-600 text-lg  hover:text-zinc-500 cursor-pointer`}
          onClick={() => handleTabClick(3)}
        >
          FAQs
        </div>
        <div
          className={`${
            activeTab === 4 ? "active" : ""
          } md:ml-12 ml-4 font-semibold tracking-wide text-zinc-600 text-lg  hover:text-zinc-500 cursor-pointer`}
          onClick={() => handleTabClick(4)}
        >
          Join us
        </div>
      </div>
      <div className="">
        {activeTab === 1 && <Main setActiveTab={setActiveTab} />}
        {activeTab === 2 && <HowToJoin setActiveTab={setActiveTab} />}
        {activeTab === 3 && <JoinFaq />}

        {activeTab === 4 && <JoinForm />}
      </div>
    </div>
  );
};

export default Tabs;
