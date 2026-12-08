import {
  GET_PROFILE_REQUEST,
  GET_PROFILE_SUCCESS,
  GET_PROFILE_FAIL,
  GET_ADDRESS_REQUEST,
  GET_ADDRESS_SUCCESS,
  GET_ADDRESS_FAIL,
  SET_ADDRESS_REQUEST,
  SET_ADDRESS_SUCCESS,
  SET_ADDRESS_FAIL,
  SET_ADDRESS_RESET,
  GET_SINGLE_ADDRESS_REQUEST,
  GET_SINGLE_ADDRESS_SUCCESS,
  GET_SINGLE_ADDRESS_FAIL,
  GET_SINGLE_ADDRESS_RESET,
  ADDRESS_CREATE_REQUEST,
  ADDRESS_CREATE_SUCCESS,
  ADDRESS_CREATE_FAIL,
  ADDRESS_CREATE_RESET,
  WISHLIST_ADD_REQUEST,
  WISHLIST_ADD_SUCCESS,
  WISHLIST_ADD_FAIL,
  WISHLIST_DELETE_REQUEST,
  WISHLIST_DELETE_SUCCESS,
  WISHLIST_DELETE_FAIL,
  GET_PROFILE_RESET,
  GET_ORDER_REQUEST,
  GET_ORDER_SUCCESS,
  GET_ORDER_FAIL,
  GET_SINGLE_ORDER_REQUEST,
  GET_SINGLE_ORDER_SUCCESS,
  GET_SINGLE_ORDER_FAIL,
  GET_SINGLE_ORDER_RESET,
  RETURN_REQUEST_REQUEST,
  RETURN_REQUEST_SUCCESS,
  RETURN_REQUEST_FAIL,
  GET_PER_ORDER_REQUEST,
  GET_PER_ORDER_SUCCESS,
  GET_PER_ORDER_FAIL,
} from "./profile.types";

if (typeof window !== "undefined") {
  var profileFromStorage = localStorage.getItem("profile")
    ? JSON.parse(localStorage.getItem("profile"))
    : null;
}
const INITIAL_STATE = {
  loading: false,
  error: "",
  messageWishlist: "",
  success: false,
  profile: {},
  orders: [],
  setSuccess: "",
};
if (profileFromStorage) {
  INITIAL_STATE.profile = profileFromStorage;
}
export const profileReducer = (state = INITIAL_STATE, action) => {
  switch (action.type) {
    case GET_PROFILE_REQUEST ||
      WISHLIST_ADD_REQUEST ||
      WISHLIST_DELETE_REQUEST ||
      GET_ORDER_REQUEST:
      return { ...state, loading: true, success: false };

    case GET_ORDER_REQUEST:
      return { ...state, loading: true, success: false };

    case GET_ADDRESS_REQUEST:
      return { ...state, loading: true };

    case GET_SINGLE_ADDRESS_REQUEST:
      return { ...state, loading: true };

    case GET_PROFILE_SUCCESS:
      return {
        ...state,
        loading: false,
        profile: action.payload,
        success: true,
      };
    case GET_ORDER_SUCCESS:
      return {
        ...state,
        loading: false,
        orders: action.payload,
        success: true,
      };

    case GET_SINGLE_ADDRESS_SUCCESS:
      return { ...state, loading: false, singleAddress: action.payload };

    case "ADDRESS_ADD_SUCCESS":
      return { ...state, loading: false, profile: action.payload };

    case GET_SINGLE_ADDRESS_RESET:
      return { ...state, loading: false, singleAddress: null };

    case GET_ADDRESS_SUCCESS:
      return {
        ...state,
        loading: false,
        addresses: action.payload,
      };

    case SET_ADDRESS_SUCCESS:
      return {
        ...state,
        loading: false,
        setSuccess: action.payload,
      };
    case GET_PROFILE_FAIL || WISHLIST_ADD_FAIL || WISHLIST_DELETE_FAIL || GET_ORDER_FAIL:
      return {
        ...state,
        loading: false,
        error: action.payload,
        success: false,
      };

    case GET_PROFILE_RESET:
      return {
        ...state,
        loading: false,
        profile: {},
      };
    case GET_ADDRESS_FAIL:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };

    case GET_SINGLE_ADDRESS_FAIL:
      return { ...state, loading: false, error: action.payload };

    case SET_ADDRESS_FAIL:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    case SET_ADDRESS_RESET:
      return {
        ...state,
        loading: false,
        error: "",
        setSuccess: "",
      };
    case WISHLIST_ADD_SUCCESS:
      return {
        ...state,
        loading: false,
        messageWishlist: action.payload,
        success: false,
      };
    case WISHLIST_DELETE_SUCCESS:
      return {
        ...state,
        loading: false,
        messageWishlist: action.payload,
        success: false,
      };

    // single order get

    case GET_SINGLE_ORDER_REQUEST:
      return {
        ...state,
        loading: false,
        messageWishlist: action.payload,
        success: false,
      };

    case GET_SINGLE_ORDER_SUCCESS:
      return {
        ...state,
        loading: false,
        singleOrder: action.payload,
      };

    case GET_SINGLE_ORDER_FAIL:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    case GET_SINGLE_ORDER_RESET:
      return {
        ...state,
        loading: false,
        singleOrder: null,
      };

    // return request
    case RETURN_REQUEST_REQUEST:
      return {
        ...state,
        loading: true,
      };
    case RETURN_REQUEST_SUCCESS:
      return {
        ...state,
        loading: false,
        returnreq: action.payload.message,
      };

    case RETURN_REQUEST_FAIL:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    // GET PER ORDER
    case GET_PER_ORDER_REQUEST:
      return {
        ...state,
        loading: true,
      };
    case GET_PER_ORDER_SUCCESS:
      return {
        ...state,
        loading: false,
        perOrder: action.payload,
      };

    case GET_PER_ORDER_FAIL:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    default:
      return state;
  }
};

export const profileCreateReducer = (state = {}, action) => {
  switch (action.type) {
    case ADDRESS_CREATE_REQUEST:
      return { ...state, loading: true };
    case ADDRESS_CREATE_SUCCESS:
      return {
        ...state,
        loading: false,
        message: action.payload,
        success: true,
      };
    case ADDRESS_CREATE_RESET:
      return {
        ...state,
        success: false,
        message: null,
        error: "",
      };
    case ADDRESS_CREATE_FAIL:
      return { ...state, loading: false, error: action.payload };
    default:
      return state;
  }
};
