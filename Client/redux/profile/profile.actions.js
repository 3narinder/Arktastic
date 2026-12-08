import axios from "axios";
import { BACK_URI } from "../../config/keys";
import {
  GET_PROFILE_REQUEST,
  GET_PROFILE_SUCCESS,
  GET_PROFILE_FAIL,
  GET_ADDRESS_REQUEST,
  GET_ADDRESS_SUCCESS,
  GET_ADDRESS_FAIL,
  GET_SINGLE_ADDRESS_REQUEST,
  GET_SINGLE_ADDRESS_SUCCESS,
  GET_SINGLE_ADDRESS_FAIL,
  GET_SINGLE_ADDRESS_RESET,
  SET_ADDRESS_REQUEST,
  SET_ADDRESS_SUCCESS,
  SET_ADDRESS_FAIL,
  ADDRESS_CREATE_REQUEST,
  ADDRESS_CREATE_SUCCESS,
  ADDRESS_CREATE_FAIL,
  WISHLIST_ADD_REQUEST,
  WISHLIST_ADD_SUCCESS,
  WISHLIST_ADD_FAIL,
  WISHLIST_DELETE_REQUEST,
  WISHLIST_DELETE_SUCCESS,
  WISHLIST_DELETE_FAIL,
  GET_ORDER_REQUEST,
  GET_ORDER_SUCCESS,
  GET_ORDER_FAIL,
  GET_PER_ORDER_REQUEST,
  GET_PER_ORDER_SUCCESS,
  GET_PER_ORDER_FAIL,
  GET_SINGLE_ORDER_REQUEST,
  GET_SINGLE_ORDER_SUCCESS,
  GET_SINGLE_ORDER_FAIL,
  GET_SINGLE_ORDER_RESET,
  RETURN_REQUEST_REQUEST,
  RETURN_REQUEST_SUCCESS,
  RETURN_REQUEST_FAIL,
} from "./profile.types";
import { setAlert } from "../Alert/alert.actions";
import { isEmpty } from "../../helpers/lodash";
export const getProfile = () => async (dispatch, getState) => {
  try {
    const {
      auth: { customerInfo },
    } = getState();
    if (isEmpty(customerInfo)) {
      return;
    }

    dispatch({ type: GET_PROFILE_REQUEST });

    const config = {
      headers: {
        "Content-Type": "application/json",
        Authorization: customerInfo.token,
      },
    };

    const { data } = await axios.get(`${BACK_URI}/api/customer/detail/`, config);
    dispatch({
      type: GET_PROFILE_SUCCESS,
      payload: data,
    });
    dispatch({ type: GET_SINGLE_ADDRESS_RESET });
    localStorage.removeItem("profile");
    localStorage.setItem("profile", JSON.stringify(data));
  } catch (error) {
    dispatch({
      type: GET_PROFILE_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const getAddress = () => async (dispatch, getState) => {
  try {
    const {
      auth: { customerInfo },
    } = getState();
    if (isEmpty(customerInfo)) {
      return;
    }

    dispatch({ type: GET_ADDRESS_REQUEST });

    const config = {
      headers: {
        "Content-Type": "application/json",
        Authorization: customerInfo.token,
      },
    };

    const { data } = await axios.get(`${BACK_URI}/api/address`, config);
    dispatch({
      type: GET_ADDRESS_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: GET_ADDRESS_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const getSingleAddress = (id) => async (dispatch, getState) => {
  try {
    const {
      auth: { customerInfo },
    } = getState();
    if (isEmpty(customerInfo)) {
      return;
    }

    dispatch({ type: GET_SINGLE_ADDRESS_REQUEST });

    const config = {
      headers: {
        "Content-Type": "application/json",
        Authorization: customerInfo.token,
      },
    };

    const { data } = await axios.get(`${BACK_URI}/api/address/single/${id}`, config);
    dispatch({
      type: GET_SINGLE_ADDRESS_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: GET_SINGLE_ADDRESS_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const setAddress = (id, address) => async (dispatch, getState) => {
  try {
    const {
      auth: { customerInfo },
    } = getState();
    if (isEmpty(customerInfo)) {
      return;
    }

    dispatch({ type: SET_ADDRESS_REQUEST });

    const config = {
      headers: {
        "Content-Type": "application/json",
        Authorization: customerInfo.token,
      },
    };

    const { data } = await axios.put(`${BACK_URI}/api/address/single/${id}`, address, config);
    dispatch({
      type: SET_ADDRESS_SUCCESS,
      payload: data,
    });
    dispatch(getProfile());
  } catch (error) {
    dispatch({
      type: SET_ADDRESS_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const createAddress = (address) => async (dispatch, getState) => {
  try {
    const {
      auth: { customerInfo },
    } = getState();
    if (isEmpty(customerInfo)) {
      dispatch({
        type: "ADDRESS_ADD_SUCCESS",
        payload: address,
      });
      return;
    }
    dispatch({ type: ADDRESS_CREATE_REQUEST });

    const config = {
      headers: {
        "Content-Type": "application/json",
        Authorization: customerInfo.token,
      },
    };

    const { data } = await axios.post(`${BACK_URI}/api/address/`, address, config);
    data && dispatch(getProfile());

    dispatch({
      type: ADDRESS_CREATE_SUCCESS,
      payload: data.message,
    });

    dispatch(setAlert("Profile Updated", "success", 2500));
  } catch (error) {
    dispatch({
      type: ADDRESS_CREATE_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const addItemWishlist = (id) => async (dispatch, getState) => {
  try {
    const {
      auth: { customerInfo },
    } = getState();
    if (isEmpty(customerInfo)) {
      return;
    }
    dispatch({ type: WISHLIST_ADD_REQUEST });

    const config = {
      headers: {
        "Content-Type": "application/json",
        Authorization: customerInfo.token,
      },
    };

    const { data } = await axios.post(`${BACK_URI}/api/customer/wishlist/${id}`, {}, config);

    dispatch({
      type: WISHLIST_ADD_SUCCESS,
      payload: data.msg,
    });
    // dispatch(getItemWishlist());
    dispatch(getProfile());
    // need to check the message as... message can be " product already exist"
    dispatch(setAlert("Product Wishlisted", "success", 1500));
  } catch (error) {
    {
      dispatch({
        type: WISHLIST_ADD_FAIL,
        payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
      });
    }
  }
};

export const deleteItemWishlist = (id) => async (dispatch, getState) => {
  try {
    const {
      auth: { customerInfo },
    } = getState();
    if (isEmpty(customerInfo)) {
      return;
    }
    dispatch({
      type: WISHLIST_DELETE_REQUEST,
    });

    const config = {
      headers: {
        "Content-Type": "application/json",
        Authorization: customerInfo.token,
      },
    };
    const { data } = await axios.delete(`${BACK_URI}/api/customer/wishlist/${id}`, config);
    dispatch({
      type: WISHLIST_DELETE_SUCCESS,
      payload: data.message,
    });
    dispatch(getProfile());
    dispatch(setAlert("Product Removed", "success", 1500));
  } catch (error) {
    {
      dispatch({
        type: WISHLIST_DELETE_FAIL,
        payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
      });
    }
  }
};

export const getOrder = () => async (dispatch, getState) => {
  try {
    const {
      auth: { customerInfo },
    } = getState();
    if (isEmpty(customerInfo)) {
      return;
    }

    dispatch({ type: GET_ORDER_REQUEST });

    const config = {
      headers: {
        Authorization: customerInfo.token,
      },
    };

    const { data } = await axios.get(`${BACK_URI}/api/order/listorder/`, config);
    dispatch({
      type: GET_ORDER_SUCCESS,
      payload: data,
    });
    dispatch({ type: GET_SINGLE_ORDER_RESET });
  } catch (error) {
    console.log(error);
    dispatch({
      type: GET_ORDER_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const getSingleOrder = (id) => async (dispatch, getState) => {
  try {
    const {
      auth: { customerInfo },
    } = getState();
    if (isEmpty(customerInfo)) {
      return;
    }

    dispatch({ type: GET_SINGLE_ORDER_REQUEST });

    const config = {
      headers: {
        Authorization: customerInfo.token,
      },
    };

    const { data } = await axios.get(`${BACK_URI}/api/orderproduct/customer/${id}`, config);
    dispatch({
      type: GET_SINGLE_ORDER_SUCCESS,
      payload: data,
    });
  } catch (error) {
    console.log(error);
    dispatch({
      type: GET_SINGLE_ORDER_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};
export const getPerOrder = (id) => async (dispatch, getState) => {
  try {
    const {
      auth: { customerInfo },
    } = getState();
    if (isEmpty(customerInfo)) {
      return;
    }

    dispatch({ type: GET_PER_ORDER_REQUEST });

    const config = {
      headers: {
        Authorization: customerInfo.token,
      },
    };

    const { data } = await axios.get(`${BACK_URI}/api/orderproduct/single/${id}`, config);
    dispatch({
      type: GET_PER_ORDER_SUCCESS,
      payload: data,
    });
  } catch (error) {
    console.log(error);
    dispatch({
      type: GET_PER_ORDER_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const returnRequest = (id, email, firstName, reason) => async (dispatch, getState) => {
  try {
    const {
      auth: { customerInfo },
    } = getState();
    if (isEmpty(customerInfo)) {
      return;
    }
    dispatch(setAlert("", "loading"));
    dispatch({ type: RETURN_REQUEST_REQUEST });

    const config = {
      headers: {
        Authorization: customerInfo.token,
      },
    };
    const { data } = await axios.post(
      `${BACK_URI}/api/orderproduct/returnrequest/${id}`,
      { email, reason, firstName },
      config
    );
    dispatch({
      type: RETURN_REQUEST_SUCCESS,
      payload: data,
    });
    dispatch(getPerOrder(id));
    dispatch(setAlert("Request Sent, we will get back to you via email", "success", 3500));
  } catch (error) {
    console.log(error);
    dispatch({
      type: RETURN_REQUEST_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};
