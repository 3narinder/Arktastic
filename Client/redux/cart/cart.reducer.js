import {
  CART_ADD_REQUEST,
  CART_ADD_SUCCESS,
  CART_ADD_FAIL,
  CART_UPDATE_REQUEST,
  CART_UPDATE_SUCCESS,
  CART_UPDATE_FAIL,
  CART_GET_REQUEST,
  CART_GET_SUCCESS,
  CART_LOCAL_REQUEST,
  CART_LOCAL_SUCCESS,
  CART_LOCAL_FAIL,
  CART_RESET,
  CART_GET_FAIL,
  APPLY_COUPON_REQUEST,
  APPLY_COUPON_SUCCESS,
  APPLY_COUPON_FAIL,
  REMOVE_COUPON_REQUEST,
  REMOVE_COUPON_SUCCESS,
  REMOVE_COUPON_FAIL,
} from "./cart.types";

// getting the cart items from the local storage
if (typeof window !== "undefined") {
  var cartData = JSON.parse(localStorage.getItem("cart"));
}

const INITIAL_STATE = {
  loading: false,
  updateLoading: false,
  cartItems: cartData,
  success: false,
  error: null,
};

const cartReducer = (state = INITIAL_STATE, action) => {
  switch (action.type) {
    // Cart add
    case CART_ADD_REQUEST:
      return {
        ...state,
        loading: true,
        success: false,
      };
    case CART_ADD_SUCCESS:
      return {
        ...state,
        loading: false,
        cartItems: action.payload.customer,
        error: action.payload.errors,
        addedSuccess: true,
      };
    case CART_ADD_FAIL:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    case CART_RESET:
      return {
        ...state,
        loading: false,
        couponSuccess: null,
        error: "",
      };
    // Cart Update
    case CART_UPDATE_REQUEST:
      return {
        ...state,
        updateLoading: true,
        success: false,
      };
    case CART_UPDATE_SUCCESS:
      return {
        ...state,
        updateLoading: false,
        cartItems: action.payload.customer,
        cartErrors: action.payload.errors,
      };
    case CART_UPDATE_FAIL:
      return {
        ...state,
        updateLoading: false,
        error: action.payload,
      };

    // Cart Update
    case CART_LOCAL_REQUEST:
      return {
        ...state,
        updateLoading: true,
        success: false,
      };
    case CART_LOCAL_SUCCESS:
      return {
        ...state,
        updateLoading: false,
        cartItems: action.payload,
      };
    case CART_LOCAL_FAIL:
      return {
        ...state,
        updateLoading: false,
        error: action.payload,
      };
    // cart get
    case CART_GET_REQUEST:
      return {
        ...state,
        success: false,
        loading: true,
      };
    case CART_GET_SUCCESS:
      return {
        ...state,
        loading: false,
        cartItems: action.payload.customer,
        cartErrors: action.payload.errors,
      };
    case CART_GET_FAIL:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };

    // coupon apply
    case APPLY_COUPON_REQUEST:
      return {
        ...state,
        success: false,
        loading: true,
      };
    case APPLY_COUPON_SUCCESS:
      return {
        ...state,
        loading: false,
        couponSuccess: action.payload,
      };
    case APPLY_COUPON_FAIL:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };

    // coupon remove
    case REMOVE_COUPON_REQUEST:
      return {
        ...state,
        success: false,
        loading: true,
      };
    case REMOVE_COUPON_SUCCESS:
      return {
        ...state,
        loading: false,
        couponSuccess: action.payload,
      };
    case REMOVE_COUPON_FAIL:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    default:
      return state;
  }
};

export default cartReducer;
