import axios from "axios";
import {
  CREATE_COUPON_FAIL,
  CREATE_COUPON_REQUEST,
  CREATE_COUPON_SUCCESS,
  GETALL_COUPON_FAIL,
  GETALL_COUPON_REQUEST,
  GETALL_COUPON_SUCCESS,
  GET_COUPON_FAIL,
  GET_COUPON_REQUEST,
  GET_COUPON_SUCCESS,
  GET_COUPON_RESET,
  UPDATE_COUPON_FAIL,
  UPDATE_COUPON_REQUEST,
  UPDATE_COUPON_SUCCESS,
  DELETE_COUPON_FAIL,
  DELETE_COUPON_REQUEST,
  DELETE_COUPON_SUCCESS,
} from "./couponTypes";
import { BACK_URI } from "../../config/keys";
import { setAlert, removeAlert } from "../Alert/alert.actions";

export const getAllCoupons = (pagenumber, pagesize) => async (dispatch, getState) => {
  try {
    dispatch({
      type: GETALL_COUPON_REQUEST,
    });

    const {
      userState: { userInfo },
    } = getState();

    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };
    const { data } = await axios.get(
      `${BACK_URI}/coupon?pagenumber=${pagenumber}&pagesize=${pagesize}`,
      config
    );
    dispatch({
      type: GETALL_COUPON_SUCCESS,
      payload: data,
    });
    dispatch({ type: GET_COUPON_RESET });
  } catch (error) {
    dispatch({
      type: GETALL_COUPON_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const getSingleCoupon = (id) => async (dispatch, getState) => {
  try {
    dispatch({
      type: GET_COUPON_REQUEST,
    });

    const {
      userState: { userInfo },
    } = getState();

    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };
    const { data } = await axios.get(`${BACK_URI}/coupon/${id}`, config);
    dispatch({
      type: GET_COUPON_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: GET_COUPON_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const updateCoupon = (id, body) => async (dispatch, getState) => {
  try {
    dispatch({
      type: UPDATE_COUPON_REQUEST,
    });

    const {
      userState: { userInfo },
    } = getState();

    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };
    const { data } = await axios.post(`${BACK_URI}/coupon/${id}`, body, config);
    dispatch({
      type: UPDATE_COUPON_SUCCESS,
      payload: data,
    });
    dispatch(setAlert("Coupon Updated Succesfully", "success", 2000));
  } catch (error) {
    dispatch(setAlert("Coupon Updating Fail", "error", 2500));
    dispatch({
      type: UPDATE_COUPON_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const deleteCoupon = (id, body) => async (dispatch, getState) => {
  try {
    dispatch({
      type: DELETE_COUPON_REQUEST,
    });

    const {
      userState: { userInfo },
    } = getState();

    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };
    const { data } = await axios.post(`${BACK_URI}/coupon/delete/${id}`, body, config);
    dispatch({
      type: DELETE_COUPON_SUCCESS,
      payload: data,
    });
    dispatch(setAlert("Coupon Deleted Succesfully", "success", 2000));
    dispatch(getAllCoupons());
  } catch (error) {
    dispatch(setAlert("", "error", 2500));

    dispatch({
      type: DELETE_COUPON_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const createCoupon = (body) => async (dispatch, getState) => {
  try {
    dispatch({
      type: CREATE_COUPON_REQUEST,
    });
    dispatch(setAlert("", "loading"));
    const {
      userState: { userInfo },
    } = getState();

    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };
    const { data } = await axios.post(`${BACK_URI}/coupon`, body, config);

    dispatch({
      type: CREATE_COUPON_SUCCESS,
      payload: data,
    });
    dispatch(setAlert("Coupon Added Succesfully", "success", 2000));
  } catch (error) {
    dispatch(setAlert("", "error", 2500));

    dispatch({
      type: CREATE_COUPON_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};
