import axios from "axios";
import { BACK_URI } from "../../config/keys";
import { isEmpty } from "../../helpers/lodash";
import { getCartItems } from "../cart/cart.actions";
import { CART_GET_REQUEST } from "../cart/cart.types";
import {
  STOCK_CHECK_REQUEST,
  STOCK_CHECK_FAIL,
  STOCK_CHECK_SUCCESS,
  STOCK_CHECK_RESET,
  VALIDATE_ADDRESS_REQUEST,
  VALIDATE_ADDRESS_FAIL,
  VALIDATE_ADDRESS_SUCCESS,
} from "./apis.types";

export const stockCheck = (productIds) => async (dispatch, getState) => {
  const {
    auth: { customerInfo },
  } = getState();
  try {
    dispatch({ type: STOCK_CHECK_REQUEST });

    const { data } = await axios.post(`${BACK_URI}/api/product/stock`, { productIds });
    dispatch({
      type: STOCK_CHECK_SUCCESS,
      payload: data,
    });
    if (!isEmpty(customerInfo)) {
      dispatch(getCartItems());
    }
  } catch (error) {
    dispatch({
      type: STOCK_CHECK_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const cartStock = (cartItems) => async (dispatch, getState) => {
  const {
    auth: { customerInfo },
  } = getState();

  try {
    if (isEmpty(customerInfo)) {
      let productIds = [];
      if (!cartItems?.products || cartItems?.products?.length === 0) return;
      for (let product of cartItems.products) {
        productIds.push(product.product._id);
      }
      dispatch(stockCheck(productIds));
      return;
    } else {
      dispatch({ type: STOCK_CHECK_REQUEST });
      dispatch({ type: CART_GET_REQUEST });

      const config = {
        headers: {
          Authorization: customerInfo.token,
        },
      };
      const { data } = await axios.post(`${BACK_URI}/api/product/cart/stock`, {}, config);
      dispatch({
        type: STOCK_CHECK_SUCCESS,
        payload: data,
      });
      dispatch(getCartItems());
    }
  } catch (error) {
    dispatch({
      type: STOCK_CHECK_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};
