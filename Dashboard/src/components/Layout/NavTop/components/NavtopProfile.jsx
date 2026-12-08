import CustomPopover from "../../../elements/Native/CustomPopover";
import { FaUserAlt } from "react-icons/fa";

const NavtopProfile = ({ userInfo, handleLogout }) => {
  return (
    <CustomPopover
      name={
        <div className="bg-zinc-50 rounded px-4 py-1 h-full overflow-hidden flex items-center">
          <div className="bg-primary flex items-center justify-center rounded-full w-7 h-7 mr-2 text-white">
            {userInfo?.firstName?.slice(0, 1)}
          </div>
          <div>
            <div className="capitalize text-sm text-zinc-800 text-left">{userInfo?.firstName}</div>
            <div className="text-zinc-500 text-left text-xs">Admin</div>
          </div>
        </div>
      }
      width="w-auto"
    >
      <div>
        <div className="flex items-center relative p-5">
          <div className="w-10 h-10 rounded-lg overflow-hidden flex items-center justify-center">
            <FaUserAlt size={18} className="text-zinc-400" />
          </div>
          <div className="ml-4">
            <h3 className="text-zinc-800 font-semibold">{userInfo?.firstName}</h3>
            <p className="text-xs text-zinc-600">{userInfo?.email}</p>
          </div>
        </div>
        <hr />
        {/* Menu */}
        <div className="p-4">
          <li className="item">My Profile</li>
          <li className="item flex items-center ">
            <span>Notifications</span>{" "}
            <span className="bg-indigo-100 ml-4 text-indigo-800 px-2 rounded text-xxs">3</span>
          </li>
          <li className="item">Tasks</li>
          <li className="item">Calender</li>
        </div>
        <hr />
        <div className="pt-4 pb-6 px-4">
          {/* <li className="item">Language</li> */}
          <li className="item">Account settings</li>
          <li className="item" onClick={handleLogout}>
            Sign out
          </li>
        </div>
      </div>
    </CustomPopover>
  );
};

export default NavtopProfile;
