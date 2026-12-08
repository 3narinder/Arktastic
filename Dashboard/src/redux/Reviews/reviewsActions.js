import axios from "axios";
import {
  GET_ALLREVIEWS_FAIL,
  GET_ALLREVIEWS_REQUEST,
  GET_ALLREVIEWS_SUCCESS,
  GET_SINGLEREVIEW_FAIL,
  GET_SINGLEREVIEW_REQUEST,
  GET_SINGLEREVIEW_SUCCESS,
  UPDATE_REVIEW_FAIL,
  UPDATE_REVIEW_REQUEST,
  UPDATE_REVIEW_SUCCESS,
  CREATE_PRODUCTREVIEW_FAIL,
  CREATE_PRODUCTREVIEW_REQUEST,
  CREATE_PRODUCTREVIEW_SUCCESS,
  GET_PRODUCTREVIEW_FAIL,
  GET_PRODUCTREVIEW_REQUEST,
  GET_PRODUCTREVIEW_SUCCESS,
} from "./reviewsTypes";
import { BACK_URI } from "../../config/keys";
import { removeAlert, setAlert } from "../Alert/alert.actions";

export const getAllReviews =
  (isenabled, sortdirection = -1, pagenumber, pagesize = 30) =>
  async (dispatch, getState) => {
    try {
      dispatch({
        type: GET_ALLREVIEWS_REQUEST,
      });

      let isenabledq, sortdirectionq, pagenumberq, pagesize;
      pagenumber && (pagenumberq = `?pagenumber=${pagenumber}`);
      isenabled ? (isenabledq = `&isenabled=${isenabled}`) : (isenabledq = "");
      sortdirection ? (sortdirectionq = `&sortdirection=${sortdirection}`) : (sortdirectionq = "");
      console.log(`${BACK_URI}/review${pagenumberq}${isenabledq}${sortdirectionq}`);
      const { data } = await axios.get(
        `${BACK_URI}/review${pagenumberq}${isenabledq}${sortdirectionq}`
      );
      dispatch({
        type: GET_ALLREVIEWS_SUCCESS,
        payload: data,
      });
    } catch (error) {
      dispatch({
        type: GET_ALLREVIEWS_FAIL,
        payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
      });
    }
  };

export const getSingleReview = (id) => async (dispatch, getState) => {
  try {
    dispatch({
      type: GET_SINGLEREVIEW_REQUEST,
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

    const { data } = await axios.get(`${BACK_URI}/review/single/${id}`, config);
    dispatch({
      type: GET_SINGLEREVIEW_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: GET_SINGLEREVIEW_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const getProductReview =
  (id, pagenumber = 1) =>
  async (dispatch, getState) => {
    try {
      dispatch({
        type: GET_PRODUCTREVIEW_REQUEST,
      });

      let pagenumberq = `?pagenumber=${pagenumber}`;
      const { data } = await axios.get(`${BACK_URI}/review/product/${id}${pagenumberq}`);
      dispatch({
        type: GET_PRODUCTREVIEW_SUCCESS,
        payload: data,
      });
    } catch (error) {
      dispatch({
        type: GET_PRODUCTREVIEW_FAIL,
        payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
      });
    }
  };

export const createProductReview = (body) => async (dispatch, getState) => {
  try {
    dispatch(setAlert("", "loading"));

    dispatch({
      type: CREATE_PRODUCTREVIEW_REQUEST,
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

    const { data } = await axios.post(`${BACK_URI}/review/`, body, config);
    dispatch({
      type: CREATE_PRODUCTREVIEW_SUCCESS,
      payload: data,
    });
    dispatch(setAlert("Review Updated Successfully", "success", 1500));
    dispatch(getProductReview(body.productId));
  } catch (error) {
    dispatch(setAlert("", "error", 2500));
    dispatch({
      type: CREATE_PRODUCTREVIEW_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const updateSingleReview = (id, body) => async (dispatch, getState) => {
  try {
    dispatch({
      type: UPDATE_REVIEW_REQUEST,
    });

    const {
      userState: { userInfo },
    } = getState();

    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };

    const { data } = await axios.put(`${BACK_URI}/review/single/${id}`, body, config);
    dispatch({
      type: UPDATE_REVIEW_SUCCESS,
      payload: data,
    });
    dispatch(setAlert("Review Updated Successfully", "success", 1500));
    dispatch(getSingleReview(id));
  } catch (error) {
    dispatch(("", "error", 2500));
    dispatch({
      type: UPDATE_REVIEW_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};
