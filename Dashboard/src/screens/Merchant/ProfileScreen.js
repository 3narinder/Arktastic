import Profile from "../../components/Others/Profile/Profile";
import Back from "../../components/reusable/Back/Back";
import { useSelector } from "react-redux";

const ProfileScreen = () => {
  const userState = useSelector((state) => state.userState);
  const { userInfo, merchant } = userState;

  return (
    <main>
      <Back to="/" />
      <Profile userInfo={userInfo} merchant={merchant} />
    </main>
  );
};

export default ProfileScreen;
