import {
  CART_ADD_REQUEST,
  CART_ADD_SUCCESS,
  CART_ADD_FAIL,
  CART_UPDATE_REQUEST,
  CART_UPDATE_SUCCESS,
  CART_UPDATE_FAIL,
  CART_GET_REQUEST,
  CART_GET_SUCCESS,
  CART_GET_FAIL,
  CART_LOCAL_REQUEST,
  CART_LOCAL_SUCCESS,
  CART_LOCAL_FAIL,
  CART_RESET,
  APPLY_COUPON_REQUEST,
  APPLY_COUPON_SUCCESS,
  APPLY_COUPON_FAIL,
  REMOVE_COUPON_REQUEST,
  REMOVE_COUPON_SUCCESS,
  REMOVE_COUPON_FAIL,
} from "./cart.types";
import axios from "axios";
import { BACK_URI } from "../../config/keys";
import { setAlert } from "../Alert/alert.actions";
import { stockCheck } from "../apis/apis.actions";
import { USER_LOGIN_COMPLETE, USER_LOGIN_SUCCESS } from "../auth/auth.types";
import { isEmpty } from "../../helpers/lodash";

export const cartLocal = (obj) => async (dispatch, getState) => {
  try {
    let {
      cart: { cartItems },
    } = getState();

    let { removeProduct, quantityUpdate } = obj;

    dispatch({ type: CART_LOCAL_REQUEST });
    if (removeProduct) {
      cartItems.products = cartItems.products.filter((cc) => cc.sku != removeProduct.product.sku);
    }
    if (quantityUpdate) {
      let newProduct = cartItems.products.filter(
        (cc) => cc.product._id == quantityUpdate.product._id
      );
      newProduct = newProduct.find((cc) => cc.size == quantityUpdate.product.size);
      newProduct.quantity = quantityUpdate.product.quantity;

      for (let size of newProduct.product.sizes) {
        if (size.name === quantityUpdate.product.size) {
          if (newProduct.quantity > size.quantity) {
            newProduct.error = "Please remove unavailable product from cart to continue";
            newProduct.quantity = 0;
            break;
          }
        }
      }
    }

    dispatch({
      type: CART_LOCAL_SUCCESS,
      payload: cartItems,
    });
    localStorage.setItem("cart", JSON.stringify(cartItems));
  } catch (error) {
    dispatch({
      type: CART_LOCAL_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
    setTimeout(() => {
      dispatch({ type: CART_RESET });
    }, 5000);
  }
};
export const updateItem = (obj, setShipmentMode) => async (dispatch, getState) => {
  try {
    const {
      auth: { customerInfo },
    } = getState();
    // if (isEmpty(customerInfo)) {
    //   return;
    // }

    dispatch({ type: CART_UPDATE_REQUEST });

    const config = {
      headers: {
        "Content-Type": "application/json",
        Authorization: customerInfo.token,
      },
    };

    // if (isEmpty(customerInfo)) {
    //   localStorage.setItem("cart", JSON.stringify(products));
    //   dispatch({
    //     type: CART_GET_SUCCESS,
    //     payload: products,
    //   });
    //   return;
    // }

    const { data } = await axios.put(`${BACK_URI}/api/customer/cart`, obj, config);
    // calling this action to get all the items saved in the DB

    localStorage.setItem("cart", JSON.stringify(data.customer));
    if (obj.removeProduct) {
      dispatch(getCartItems());
    }
    dispatch({
      type: CART_UPDATE_SUCCESS,
      payload: data,
    });
  } catch (error) {
    setShipmentMode?.(obj.shipmentMode == "EXPRESS" ? "STANDARD" : "EXPRESS");
    dispatch({
      type: CART_UPDATE_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
    setTimeout(() => {
      dispatch({ type: CART_RESET });
    }, 5000);
  }
};

export const addItem = (products, check) => async (dispatch, getState) => {
  try {
    const {
      auth: { customerInfo },
    } = getState();

    dispatch({ type: CART_ADD_REQUEST });

    const config = {
      headers: {
        "Content-Type": "application/json",
        Authorization: customerInfo.token,
      },
    };

    // var cart;
    // if (typeof window !== "undefined") {
    //   if (localStorage.getItem("cart")) {
    //     cart = JSON.parse(localStorage.getItem("cart"));
    //   }
    // }

    let { data } = await axios.post(
      `${BACK_URI}/api/customer/cart`,
      { cart: products, check },
      config
    );
    let dataBody = {
      customer: products,
    };
    // TODO - REMOVE CHECK
    // calling this action to get all the items saved in the DB
    // dispatch(getCartItems());
    dispatch({
      type: CART_ADD_SUCCESS,
      payload: dataBody,
    });
    localStorage.setItem("cart", JSON.stringify(products));
  } catch (error) {
    dispatch({
      type: CART_ADD_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
    setTimeout(() => {
      dispatch({ type: CART_RESET });
    }, 5000);
  }
};
export const addItemTemp = (cart, shipmentMode) => async (dispatch, getState) => {
  try {
    dispatch({ type: CART_ADD_REQUEST });

    let { data } = await axios.put(`${BACK_URI}/api/customer/local/cart`, {
      cart,
      shipmentMode,
    });
    dispatch({
      type: CART_ADD_SUCCESS,
      payload: data,
    });
    localStorage.setItem("cart", JSON.stringify(data.customer));
  } catch (error) {
    dispatch({
      type: CART_ADD_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
    setTimeout(() => {
      dispatch({ type: CART_RESET });
    }, 5000);
  }
};

export const syncItem = (products) => async (dispatch, getState) => {
  try {
    const {
      auth: { customerInfo },
    } = getState();

    dispatch({ type: CART_ADD_REQUEST });

    const config = {
      headers: {
        "Content-Type": "application/json",
        Authorization: customerInfo.token,
      },
    };

    let { data } = await axios.post(`${BACK_URI}/api/customer/cart`, { cart: products }, config);

    dispatch({
      type: CART_ADD_SUCCESS,
      payload: products,
    });

    data && dispatch({ type: USER_LOGIN_COMPLETE });
    // hit from your cart
    console.log("Hi, from cart");
    data && dispatch(stockCheck());
  } catch (error) {
    dispatch({
      type: CART_ADD_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
    setTimeout(() => {
      dispatch({ type: CART_RESET });
    }, 5000);
  }
};

export const getCartItems = () => async (dispatch, getState) => {
  try {
    const {
      auth: { customerInfo },
    } = getState();
    // if (isEmpty(customerInfo)) {
    //   return;
    // }
    dispatch({ type: CART_GET_REQUEST });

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

    let { data } = await axios.put(`${BACK_URI}/api/customer/cart`, {}, config);
    localStorage.setItem("cart", JSON.stringify(data.customer));
    isEmpty(customerInfo) && (data = cart);

    dispatch({
      type: CART_GET_SUCCESS,
      payload: data,
    });

    // !isEmpty(customerInfo) &&
    //   data &&
    //   dispatch(stockCheck([...data.products.map((dd) => dd.product._id)]));
  } catch (error) {
    dispatch({
      type: CART_GET_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const applyCoupon = (coupon) => async (dispatch, getState) => {
  try {
    const {
      auth: { customerInfo },
    } = getState();

    dispatch({ type: APPLY_COUPON_REQUEST });

    const config = {
      headers: {
        "Content-Type": "application/json",
        Authorization: customerInfo.token,
      },
    };
    const { data } = await axios.post(`${BACK_URI}/api/coupon/add`, { coupon }, config);
    dispatch({
      type: APPLY_COUPON_SUCCESS,
      payload: data.message,
    });
    dispatch(setAlert(data.message, "success", 2500));
    dispatch(getCartItems());
  } catch (error) {
    setTimeout(() => {
      dispatch({ type: CART_RESET });
    }, 3500);
    dispatch({
      type: APPLY_COUPON_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const removeCoupon = () => async (dispatch, getState) => {
  try {
    const {
      auth: { customerInfo },
    } = getState();

    dispatch({ type: REMOVE_COUPON_REQUEST });

    const config = {
      headers: {
        "Content-Type": "application/json",
        Authorization: customerInfo.token,
      },
    };

    const { data } = await axios.post(`${BACK_URI}/api/coupon/remove`, {}, config);
    dispatch({
      type: REMOVE_COUPON_SUCCESS,
      payload: data.message,
    });
    dispatch(getCartItems());
  } catch (error) {
    setTimeout(() => {
      dispatch({ type: CART_RESET });
    }, 3500);
    dispatch({
      type: REMOVE_COUPON_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};
