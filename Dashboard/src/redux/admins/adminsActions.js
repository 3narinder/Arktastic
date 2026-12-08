import axios from "axios";
import {
  SADMIN_ADMIN_CREATE_REQUEST,
  SADMIN_ADMIN_CREATE_SUCCESS,
  SADMIN_ADMIN_CREATE_FAIL,
  SADMIN_ADMIN_LIST_REQUEST,
  SADMIN_ADMIN_LIST_SUCCESS,
  SADMIN_ADMIN_LIST_FAIL,
  SADMIN_ADMIN_VIEW_REQUEST,
  SADMIN_ADMIN_VIEW_SUCCESS,
  SADMIN_ADMIN_VIEW_FAIL,
  SADMIN_ADMIN_PERMISSIONS_REQUEST,
  SADMIN_ADMIN_PERMISSIONS_SUCCESS,
  SADMIN_ADMIN_PERMISSIONS_FAIL,
  SADMIN_LOGS_LIST_REQUEST,
  SADMIN_LOGS_LIST_SUCCESS,
  SADMIN_LOGS_LIST_FAIL,
} from "./adminsTypes";
import { BACK_URI } from "../../config/keys";
import { removeAlert, setAlert } from "../Alert/alert.actions";

export const createAdmin = (admin) => async (dispatch, getState) => {
  try {
    dispatch({
      type: SADMIN_ADMIN_CREATE_REQUEST,
    });

    const {
      userState: { userInfo },
    } = getState();

    const config = {
      headers: {
        "Content-Type": "application/json",
        Authorization: userInfo.token,
      },
    };
    const { data } = await axios.post(`${BACK_URI}/admin`, admin, config);
    dispatch({
      type: SADMIN_ADMIN_CREATE_SUCCESS,
      payload: data,
    });
    dispatch(setAlert("Admin Created Successfully", "success", 1500));
  } catch (error) {
    dispatch(setAlert("", "error", 2500));
    dispatch({
      type: SADMIN_ADMIN_CREATE_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const listAdmins = () => async (dispatch, getState) => {
  try {
    dispatch({ type: SADMIN_ADMIN_LIST_REQUEST });
    const {
      userState: { userInfo },
    } = getState();
    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };
    const { data } = await axios.get(`${BACK_URI}/admin/list`, config);
    dispatch({
      type: SADMIN_ADMIN_LIST_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: SADMIN_ADMIN_LIST_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const viewAdmin = (aid) => async (dispatch, getState) => {
  try {
    dispatch({ type: SADMIN_ADMIN_VIEW_REQUEST });
    const {
      userState: { userInfo },
    } = getState();
    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };
    const { data } = await axios.get(`${BACK_URI}/admin/${aid}`, config);
    dispatch({
      type: SADMIN_ADMIN_VIEW_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: SADMIN_ADMIN_VIEW_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const updatePermissions = (adminId, permissions) => async (dispatch, getState) => {
  console.log(adminId, permissions);
  try {
    dispatch({ type: SADMIN_ADMIN_PERMISSIONS_REQUEST });
    const {
      userState: { userInfo },
    } = getState();
    dispatch(setAlert("", "loading"));

    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };
    const { data } = await axios.post(
      `${BACK_URI}/super/permissions`,
      { adminId, permissions },
      config
    );
    dispatch(setAlert("Admin Saved Successfully", "success", 1500));

    dispatch({
      type: SADMIN_ADMIN_PERMISSIONS_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch(setAlert("", "error", 2500));

    dispatch({
      type: SADMIN_ADMIN_PERMISSIONS_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const listLogs =
  (pagesize, pagenumber = 1, datestart, dateend) =>
  async (dispatch, getState) => {
    try {
      dispatch({ type: SADMIN_LOGS_LIST_REQUEST });
      const {
        userState: { userInfo },
      } = getState();

      let pagenumberq, datestartq, dateendq;

      pagenumber ? (pagenumberq = `&pagenumber=${parseInt(pagenumber)}`) : (pagenumberq = "");
      datestart ? (datestartq = `&datestart=${datestart}`) : (datestartq = "");
      dateend ? (dateendq = `&dateend=${dateend}`) : (dateendq = "");

      const config = {
        headers: {
          Authorization: userInfo.token,
        },
      };
      const { data } = await axios.get(
        `${BACK_URI}/super/logs?pagesize=30${pagenumberq}${datestartq}${dateendq}`,
        config
      );
      dispatch({
        type: SADMIN_LOGS_LIST_SUCCESS,
        payload: data,
      });
    } catch (error) {
      dispatch({
        type: SADMIN_LOGS_LIST_FAIL,
        payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
      });
    }
  };
