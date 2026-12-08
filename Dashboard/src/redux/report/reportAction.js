import axios from "axios";
import { BACK_URI } from "../../config/keys";

import {
  REPORT_LIST_REQUEST,
  REPORT_LIST_SUCCESS,
  REPORT_LIST_FAIL,
  ADVANCE_REPORT_REQUEST,
  ADVANCE_REPORT_SUCCESS,
  ADVANCE_REPORT_FAIL,
} from "./reportTypes";

export const reportList = (q) => async (dispatch, getState) => {
  let { reportType, pagenumber, datef } = q;
  try {
    dispatch({ type: REPORT_LIST_REQUEST });
    const {
      userState: { userInfo },
    } = getState();
    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };

    const { data } = await axios.get(
      `${BACK_URI}/report?reportType=${reportType}&pagenumber=${pagenumber}&date=${datef}`,
      config
    );
    dispatch({
      type: REPORT_LIST_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: REPORT_LIST_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const reportAdvance = (body) => async (dispatch, getState) => {
  let { startDate, endDate, sort } = body;
  try {
    dispatch({ type: ADVANCE_REPORT_REQUEST });
    const {
      userState: { userInfo },
    } = getState();
    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };
    const { data } = await axios.get(
      `${BACK_URI}/report/advanced?sort=${sort}&datestart=${startDate}&dateend=${endDate}`,
      config
    );
    dispatch({
      type: ADVANCE_REPORT_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: ADVANCE_REPORT_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};
