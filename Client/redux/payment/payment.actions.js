import axios from "axios";
import { BACK_URI } from "../../config/keys";
import { isEmpty } from "../../helpers/lodash";
import {
  PAYMENTS_LIST_REQUEST,
  PAYMENTS_LIST_SUCCESS,
  PAYMENTS_LIST_FAIL,
  PAYMENTS_COMPLETE_REQUEST,
  PAYMENTS_COMPLETE_SUCCESS,
  PAYMENTS_COMPLETE_FAIL,
  PAYMENTS_DELETE_REQUEST,
  PAYMENTS_DELETE_SUCCESS,
  PAYMENTS_DELETE_FAIL,
  TOKEN_CREATE_SUCCESS,
} from "./payment.types";

export const getPayment = () => async (dispatch, getState) => {
  try {
    const {
      auth: { customerInfo },
    } = getState();
    if (isEmpty(customerInfo)) {
      return;
    }
    dispatch({ type: PAYMENTS_LIST_REQUEST });

    const config = {
      headers: {
        Authorization: customerInfo.token,
      },
    };
    const { data } = await axios.post(
      `${BACK_URI}/api/payment/create-checkout-session`,
      {},
      config
    );
    dispatch({
      type: PAYMENTS_LIST_SUCCESS,
      payload: data.id,
    });
  } catch (error) {
    dispatch({
      type: PAYMENTS_LIST_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};
export const completePayment = (session_id, token) => async (dispatch, getState) => {
  try {
    const {
      auth: { customerInfo },
    } = getState();
    if (isEmpty(customerInfo)) {
      return;
    }
    dispatch({ type: PAYMENTS_COMPLETE_REQUEST });

    const config = {
      headers: {
        Authorization: customerInfo.token,
      },
    };
    const { data } = await axios.post(
      `${BACK_URI}/api/payment/completepayment?session_id=${session_id}&token=${token}`,
      {},
      config
    );

    dispatch({
      type: PAYMENTS_COMPLETE_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: PAYMENTS_COMPLETE_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const deletePayment = (session_id) => async (dispatch, getState) => {
  try {
    const {
      auth: { customerInfo },
    } = getState();
    if (isEmpty(customerInfo)) {
      return;
    }
    dispatch({ type: PAYMENTS_DELETE_REQUEST });

    const config = {
      headers: {
        Authorization: customerInfo.token,
      },
    };

    const { data } = await axios.post(
      `${BACK_URI}/api/payment/delete-payment?session_id=${session_id}`,
      {},
      config
    );

    dispatch({
      type: PAYMENTS_DELETE_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: PAYMENTS_DELETE_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const createCheckoutToken = (token) => async (dispatch) => {
  dispatch({
    type: TOKEN_CREATE_SUCCESS,
    payload: token,
  });
};
