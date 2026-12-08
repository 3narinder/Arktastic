import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import AlertMsg from "../../Layout/AlertMsg/AlertMsg";
import { reset } from "../../../redux/user/userActions";
import { useDispatch, useSelector } from "react-redux";
import Loader from "../../Layout/Loader";
import { SimpleInputField } from "../../reusable/InputField/InputField";
import { useNavigate } from "react-router";
import { AiOutlineEye } from "react-icons/ai";
// todo - add categorylist action call

const Reset = () => {
  const params = useParams();
  const { token } = params;

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [password, setPassword] = useState("");
  const [cpassword, setCpassword] = useState("");
  const [showPass, setshowPass] = useState(false);

  const userState = useSelector((state) => state.userState);
  const { loading, error, message } = userState;

  useEffect(() => {
    if (message) {
      navigate("/login");
    }
  }, [message]);
  const submitHandler = (e) => {
    e.preventDefault();
    dispatch(reset(token, password));
  };

  return (
    <div
      className="w-screen relative h-screen -top-4 bg-gradient-to-r from-green-400 to-blue-500 flex justify-center items-center"
      style={{ zIndex: 9999 }}
    >
      {loading && <Loader />}
      <div className="lg:w-5/12 w-full p-8 shadow-xl bg-white rounded-md">
        <h1 className="text-3xl text-zinc-700">Reset Your Password</h1>
        <form onSubmit={submitHandler} className="mt-4">
          <div className="mb-1">
            <div className="relative">
              <SimpleInputField
                label="Password"
                type={showPass ? "text" : "password"}
                placeholder="Your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <AiOutlineEye
                color="#C8C6C6"
                size={25}
                className="absolute right-1 bottom-2"
                onClick={() => setshowPass(!showPass)}
              />
            </div>

            <SimpleInputField
              label="Confirm Password"
              type="text"
              placeholder="Confirm Your password"
              value={cpassword}
              onChange={(e) => setCpassword(e.target.value)}
            />
          </div>
          {password != cpassword && (
            <span className="text-red-400 text-xs mb-3">Both Password Must Match </span>
          )}
          <div className="mb-3">
            <button className="btn--primary" disabled={password !== cpassword} type="submit">
              Reset Password
            </button>
          </div>

          {error && <AlertMsg type="error" msg={error} />}
        </form>
      </div>
    </div>
  );
};

export default Reset;
