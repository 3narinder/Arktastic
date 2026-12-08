import axios from "axios";
import { BACK_URI } from "../../config/keys";
import {
  PRODUCTS_LIST_REQUEST,
  PRODUCTS_LIST_SUCCESS,
  PRODUCTS_LIST_FAIL,
  SEARCH_LIST_REQUEST,
  SEARCH_LIST_SUCCESS,
  SEARCH_LIST_FAIL,
  PRODUCT_GET_REQUEST,
  PRODUCT_GET_SUCCESS,
  PRODUCT_GET_FAIL,
  WOMEN_PRODUCT_GET_REQUEST,
  WOMEN_PRODUCT_GET_SUCCESS,
  WOMEN_PRODUCT_GET_FAIL,
  MEN_PRODUCT_GET_REQUEST,
  MEN_PRODUCT_GET_SUCCESS,
  MEN_PRODUCT_GET_FAIL,
} from "./products.types";
import { removeAlert, setAlert } from "../Alert/alert.actions";

const parseQueries = (body, queries) => {
  delete queries.slug;
  let output = "";

  Object.keys(body).forEach((key) => {
    if (body[key].length > 0) {
      if (output.length === 0) {
        output += "?" + key + "=" + body[key];
      } else {
        output += "&" + key + "=" + body[key];
      }
    }
  });
  Object.keys(queries).forEach((key) => {
    if (queries[key].length > 0) {
      if (output.length === 0) {
        output += "?" + key + "=" + queries[key];
      } else {
        output += "&" + key + "=" + queries[key];
      }
    }
  });
  return output;
};

export const productList = (body, queries) => async (dispatch) => {
  try {
    dispatch({ type: PRODUCTS_LIST_REQUEST });
    const { data } = await axios.get(
      `${BACK_URI}/api/product/search/search${parseQueries(body, queries)}`
    );
    dispatch({
      type: PRODUCTS_LIST_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: PRODUCTS_LIST_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const getSearchList = (query) => async (dispatch) => {
  try {
    dispatch({ type: SEARCH_LIST_REQUEST });
    const { data } = await axios.get(`${BACK_URI}/api/product/search/?search=${query}`);
    dispatch({
      type: SEARCH_LIST_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: SEARCH_LIST_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const getSingleProduct = (slug) => async (dispatch) => {
  try {
    dispatch({ type: PRODUCT_GET_REQUEST });

    const { data } = await axios.get(`${BACK_URI}/api/product/slug/${slug}`);

    dispatch({
      type: PRODUCT_GET_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: PRODUCT_GET_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};
