import axios from "axios";
import { BACK_URI } from "../../config/keys";
import {
  REVIEW_ADD_REQUEST,
  REVIEW_ADD_FAIL,
  REVIEW_ADD_SUCCESS,
  REVIEW_CHECK_REQUEST,
  REVIEW_CHECK_SUCCESS,
  REVIEW_CHECK_FAIL,
  REVIEW_LIST_REQUEST,
  REVIEW_LIST_SUCCESS,
  REVIEW_LIST_FAIL,
  REVIEW_PRODUCT_LIST_FAIL,
  REVIEW_PRODUCT_LIST_REQUEST,
  REVIEW_PRODUCT_LIST_SUCCESS,
} from "./reviews.types";
import { removeAlert, setAlert } from "../Alert/alert.actions";

export const checkRatingValidation = (productId) => async (dispatch, getState) => {
  try {
    const {
      auth: { customerInfo },
    } = getState();

    // dispatch({ type: REVIEW_CHECK_REQUEST });

    const config = {
      headers: {
        "Content-Type": "application/json",
        Authorization: customerInfo.token,
      },
    };
    const { data } = await axios.post(
      `${BACK_URI}/api/review/checkforeligibility`,
      { productId },
      config
    );
    dispatch({
      type: REVIEW_CHECK_SUCCESS,
      payload: data.message,
    });
  } catch (error) {
    dispatch({
      type: REVIEW_CHECK_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const getRatingsList =
  (productId, pagenumber = 1) =>
  async (dispatch, getState) => {
    try {
      dispatch({ type: REVIEW_LIST_REQUEST });

      // const {
      //   auth: { customerInfo },
      // } = getState();

      // const config = {
      //   headers: {
      //     "Content-Type": "application/json",
      //     Authorization: customerInfo.token,
      //   },
      // };

      let pagenumberq;
      pagenumber && (pagenumberq = `?pagenumber=${pagenumber}`);
      const { data } = await axios.get(
        `${BACK_URI}/api/review/product/${productId}${pagenumberq}&clientside=true`
      );

      dispatch({
        type: REVIEW_LIST_SUCCESS,
        payload: data,
      });
    } catch (error) {
      dispatch({
        type: REVIEW_LIST_FAIL,
        payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
      });
    }
  };

export const addRating = (body) => async (dispatch, getState) => {
  try {
    dispatch({ type: REVIEW_ADD_REQUEST });
    dispatch(setAlert("", "loading"));

    const {
      auth: { customerInfo },
    } = getState();
    const config = {
      headers: {
        "Content-Type": "application/json",
        Authorization: customerInfo.token,
      },
    };
    const { data } = await axios.post(`${BACK_URI}/api/review`, body, config);
    // calling this action to get all the items saved in the DB
    dispatch({
      type: REVIEW_ADD_SUCCESS,
      payload: data.message,
    });

    dispatch(
      setAlert("Review has been sent for moderation, may take few days to appear.", "success", 3000)
    );

    // dispatch(getRatingsList(productId));
    dispatch(checkRatingValidation(productId));
  } catch (error) {
    dispatch({
      type: REVIEW_ADD_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const getRatingProducts = (orderId) => async (dispatch, getState) => {
  try {
    dispatch({ type: REVIEW_PRODUCT_LIST_REQUEST });

    const {
      auth: { customerInfo },
    } = getState();
    const config = {
      headers: {
        "Content-Type": "application/json",
        Authorization: customerInfo.token,
      },
    };
    const { data } = await axios.get(`${BACK_URI}/api/orderproduct/customer/${orderId}`, config);
    // calling this action to get all the items saved in the DB
    dispatch({
      type: REVIEW_PRODUCT_LIST_SUCCESS,
      payload: data,
    });

    // dispatch(checkRatingValidation(productId));
  } catch (error) {
    dispatch({
      type: REVIEW_PRODUCT_LIST_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};
