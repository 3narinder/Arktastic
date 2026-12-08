import axios from "axios";
import {
  ADMIN_CUSTOMER_LIST_REQUEST,
  ADMIN_CUSTOMER_LIST_SUCCESS,
  ADMIN_CUSTOMER_LIST_FAIL,
  DELETE_CUSTOMER_FAIL,
  DELETE_CUSTOMER_REQUEST,
  DELETE_CUSTOMER_SUCCESS,
  GET_CUSTOMER_FAIL,
  GET_CUSTOMER_REQUEST,
  GET_CUSTOMER_SUCCESS,
  UPDATE_CUSTOMER_REQUEST,
  UPDATE_CUSTOMER_SUCCESS,
  UPDATE_CUSTOMER_FAIL,
  CUSTOMER_SEARCH_FAIL,
  CUSTOMER_SEARCH_REQUEST,
  CUSTOMER_SEARCH_SUCCESS,
} from "./customerTypes";
import { BACK_URI } from "../../config/keys";
import { setAlert } from "../Alert/alert.actions";

// /update/:id
export const getCustomerSearch = (search, openBox) => async (dispatch, getState) => {
  try {
    dispatch({ type: CUSTOMER_SEARCH_REQUEST });

    const { data } = await axios.post(`${BACK_URI}/customer/search`, { search });
    // alert(data);
    dispatch({ type: CUSTOMER_SEARCH_SUCCESS, payload: data });
    openBox();
  } catch (error) {
    dispatch({
      type: CUSTOMER_SEARCH_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const updateCustomerDetails = (id, body) => async (dispatch, getState) => {
  try {
    dispatch({ type: UPDATE_CUSTOMER_REQUEST });

    const { data } = await axios.post(`${BACK_URI}/customer/update/${id}`, body);

    dispatch({ type: UPDATE_CUSTOMER_SUCCESS, payload: data });
    dispatch(getCustomerDetails(id));
    dispatch(setAlert("customer Updated", "success", 2500));
  } catch (error) {
    dispatch({
      type: UPDATE_CUSTOMER_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const getCustomerDetails = (id) => async (dispatch, getState) => {
  try {
    dispatch({ type: GET_CUSTOMER_REQUEST });

    const { data } = await axios.get(`${BACK_URI}/customer/getcustomer/${id}`);

    // alert(data);
    dispatch({ type: GET_CUSTOMER_SUCCESS, payload: data });
  } catch (error) {
    dispatch({
      type: GET_CUSTOMER_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const deleteCustomer = (id) => async (dispatch, getState) => {
  try {
    dispatch({ type: DELETE_CUSTOMER_REQUEST });
    const { data } = await axios.get(`${BACK_URI}/customer/delete/${id}`);
    // alert(data);
    dispatch({ type: DELETE_CUSTOMER_SUCCESS, payload: data });

    dispatch(setAlert("customer Deleted", "success", 2500));
  } catch (error) {
    dispatch(setAlert("Customer Deleting Unsuccessful", "error", 2500));
    dispatch({
      type: DELETE_CUSTOMER_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const customerListAdmin =
  (pagenumber, search, datestart, dateend, abandoned) => async (dispatch, getState) => {
    try {
      let searchq, datestartq, dateendq, abandonedq;
      dispatch({
        type: ADMIN_CUSTOMER_LIST_REQUEST,
      });

      const {
        userState: { userInfo },
      } = getState();

      const config = {
        headers: {
          Authorization: userInfo.token,
        },
      };
      search ? (searchq = `&search=${search}`) : (searchq = "");
      datestart ? (datestartq = `&datestart=${datestart}`) : (datestartq = "");

      dateend ? (dateendq = `&dateend=${dateend}`) : (dateendq = "");
      abandoned ? (abandonedq = `&abandoned=${abandoned}`) : (abandonedq = "");

      const { data } = await axios.get(
        `${BACK_URI}/customer/list?pagenumber=${pagenumber}${searchq}${datestartq}${dateendq}${abandonedq}`,
        config
      );
      dispatch({
        type: ADMIN_CUSTOMER_LIST_SUCCESS,
        payload: data,
      });
    } catch (error) {
      dispatch({
        type: ADMIN_CUSTOMER_LIST_FAIL,
        payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
      });
    }
  };
