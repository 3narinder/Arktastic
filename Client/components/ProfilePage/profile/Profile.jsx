import withAuth from "../../../helpers/withAuth";

import { useEffect, useState } from "react";

import { getProfile, deleteItemWishlist, getOrder } from "../../../redux/profile/profile.actions";
import { saveStoreState } from "../../../redux/storeSelect/storeSelect.actions";

import { changePassword, logout, updateNumber } from "../../../redux/auth/auth.actions";

import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/router";
import { AiOutlineCloseSquare } from "react-icons/ai";
// import "animate.css";

import ProfileAddress from "../profile-address/ProfileAddress.component";
import ProfileOrders from "../profile-orders/ProfileOrders.component";
import ProfileWishlist from "../profile-wishlist/ProfileWishlist.component";
import ProfileDashboard from "../profile-dashboard/ProfileDashboard.component";

const Profile = () => {
  const dispatch = useDispatch();

  // states
  const [settingsName, setsettingsName] = useState("My account");
  const [isOpen, setisOpen] = useState(false);

  // password change state
  const [oldPass, setoldPass] = useState("");
  const [newPass, setnewPass] = useState("");
  const [confirmPass, setconfirmPass] = useState("");
  const [passerror, setpasserror] = useState("");

  const auth = useSelector((state) => state.auth);
  const { customerInfo, error, phoneMessage } = auth;

  const profileState = useSelector((state) => state.profileState);
  const { profile, orders, loading: getLoading, messageWishlist } = profileState;

  const router = useRouter();
  var { settings, succeeded, order, newaccount, firsttime, prompt } = router.query;

  const urlHandler = (uri, num) => {
    let sname = "";
    if (uri === "") {
      sname = "my account";
    } else {
      sname = uri;
    }
    setsettingsName(sname);
    router.push({
      url: "/profile",
      query: {
        settings: `${uri}`,
      },
    });
  };

  useEffect(() => {
    if (settings === "orders") {
      dispatch(getOrder());
    }
    if (firsttime) {
      dispatch(
        saveStoreState({
          storeType: "lifestyle",
        })
      );
    }
    if (messageWishlist) {
      dispatch(getProfile());
    }

    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [messageWishlist, settings]);

  const handleRemoveBtn = (id) => {
    dispatch(deleteItemWishlist(id));
  };

  const handleLogoutBtn = () => {
    dispatch(logout());
  };
  const handleChangePasword = (e) => {
    e.preventDefault();
    if (newPass != confirmPass) {
      return setpasserror("Password doesnt match");
    }
    setpasserror("");
    dispatch(changePassword(oldPass, newPass));
  };

  return (
    <div className="md:p-20">
      <div className="profile  flex" style={{ minHeight: "100vh" }}>
        {newaccount ? null : (
          <div
            className={`px-8 pt-36 md:w-64 absolute z-50 md:z-0 bg-white ${
              isOpen ? "w-72  left-0 shadow-2xl" : "w-0 -left-40"
            }
             h-full md:mt-3 md:p-0 md:static`}
            // id="profile-menu"
          >
            <AiOutlineCloseSquare
              size={30}
              className="absolute top-6 right-5 md:hidden text-zinc-600 cursor-pointer"
              onClick={() => setisOpen(false)}
            />
            <h1 className="font-medium uppercase mb-6">{settingsName}</h1>

            <ul className="child-mb-3" onClick={() => setisOpen(false)}>
              <li
                className={`  cursor-pointer ${settings === "" ? "font-medium" : "font-light"}`}
                onClick={() => urlHandler("", 0)}
              >
                Dashboard
              </li>
              <li
                onClick={() => urlHandler("address", 1)}
                className={`  cursor-pointer ${
                  settings === "address" ? "font-medium" : "font-light"
                }`}
              >
                Address
              </li>
              <li
                onClick={() => urlHandler("wishlist", 2)}
                className={`  cursor-pointer ${
                  settings === "wishlist" ? "font-medium" : "font-light"
                }`}
              >
                Wishlist
              </li>
              <li
                onClick={() => urlHandler("orders", 3)}
                className={`  cursor-pointer ${
                  settings === "orders" ? "font-medium" : "font-light"
                }`}
              >
                Orders
              </li>
              {/* <li
                onClick={() => urlHandler("downloads", 4)}
                className={`profile-menu--item cursor-pointer ${settings === "downloads" && "font-medium"}`}
              >
                Downloads
              </li> */}
              <li
                onClick={() => urlHandler("account details", 5)}
                className={` cursor-pointer ${
                  settings === "account details" ? "font-medium" : "font-light"
                }`}
              >
                Account details
              </li>
              <li onClick={handleLogoutBtn} className="text-red-400 cursor-pointer">
                Logout
              </li>
            </ul>
          </div>
        )}
        <div className="profile-wrapper w-full p-5">
          <div
            className="md:hidden ml-auto w-16 cursor-pointer text-center rounded-md bg-blue-200 text-blue-600"
            // onClick={isOpen ? profileMenuClose : profileMenuOpen}
            onClick={() => setisOpen(true)}
          >
            Menu
          </div>

          <ProfileDashboard
            settings={settings}
            urlHandler={urlHandler}
            customerInfo={customerInfo}
            handleLogoutBtn={handleLogoutBtn}
          />

          <ProfileWishlist
            settings={settings}
            profile={profile}
            getLoading={getLoading}
            handleRemoveBtn={handleRemoveBtn}
          />

          <ProfileOrders
            settings={settings}
            succeeded={succeeded}
            getLoading={getLoading}
            customerInfo={customerInfo}
            orders={orders}
          />

          <ProfileAddress settings={settings} profile={profile} />

          {settings === "account details" && (
            <div className="profile-security">
              <div className="mt-3">
                <div className="capitalize text-lg my-4 tracking-wider">Account details</div>
                <hr className="my-4" />
              </div>

              {/* {prompt === "phone" && (
                <div>Please add your phone number to login with OTP.</div>
              )}
              <div className="title mt-4 mb-3">Your Phone number</div>
              {phoneMessage && (
                <div className="text-green-500">{phoneMessage}</div>
              )} */}
              {/* <form onSubmit={(e) => numberChangeHandler(e)}>
                <label className="form-label" htmlFor="phoneNumber">
                  Phone number (To Login):
                </label>
                <div className="form-relative">
                  <p className="form-absolute">+61</p>
                  <input
                    type="number"
                    minLength={10}
                    maxLength={11}
                    onChange={(e) => setphoneNumber(e.target.value)}
                    className="form-input"
                    defaultValue={customerInfo?.phoneNumber}
                  />
                </div>
                <input
                  type="number"
                  minLength={10}
                  maxLength={11}
                  onChange={(e) => setphoneNumber(e.target.value)}
                  className="form-input"
                  defaultValue={customerInfo?.phoneNumber}
                />
                <button type="submit" className="btn btn--font mt-2 mb-4">
                  Save PhoneNumber
                </button>
              </form> */}

              <div className="font-light text-md my-5">Change Password</div>
              <form onSubmit={handleChangePasword}>
                <div className="form-group">
                  <label className="form-label" htmlFor="password">
                    Current Password:
                  </label>
                  <input
                    type="text"
                    onChange={(e) => setoldPass(e.target.value)}
                    className="form-input"
                    required
                  />
                </div>
                <div className="form-group pt-3">
                  <label className="form-label" htmlFor="password">
                    New Password:
                  </label>
                  <input
                    type="text"
                    onChange={(e) => setnewPass(e.target.value)}
                    className="form-input"
                    pattern="^\S+$"
                    title="password should not contain blankspace"
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="password">
                    Confirm Password:
                  </label>
                  <input
                    type="text"
                    onChange={(e) => setconfirmPass(e.target.value)}
                    className="form-input"
                    pattern="^\S+$"
                    title="password should not contain blankspace"
                    required
                  />
                </div>
                <p className="__600 text-font-l text-upper">{passerror && passerror}</p>
                <p className="__600 text-font-l text-upper">{error}</p>
                <div className="my-6">
                  <button type="submit" className="btn btn--primary">
                    Change Password
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
export default withAuth(Profile);
