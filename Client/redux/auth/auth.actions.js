import axios from "axios";
import { BACK_URI } from "../../config/keys";
import { uniqBy } from "../../helpers/lodash";
import cookie from "js-cookie";
import {
  USER_REGISTER_REQUEST,
  USER_REGISTER_SUCCESS,
  USER_REGISTER_FAIL,
  USER_FORGOT_REQUEST,
  USER_FORGOT_SUCCESS,
  USER_FORGOT_FAIL,
  USER_LOGIN_REQUEST,
  USER_LOGIN_SUCCESS,
  USER_LOGIN_FAIL,
  OTP_SEND_REQUEST,
  OTP_SEND_SUCCESS,
  OTP_SEND_FAIL,
  PHONENUMBER_SAVE_REQUEST,
  PHONENUMBER_SAVE_SUCCESS,
  PHONENUMBER_SAVE_FAIL,
  USER_RESET_REQUEST,
  USER_RESET_SUCCESS,
  USER_RESET_FAIL,
  USER_LOGOUT,
  TOKEN_LOADING,
  TOKEN_VERIFIED,
  TOKEN_NOTVERIFIED,
  USER_CHANGE_PASSWORD_REQUEST,
  USER_CHANGE_PASSWORD_SUCCESS,
  USER_CHANGE_PASSWORD_FAIL,
  USER_LOGIN_RESET,
  GUEST_LOGIN_REQUEST,
  GUEST_LOGIN_SUCCESS,
  GUEST_LOGIN_FAIL,
} from "./auth.types.js";
import { CART_GET_SUCCESS } from "../cart/cart.types";
import { setAlert, removeAlert } from "../Alert/alert.actions";
import { getProfile } from "../profile/profile.actions";
import { GET_PROFILE_RESET } from "../profile/profile.types";
import { addItem, syncItem } from "../cart/cart.actions";

export const register = (body) => async (dispatch) => {
  try {
    // dispatching action to display loader
    dispatch({
      type: USER_REGISTER_REQUEST,
    });
    dispatch(setAlert(" ", "loading"));
    const config = {
      headers: {
        "Content-Type": "application/json",
      },
    };

    const { data } = await axios.post(
      `${BACK_URI}/api/auth/register`,
      body,
      config
    );

    // calling the success action to set state
    dispatch({
      type: USER_REGISTER_SUCCESS,
      payload: data.message,
    });
    dispatch(
      setAlert(
        "Please check you email to activate your account",
        "success",
        1500
      )
    );
  } catch (error) {
    dispatch(removeAlert());

    dispatch({
      type: USER_REGISTER_FAIL,
      payload:
        error.response && error.response.data.msg
          ? error.response.data.msg
          : error.msg,
    });
    setTimeout(() => {
      dispatch({
        type: USER_LOGIN_RESET,
      });
    }, 2000);
  }
};

export const login = (body) => async (dispatch) => {
  try {
    // dispatching action to display loader
    dispatch({
      type: USER_LOGIN_REQUEST,
    });

    const config = {
      headers: {
        "Content-Type": "application/json",
      },
    };

    const { data } = await axios.post(
      `${BACK_URI}/api/auth/login`,
      body,
      config
    );

    // calling the success action to set state
    dispatch({
      type: USER_LOGIN_SUCCESS,
      payload: data,
    });
    data && dispatch(getFirstCart());

    dispatch(getProfile());
    localStorage.setItem("customerInfo", JSON.stringify(data));
  } catch (error) {
    dispatch(removeAlert());
    dispatch({
      type: USER_LOGIN_FAIL,
      payload:
        error.response && error.response.data.msg
          ? error.response.data.msg
          : error.msg,
    });
    setTimeout(() => {
      dispatch({ type: USER_LOGIN_RESET });
    }, 2000);
  }
};

export const guestLogin = (body) => async (dispatch) => {
  try {
    // dispatching action to display loader
    dispatch({
      type: GUEST_LOGIN_REQUEST,
    });

    const config = {
      headers: {
        "Content-Type": "application/json",
      },
    };

    const { data } = await axios.post(
      `${BACK_URI}/api/auth/guest/login`,
      body,
      config
    );

    // calling the success action to set state
    dispatch({
      type: GUEST_LOGIN_SUCCESS,
      payload: data,
    });

    sessionStorage.setItem("guestUser", JSON.stringify(data));
  } catch (error) {
    dispatch(removeAlert());
    dispatch({
      type: GUEST_LOGIN_FAIL,
      payload:
        error.response && error.response.data.msg
          ? error.response.data.msg
          : error.msg,
    });
    setTimeout(() => {
      dispatch({ type: USER_LOGIN_RESET });
    }, 2000);
  }
};

export const sendOTP = (phoneNumber) => async (dispatch) => {
  try {
    // dispatching action to display loader
    dispatch({
      type: OTP_SEND_REQUEST,
    });

    const config = {
      headers: {
        "Content-Type": "application/json",
      },
    };
    const { data } = await axios.post(
      `${BACK_URI}/api/auth/otp`,
      { phoneNumber },
      config
    );

    // calling the success action to set state
    dispatch({
      type: OTP_SEND_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: USER_LOGIN_FAIL,
      payload:
        error.response && error.response.data.msg
          ? error.response.data.msg
          : error.msg,
    });
  }
};

export const updateNumber = (phoneNumber) => async (dispatch, getState) => {
  try {
    const {
      auth: { customerInfo },
    } = getState();
    const config = {
      headers: {
        "Content-Type": "application/json",
        Authorization: customerInfo.token,
      },
    };
    // dispatching action to display loader
    dispatch({
      type: PHONENUMBER_SAVE_REQUEST,
    });

    const { data } = await axios.post(
      `${BACK_URI}/api/auth/phonenumber`,
      { phoneNumber },
      config
    );

    // calling the success action to set state
    dispatch({
      type: PHONENUMBER_SAVE_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: PHONENUMBER_SAVE_FAIL,
      payload:
        error.response && error.response.data.msg
          ? error.response.data.msg
          : error.msg,
    });
  }
};

export const loginGoogle = (data) => async (dispatch) => {
  try {
    // dispatching action to display loader
    dispatch({
      type: USER_LOGIN_REQUEST,
    });
    // calling the success action to set state
    dispatch({
      type: USER_LOGIN_SUCCESS,
      payload: data,
    });
    data && dispatch(getFirstCart());

    dispatch(getProfile());
    localStorage.setItem("customerInfo", JSON.stringify(data));
    cookie.remove("token");
  } catch (error) {
    dispatch(removeAlert());

    dispatch({
      type: USER_LOGIN_FAIL,
      payload:
        error.response && error.response.data.msg
          ? error.response.data.msg
          : error.msg,
    });
  }
};

export const confirmUser = (token) => async (dispatch) => {
  try {
    // dispatching action to display loader
    dispatch({
      type: TOKEN_LOADING,
    });

    const { data } = await axios.get(
      `${BACK_URI}/api/auth/confirmation/${token}`
    );
    dispatch({
      type: TOKEN_VERIFIED,
      payload: data,
    });
    data && dispatch(getFirstCart());

    dispatch(getProfile());
    localStorage.setItem("customerInfo", JSON.stringify(data));
  } catch (error) {
    dispatch({
      type: TOKEN_NOTVERIFIED,
      payload:
        error.response && error.response.data.msg
          ? error.response.data.msg
          : error.msg,
    });
  }
};

export const logout = () => (dispatch) => {
  dispatch({ type: USER_LOGOUT });
  dispatch({ type: GET_PROFILE_RESET });
  localStorage.removeItem("profile");
  localStorage.removeItem("customerInfo");
  cookie.remove("token");

  location.reload();
};

export const forgot = (email) => async (dispatch) => {
  try {
    // dispatching action to display loader
    dispatch({
      type: USER_FORGOT_REQUEST,
    });
    dispatch(setAlert("sending reset link", "loading"));
    const config = {
      headers: {
        "Content-Type": "application/json",
      },
    };

    const { data } = await axios.post(
      `${BACK_URI}/api/auth/forgot`,
      { email },
      config
    );

    dispatch({
      type: USER_FORGOT_SUCCESS,
      payload: data.message,
    });
    dispatch(setAlert("RESET LINK SENT", "success", 2000));
  } catch (error) {
    dispatch(setAlert(" ", "loading", 200));
    dispatch({
      type: USER_FORGOT_FAIL,
      payload:
        error.response && error.response.data.msg
          ? error.response.data.msg
          : error.msg,
    });
  }
};

export const reset = (token, password) => async (dispatch) => {
  try {
    // dispatching action to display loader
    dispatch(setAlert(" ", "loading"));

    dispatch({
      type: USER_RESET_REQUEST,
    });
    const config = {
      headers: {
        "Content-Type": "application/json",
      },
    };
    const { data } = await axios.post(
      `${BACK_URI}/api/auth/reset/${token}`,
      {
        password,
      },
      config
    );
    dispatch({
      type: USER_RESET_SUCCESS,
      payload: data.message,
    });
    dispatch(setAlert("PASSWORD CHANGED successfulY", "success", 2000));
  } catch (error) {
    dispatch(removeAlert());
    dispatch({
      type: USER_RESET_FAIL,
      payload:
        error.response && error.response.data.msg
          ? error.response.data.msg
          : error.msg,
    });
  }
};

export const changePassword =
  (oldPassword, newPassword) => async (dispatch, getState) => {
    try {
      dispatch({
        type: USER_CHANGE_PASSWORD_REQUEST,
      });

      const {
        auth: { customerInfo },
      } = getState();
      const config = {
        headers: {
          "Content-Type": "application/json",
          Authorization: customerInfo.token,
        },
      };

      const { data } = await axios.post(
        `${BACK_URI}/api/auth/changepassword`,
        { oldPassword, newPassword },
        config
      );

      dispatch({
        type: USER_CHANGE_PASSWORD_SUCCESS,
        payload: data,
      });
      dispatch(logout());
    } catch (error) {
      dispatch({
        type: USER_CHANGE_PASSWORD_FAIL,
        payload:
          error.response && error.response.data.msg
            ? error.response.data.msg
            : error.msg,
      });
    }
  };

export const getFirstCart = () => async (dispatch, getState) => {
  const {
    auth: { customerInfo },
  } = getState();
  const config = {
    headers: {
      "Content-Type": "application/json",
      Authorization: customerInfo.token,
    },
  };

  var cart;
  if (typeof window !== "undefined") {
    if (localStorage.getItem("cart")) {
      cart = JSON.parse(localStorage.getItem("cart"));
    }
  }

  const { data } = await axios.put(`${BACK_URI}/api/customer/cart`, {}, config);

  var products;
  if (typeof cart == "undefined") {
    products = data.customer.products;
  } else {
    products = cart.products.concat(data.customer.products);
  }
  let mixed = { ...data.customer, products };
  let unique = uniqBy(mixed.products, "sku");
  mixed = { ...data.customer, products: unique };

  // dispatch({ type: CART_GET_SUCCESS, payload: mixed });

  localStorage.setItem("cart", JSON.stringify(mixed));

  dispatch(syncItem(mixed));
  // data &&
  //   (await axios.post(`${BACK_URI}/api/customer/cart`, { cart: mixed, check: false }, config));
  // customerInfo.loaded = true;
  // localStorage.setItem("customerInfo", JSON.stringify(customerInfo));

  // window.location.reload();
};
