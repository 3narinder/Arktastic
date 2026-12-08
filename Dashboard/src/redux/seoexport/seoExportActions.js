import axios from "axios";
import {
  FACEBOOK_EXPORT_FAIL,
  FACEBOOK_EXPORT_REQUEST,
  FACEBOOK_EXPORT_SUCCESS,
  GOOGLE_EXPORT_FAIL,
  GOOGLE_EXPORT_REQUEST,
  GOOGLE_EXPORT_SUCCESS,
} from "./seoExportTypes";
import { BACK_URI } from "../../config/keys";
import { removeAlert, setAlert } from "../Alert/alert.actions";

export const googleExport = (body) => async (dispatch, getState) => {
  try {
    dispatch({ type: GOOGLE_EXPORT_REQUEST });
    dispatch(setAlert("", "loading"));

    const {
      userState: { userInfo },
    } = getState();

    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };
    const { data } = await axios.post(`${BACK_URI}/export/google`, body, config);
    dispatch({ type: GOOGLE_EXPORT_SUCCESS, payload: data });
    dispatch(setAlert("google export in progress, please check your email", "success", 2000));
  } catch (error) {
    dispatch(setAlert("", "error", 2500));
    dispatch({
      type: GOOGLE_EXPORT_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const facebookExport = (body) => async (dispatch, getState) => {
  try {
    dispatch({ type: FACEBOOK_EXPORT_REQUEST });
    dispatch(setAlert("", "loading"));

    const {
      userState: { userInfo },
    } = getState();
    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };

    const { data } = await axios.post(`${BACK_URI}/export/facebook`, body, config);
    dispatch({ type: FACEBOOK_EXPORT_SUCCESS, payload: data });
    dispatch(setAlert("facebook export in progress, please check your email", "success", 2000));
  } catch (error) {
    dispatch(setAlert("", "error", 2500));
    dispatch({
      type: FACEBOOK_EXPORT_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};
