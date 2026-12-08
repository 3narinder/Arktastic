import axios from "axios";

import {
  ROUTINE_CREATE_REQUEST,
  ROUTINE_CREATE_SUCCESS,
  ROUTINE_CREATE_FAIL,
  ROUTINE_LIST_REQUEST,
  ROUTINE_LIST_SUCCESS,
  ROUTINE_LIST_FAIL,
  ROUTINE_PRODUCT_ADD_REQUEST,
  ROUTINE_PRODUCT_ADD_SUCCESS,
  ROUTINE_PRODUCT_ADD_FAIL,
  ROUTINE_SINGLE_REQUEST,
  ROUTINE_SINGLE_SUCCESS,
  ROUTINE_SINGLE_FAIL,
} from "./routineType";

import { BACK_URI } from "../../config/keys";
import { setAlert, removeAlert } from "../Alert/alert.actions";

export const createRoutine = (routine) => async (dispatch, getState) => {
  try {
    dispatch(setAlert("Routine Creation In Progress", "loading"));
    dispatch({
      type: ROUTINE_CREATE_REQUEST,
    });

    const {
      userState: { userInfo },
    } = getState();
    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };

    const { data } = await axios.post(
      `${BACK_URI}/routine/create`,
      routine,
      config
    );
    dispatch({
      type: ROUTINE_CREATE_SUCCESS,
      payload: data,
    });
    data && dispatch(setAlert("Routine Created Successfully", "success", 1500));
    setTimeout(() => {
      window.location.reload();
    }, 1600);
  } catch (error) {
    dispatch(setAlert("", "error", 2500));

    dispatch({
      type: ROUTINE_CREATE_FAIL,
      payload:
        error.response && error.response.data.msg
          ? error.response.data.msg
          : error.msg,
    });
  }
};

export const listRoutine = () => async (dispatch, getState) => {
  try {
    dispatch({ type: ROUTINE_LIST_REQUEST });

    const {
      userState: { userInfo },
    } = getState();
    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };

    const { data } = await axios.get(`${BACK_URI}/routine/list`, config);
    dispatch({
      type: ROUTINE_LIST_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: ROUTINE_LIST_FAIL,
      payload:
        error.response && error.response.data.msg
          ? error.response.data.msg
          : error.msg,
    });
  }
};

export const singleRoutine = (id) => async (dispatch, getState) => {
  try {
    dispatch({ type: ROUTINE_SINGLE_REQUEST });

    const {
      userState: { userInfo },
    } = getState();
    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };

    const { data } = await axios.get(
      `${BACK_URI}/routine/single/${id}`,
      config
    );
    dispatch({
      type: ROUTINE_SINGLE_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: ROUTINE_SINGLE_FAIL,
      payload:
        error.response && error.response.data.msg
          ? error.response.data.msg
          : error.msg,
    });
  }
};

export const addProductToRoutine = (id, obj) => async (dispatch, getState) => {
  try {
    dispatch({ type: ROUTINE_PRODUCT_ADD_REQUEST });

    const {
      userState: { userInfo },
    } = getState();
    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };

    const { data } = await axios.post(
      `${BACK_URI}/routine/addProduct/${id}`,
      obj,
      config
    );
    dispatch({
      type: ROUTINE_PRODUCT_ADD_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: ROUTINE_PRODUCT_ADD_FAIL,
      payload:
        error.response && error.response.data.msg
          ? error.response.data.msg
          : error.msg,
    });
  }
};
