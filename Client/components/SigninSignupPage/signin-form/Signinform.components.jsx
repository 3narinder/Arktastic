import { login, sendOTP } from "../../../redux/auth/auth.actions";
import { USER_LOGIN_RESET } from "../../../redux/auth/auth.types";
import { useState, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import Router from "next/router";
import Link from "next/link";
import ReCAPTCHA from "react-google-recaptcha";
import { ImSpinner2 } from "react-icons/im";
// validator
// import validateLogin from "../../../utils/validateLogin";
// import { RECAPTCHA_SITE_KEY } from "../../../config/keys";

import { SimpleInputField } from "../../ReusableComponents/InputField/InputField";

import { FaRegEye } from "react-icons/fa";
import Spinner from "../../Layout/Spinner/Spinner";

const SigninForm = ({ required, redirecturl }) => {
  const reRef = useRef(null);

  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");

  const [seconds, setSeconds] = useState(0);

  const [showPas, setshowPas] = useState(false);

  const [customLoading, setcustomLoading] = useState(false);

  const [errors, setErrors] = useState({});

  const dispatch = useDispatch();

  const auth = useSelector((state) => state.auth);
  const { error, customerInfo, success, loading } = auth;

  useEffect(() => {
    if (success) {
      redirecturl
        ? Router.push(redirecturl.includes("register") ? "/" : redirecturl)
        : customerInfo.firstTime === true && !customerInfo.phoneNumber
        ? Router.push("/profile?settings=account+details&prompt=phone")
        : Router.push("/");
      dispatch({ type: USER_LOGIN_RESET });
    }
    return () => setcustomLoading(false);
  }, [errors, success]);

  useEffect(() => {
    error && setcustomLoading(false);
    const listener = (event) => {
      if (event.code === "Enter" || event.code === "NumpadEnter") {
        event.preventDefault();
        onSubmitHandler(event);
      }
    };
    document.addEventListener("keydown", listener);
    if (seconds > 0) {
      setTimeout(() => setSeconds(seconds - 1), 1000);
    }
    return () => {
      document.removeEventListener("keydown", listener);
    };
  });

  const setEmailHandler = (val) => {
    setemail(val.replace(/\s/g, ""));
    if (val.includes("@")) {
      setErrors({});
    } else if (val.length > 16 && val.includes(".") && !val.includes("@")) {
      setErrors({ email: "Enter valid email" });
    } else {
      setErrors({});
    }
  };

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    // const token = await reRef.current.executeAsync();
    if (!email.includes(".")) {
      setErrors({ email: "Enter valid email" });
    }
    if (!email.includes("@")) {
      setErrors({ email: "Enter valid email" });
    }

    let body = { email, password };
    dispatch(login(body));

    setcustomLoading(true);
    // reRef.current.reset();
  };

  return (
    <div>
      <div className="mt-48">
        <div className="flex items-center justify-between">
          <h1 className="font-medium  text-2xl md:text-4xl">sign in</h1>
          <Link href="/register">
            <a className="md:text-sm text-xs md:md:text-base text-sm  text-blue-600">
              Not an existing member ? Sign Up
            </a>
          </Link>
        </div>
        <p className="my-9 md:text-sm text-xs md:md:text-base text-sm font-light text-zinc-600">
          {/* Login with the credentials you used when registering to access your orders and wishlist. */}
        </p>

        <div className="child-mb-8">
          {error && <p className="text-red-400 md:text-base text-sm ">{error}</p>}
          <div>
            <div>
              <SimpleInputField
                label={"email"}
                type="text"
                value={email}
                onChange={(e) => setEmailHandler(e.target.value)}
                maxLength={120}
                required
              />
              {errors["email"] && (
                <p className="text-red-500 md:text-sm text-xs mb-3">{errors["email"]}</p>
              )}
            </div>
          </div>

          <div id="pass-input password-box" className="relative">
            <SimpleInputField
              label="Password"
              value={password}
              onChange={(e) => setpassword(e.target.value)}
              type={`${showPas ? "text" : "password"}`}
              required
            />

            <FaRegEye
              onClick={() => setshowPas(showPas ? false : true)}
              className="absolute right-4 top-8"
              id="eyeicon"
              size={19}
            />

            <div className="flex justify-end items-center">
              <div>
                <Link href="/forgot">
                  <a href="#" className="text-blue-500">
                    Forgot password?
                  </a>
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-3 flex relative items-center justify-left">
            <button
              className="btn btn--primary"
              disabled={!error && customLoading}
              onClick={onSubmitHandler}
            >
              {!error && customLoading ? <ImSpinner2 className="animate-spin" /> : "Login"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SigninForm;
