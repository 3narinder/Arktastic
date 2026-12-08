import { VscSettings } from "react-icons/vsc";
import { BiNotification, BiUser } from "react-icons/bi";
import { Link } from "react-router-dom";

// COMPONENTS
import Configurations from "./Configurations";
import Back from "../../reusable/Back/Back";

const Index = ({ page }) => {
  return (
    <div className="p-4">
      {page === "config" ? (
        <>
          <Back to="/admin/settings" />
          <Configurations />
        </>
      ) : page === "account" ? (
        <h2>Accounts</h2>
      ) : (
        <div className="flex">
          <div className="w-1/3">
            <Link to="/admin/settings?page=config">
              <div className="p-5 shadow bg-white flex rounded-md hover:shadow-md transition-shadow cursor-pointer mr-3">
                <div className="text-2xl mr-2 text-primary mt-2">
                  <VscSettings />
                </div>
                <div>
                  <h4>System Configuration</h4>
                  <p className="text-zinc-400">
                    In-built configurations to adjust parameters such as durations &amp; more.
                  </p>
                </div>
              </div>
            </Link>
          </div>
          <div className="w-1/3">
            <Link to="/admin/settings">
              <div className="p-5 shadow bg-white flex rounded-md hover:shadow-md transition-shadow cursor-pointer mr-3">
                <div className="text-2xl mr-2 text-primary mt-2">
                  <BiUser />
                </div>
                <div>
                  <h4>Account settings (coming soon)</h4>
                  <p className="text-zinc-400">
                    Manage your profile and see your contracts with company
                  </p>
                </div>
              </div>
            </Link>
          </div>

          <div className="w-1/3">
            <Link to="/admin/settings">
              <div className="p-5 shadow bg-white flex rounded-md hover:shadow-md transition-shadow cursor-pointer">
                <div className="text-2xl mr-2 text-primary mt-2">
                  <BiNotification />
                </div>
                <div>
                  <h4>Notifications (coming soon)</h4>
                  <p className="text-zinc-400">
                    Manage your notifications on the notification wall
                  </p>
                </div>
              </div>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default Index;
