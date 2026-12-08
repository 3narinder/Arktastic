import React, { useState, useEffect } from "react";
import AlertMsg from "../../Layout/AlertMsg/AlertMsg";
import { forgot, login } from "../../../redux/user/userActions";
import { listDepartments } from "../../../redux/category/categoryActions";
import { useDispatch, useSelector } from "react-redux";
import Loader from "../../Layout/Loader";
import { SimpleInputField } from "../../reusable/InputField/InputField";
// todo - add categorylist action call

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const dispatch = useDispatch();

  const userState = useSelector((state) => state.userState);
  const { loading, error, userInfo, message } = userState;

  const submitHandler = (e) => {
    e.preventDefault();
    dispatch(login(email, password));
    dispatch(listDepartments());
  };

  const passRestHandler = () => {
    if (!email) {
      alert("Please Enter Your Email");
    } else {
      dispatch(forgot(email));
    }
  };
  return (
    <div
      className="w-screen relative h-screen -top-4 bg-gradient-to-r from-green-400 to-blue-500 flex justify-center items-center"
      style={{ zIndex: 9999 }}
    >
      {loading && <Loader />}
      <div className="lg:w-5/12 w-full p-8 shadow-xl bg-white rounded-md">
        <h1 className="text-3xl text-zinc-700">Login to your account</h1>
        <form onSubmit={submitHandler} className="mt-4">
          <div className="mb-1">
            <SimpleInputField
              label="Email"
              placeholder="ex: johndoe@gmail.com"
              value={email}
              type="email"
              name="email"
              onChange={(e) => setEmail(e.target.value)}
            />

            <SimpleInputField
              label="Password"
              type="password"
              placeholder="Your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <div className="flex items-end" onClick={() => passRestHandler}>
            <span className="text-red-400 text-xs ml-auto">Forgot password ?</span>
          </div>
          <div className="mb-3">
            <button className="btn--primary" type="submit">
              Sign in
            </button>
          </div>
          {/* <p className="text-zinc-400">
            In case you forgot your password, please contact Administrator at{" "}
            <a href="mailto:admin@arktastic.com">admin@arktastic.com</a> to get access again.
          </p> */}
          {error && <AlertMsg type="error" msg={error} />}
        </form>
      </div>
    </div>
  );
};

export default Login;
