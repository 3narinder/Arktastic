import axios from "axios";
import {
  GET_SYS_SETTINGS_FAIL,
  GET_SYS_SETTINGS_REQUEST,
  GET_SYS_SETTINGS_SUCCESS,
  UPDATE_SYS_SETTINGS_FAIL,
  UPDATE_SYS_SETTINGS_REQUEST,
  UPDATE_SYS_SETTINGS_SUCCESS,
} from "./sysSettingsType";

import { BACK_URI } from "../../config/keys";
import { setAlert } from "../Alert/alert.actions";

export const getSysSettings = (name) => async (dispatch, getState) => {
  try {
    const {
      userState: { userInfo },
    } = getState();
    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };
    dispatch({ type: GET_SYS_SETTINGS_REQUEST });

    const { data } = await axios.get(`${BACK_URI}/settings/${name}`, config);

    dispatch({
      type: GET_SYS_SETTINGS_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: GET_SYS_SETTINGS_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};
export const updateSysSettings = (name, body) => async (dispatch, getState) => {
  try {
    dispatch(setAlert("", "loading"));

    const {
      userState: { userInfo },
    } = getState();
    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };

    dispatch({ type: UPDATE_SYS_SETTINGS_REQUEST });

    const { data } = await axios.put(`${BACK_URI}/settings/${name}`, body, config);

    dispatch({
      type: UPDATE_SYS_SETTINGS_SUCCESS,
      payload: data,
    });
    dispatch(setAlert("Settings Saved Successfully!", "success", 2000));
  } catch (error) {
    dispatch({
      type: UPDATE_SYS_SETTINGS_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};
