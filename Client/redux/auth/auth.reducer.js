import {
  USER_REGISTER_REQUEST,
  USER_REGISTER_SUCCESS,
  USER_REGISTER_FAIL,
  USER_FORGOT_REQUEST,
  USER_FORGOT_SUCCESS,
  USER_FORGOT_FAIL,
  USER_LOGIN_REQUEST,
  USER_LOGIN_SUCCESS,
  USER_LOGIN_COMPLETE,
  USER_LOGIN_FAIL,
  USER_LOGIN_RESET,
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
  OTP_SEND_REQUEST,
  OTP_SEND_SUCCESS,
  OTP_SEND_FAIL,
  PHONENUMBER_SAVE_REQUEST,
  PHONENUMBER_SAVE_SUCCESS,
  PHONENUMBER_SAVE_FAIL,
  GUEST_LOGIN_REQUEST,
  GUEST_LOGIN_SUCCESS,
  GUEST_LOGIN_FAIL,
} from "./auth.types.js";

if (typeof window !== "undefined") {
  var customerInfoFromStorage = localStorage.getItem("customerInfo")
    ? JSON.parse(localStorage.getItem("customerInfo"))
    : null;
}

const INITIAL_STATE = {
  loading: false,
  success: false,
  error: "",
  message: "",
  forgotmessage: "",
  customerInfo: {},
};
if (customerInfoFromStorage) {
  INITIAL_STATE.customerInfo = customerInfoFromStorage;
}
export const authReducer = (state = INITIAL_STATE, action) => {
  switch (action.type) {
    case USER_REGISTER_REQUEST:
      return {
        ...state,
        loading: true,
        error: "",
      };
    case USER_REGISTER_SUCCESS:
      return {
        ...state,
        loading: false,
        message: action.payload,
        error: "",
      };
    case USER_REGISTER_FAIL:
      return {
        ...state,
        loading: false,
        error: action.payload,
        message: "",
      };

    case USER_FORGOT_REQUEST:
      return {
        ...state,
        loading: true,
        error: "",
      };
    case USER_FORGOT_SUCCESS:
      return {
        ...state,
        loading: false,
        forgotmessage: action.payload,
        error: "",
      };
    case USER_FORGOT_FAIL:
      return {
        ...state,
        loading: false,
        error: action.payload,
        forgotmessage: "",
      };
    case USER_LOGIN_REQUEST:
      return {
        ...state,
        loading: true,
        error: "",
        customerInfo: {},
      };
    case USER_LOGIN_SUCCESS:
      return {
        ...state,
        loading: false,
        customerInfo: action.payload,
        error: "",
      };
    case USER_LOGIN_COMPLETE:
      return {
        ...state,
        loading: false,
        success: true,
        error: "",
      };
    case USER_LOGIN_RESET:
      return {
        ...state,
        loading: false,
        success: false,
        error: "",
      };
    case USER_LOGIN_FAIL:
      return {
        ...state,
        loading: false,
        error: action.payload,
        customerInfo: {},
      };

    case TOKEN_LOADING:
      return {
        ...state,
        loading: true,
      };
    case TOKEN_VERIFIED:
      return {
        ...state,
        loading: false,
        success: true,
        customerInfo: action.payload,
        error: "",
      };
    case TOKEN_NOTVERIFIED:
      return {
        ...state,
        loading: false,
        message: "",
        error: action.payload,
      };
    case USER_RESET_REQUEST:
      return {
        ...state,
        loading: true,
      };
    case USER_RESET_SUCCESS:
      return {
        ...state,
        loading: false,
        message: action.payload,
        error: "",
      };
    case USER_RESET_FAIL:
      return {
        ...state,
        loading: false,
        message: "",
        error: action.payload,
      };

    // change password
    case USER_CHANGE_PASSWORD_REQUEST:
      return {
        ...state,
        loading: true,
      };
    case USER_CHANGE_PASSWORD_SUCCESS:
      return {
        ...state,
        loading: false,
        message: action.payload,
      };
    case USER_CHANGE_PASSWORD_FAIL:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };

    case OTP_SEND_REQUEST:
      return {
        ...state,
        loading: true,
        error: "",
      };
    case OTP_SEND_SUCCESS:
      return {
        ...state,
        loading: false,
        message: action.payload,
        error: "",
      };
    case OTP_SEND_FAIL:
      return {
        ...state,
        loading: false,
        error: action.payload,
        message: "",
      };

    case PHONENUMBER_SAVE_REQUEST:
      return {
        ...state,
        loading: true,
        error: "",
      };
    case PHONENUMBER_SAVE_SUCCESS:
      return {
        ...state,
        loading: false,
        phoneMessage: action.payload.message,
        error: "",
      };
    case PHONENUMBER_SAVE_FAIL:
      return {
        ...state,
        loading: false,
        error: action.payload,
        message: "",
      };

    case GUEST_LOGIN_REQUEST:
      return {
        ...state,
        loading: true,
        error: "",
      };
    case GUEST_LOGIN_SUCCESS:
      return {
        ...state,
        loading: false,
        guestInfo: action.payload,
      };
    case GUEST_LOGIN_FAIL:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    case USER_LOGOUT:
      return { ...state, customerInfo: {} };
    default:
      return state;
  }
};

export default authReducer;
