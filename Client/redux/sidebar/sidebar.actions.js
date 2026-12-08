import axios from "axios";
import { BACK_URI } from "../../config/keys";
import {
  BRANDS_LIST_REQUEST,
  BRANDS_LIST_SUCCESS,
  BRANDS_LIST_FAIL,
  SUBCATEGORY_LIST_REQUEST,
  SUBCATEGORY_LIST_SUCCESS,
  SUBCATEGORY_LIST_FAIL,
  SUBCATEGORY_STATE_REMOVE,
} from "./sidebar.types";

export const listBrands = (type, category) => async (dispatch) => {
  let categoryq;

  category ? (categoryq = `&category=${category}`) : (categoryq = "");
  try {
    dispatch({ type: BRANDS_LIST_REQUEST });
    const { data } = await axios.post(`${BACK_URI}/api/brand/getbrands?brandtype=${type}${categoryq}`);
    dispatch({
      type: BRANDS_LIST_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: BRANDS_LIST_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const listSubCategories = (slug) => async (dispatch) => {
  try {
    dispatch({ type: SUBCATEGORY_LIST_REQUEST });
    const { data } = await axios.get(`${BACK_URI}/api/category/subcategories/${slug}`);
    dispatch({
      type: SUBCATEGORY_LIST_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: SUBCATEGORY_LIST_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const resetSubCategoriesState = () => {
  return {
    type: SUBCATEGORY_STATE_REMOVE,
  };
};
