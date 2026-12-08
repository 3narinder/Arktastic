import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
// import $ from "jquery";
import { changePassword } from "../../../redux/user/userActions";
import { SimpleInputField } from "../../reusable/InputField/InputField";
const Profile = ({ userInfo, userData }) => {
  const dispatch = useDispatch();

  const userState = useSelector((state) => state.userState);
  const { message } = userState;

  const [currentPassword, setcurrentPassword] = useState("");
  const [newPassword, setnewPassword] = useState("");
  const [confirmPassword, setconfirmPassword] = useState("");
  const [passerror, setpasserror] = useState("");

  useEffect(() => {
    // $(".profile--tab").on("click", (e) => {
    //   let tab = e.currentTarget.getAttribute("data-tab");
    //   $(e.target).addClass("active").siblings().removeClass("active");
    //   let bodyPanel = $(".profile__body").eq(tab);
    //   bodyPanel.addClass("active").siblings().removeClass("active");
    // });
  }, []);
  const onSubmitHandler = () => {
    if (newPassword !== confirmPassword) {
      setpasserror("Your new Password doesn`t matches");
    } else {
      dispatch(changePassword(currentPassword, newPassword));
    }
  };

  return (
    <section className="profile">
      <div className="my-2">
        <div className="text-xl">Profile</div>

        <div className="mb-3 mt-2 flex flex-col lg:flex-row">
          <div className="w-full mr-1">
            <SimpleInputField
              label="Email"
              placeholder="ex: johndoe@gmail.com"
              value={userInfo.email}
              disabled={true}
            />
          </div>
          <div className="w-full ml-1">
            <SimpleInputField
              label="Name"
              placeholder="ex: john"
              value={userInfo?.firstName}
              disabled={true}
            />
          </div>
        </div>
      </div>

      <div className="text-xl mb-2">Security</div>
      <div className="w-full">
        <SimpleInputField
          name="currentPassword"
          label="Current Password"
          type="password"
          value={currentPassword}
          onChange={(e) => setcurrentPassword(e.target.value)}
        />
        <SimpleInputField
          name="newPassword"
          label="New Password"
          type="password"
          value={newPassword}
          onChange={(e) => setnewPassword(e.target.value)}
        />
        <SimpleInputField
          name="confirmPassword"
          label="Confirm Password"
          type="password"
          value={confirmPassword}
          onChange={(e) => setconfirmPassword(e.target.value)}
        />
        <button onClick={onSubmitHandler} className="btn--primary">
          Save Changes
        </button>
        <div className="text-red-400">{passerror}</div>
        <div className="w-full">{message}</div>
      </div>
    </section>
  );
};

export default Profile;
