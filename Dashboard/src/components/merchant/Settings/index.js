import React, { useState } from "react";
import { VscSettings } from "react-icons/vsc";
import { BiImage, BiLayer, BiNotification, BiUser } from "react-icons/bi";
import { Link } from "react-router-dom";

// COMPONENTS
import Preferences from "./Preferences/Preferences";
import Back from "../../reusable/Back/Back";
import Notifications from "./Notifications/Notifications";
import PluginSetting from "./Plugins/Plugins";
import ImageManager from "./ImageManager/ImageManager";

const Index = ({ page }) => {
  return (
    <div className="px-4">
      {page === "preferences" ? (
        <>
          <Back to="/merchant/settings" />
          <Preferences />
        </>
      ) : page === "notifications" ? (
        <>
          <Back to="/merchant/settings" />
          <Notifications />
        </>
      ) : page === "plugins" ? (
        <>
          <Back to="/merchant/settings" />
          <PluginSetting />
        </>
      ) : page === "manager" ? (
        <>
          <Back to="/merchant/settings" />
          <ImageManager />
        </>
      ) : (
        <>
          <div className="flex mb-5">
            <div className="w-1/3">
              <Link to="/merchant/settings?page=preferences">
                <div className="p-5 shadow flex rounded-md hover:shadow-md transition-shadow cursor-pointer mr-3">
                  <div className="text-2xl mr-2 text-primary mt-2">
                    <VscSettings />
                  </div>
                  <div>
                    <h4>Preferences</h4>
                    <p className="text-zinc-400">
                      Change options as you like for your personal preferences
                    </p>
                  </div>
                </div>
              </Link>
            </div>
            <div className="w-1/3">
              <Link to="/merchant/settings?page=preferences">
                <div className="p-5 shadow flex rounded-md hover:shadow-md transition-shadow cursor-pointer mr-3">
                  <div className="text-2xl mr-2 text-primary mt-2">
                    <BiUser />
                  </div>
                  <div>
                    <h4>Account settings</h4>
                    <p className="text-zinc-400">
                      Manage your profile and see your contracts with company
                    </p>
                  </div>
                </div>
              </Link>
            </div>
            <div className="w-1/3">
              <Link to="/merchant/settings?page=notifications">
                <div className="p-5 shadow flex rounded-md hover:shadow-md transition-shadow cursor-pointer">
                  <div className="text-2xl mr-2 text-primary mt-2">
                    <BiNotification />
                  </div>
                  <div>
                    <h4>Notifications</h4>
                    <p className="text-zinc-400">
                      Manage your notifications on the notification wall you can also see previous
                      notifications.
                    </p>
                  </div>
                </div>
              </Link>
            </div>
          </div>
          <div className="flex">
            <div className="w-1/3">
              <Link to="/merchant/settings?page=manager">
                <div className="p-5 shadow flex rounded-md hover:shadow-md transition-shadow cursor-pointer mr-3">
                  <div className="text-2xl mr-2 text-primary mt-2">
                    <BiImage />
                  </div>
                  <div>
                    <h4>Image Manager</h4>
                    <p className="text-zinc-400">
                      Upload &amp; Manage your images to use with your products
                    </p>
                  </div>
                </div>
              </Link>
            </div>
            <div className="w-1/3">
              <Link to="/merchant/settings?page=plugins">
                <div className="p-5 shadow flex rounded-md hover:shadow-md transition-shadow cursor-pointer mr-3">
                  <div className="text-2xl mr-2 text-primary mt-2">
                    <BiLayer />
                  </div>
                  <div>
                    <h4>Plugins</h4>
                    <p className="text-zinc-400">
                      Plugins you can use to add or set default settings for them.
                    </p>
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Index;
