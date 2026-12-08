import axios from "axios";
import {
  ADMIN_CREATE_BRAND_REQUEST,
  ADMIN_CREATE_BRAND_SUCCESS,
  ADMIN_CREATE_BRAND_FAIL,
  ADMIN_LIST_BRAND_REQUEST,
  ADMIN_LIST_BRAND_SUCCESS,
  ADMIN_LIST_BRAND_FAIL,
  ADMIN_ALL_BRAND_REQUEST,
  ADMIN_ALL_BRAND_SUCCESS,
  ADMIN_ALL_BRAND_FAIL,
  ADMIN_VIEW_BRAND_REQUEST,
  ADMIN_VIEW_BRAND_SUCCESS,
  ADMIN_VIEW_BRAND_FAIL,
  ADMIN_UPDATE_BRAND_REQUEST,
  ADMIN_UPDATE_BRAND_SUCCESS,
  ADMIN_UPDATE_BRAND_FAIL,
  ADMIN_REMOVE_BRAND_REQUEST,
  ADMIN_REMOVE_BRAND_SUCCESS,
  ADMIN_REMOVE_BRAND_FAIL,
  ADMIN_REFRESH_BRAND_REQUEST,
  ADMIN_REFRESH_BRAND_SUCCESS,
  ADMIN_REFRESH_BRAND_FAIL,
  BRAND_DELETE_REQUEST,
  BRAND_DELETE_SUCCESS,
  BRAND_DELETE_FAIL,
} from "./brandTypes";
import { BACK_URI } from "../../config/keys";
import { removeAlert, setAlert } from "../Alert/alert.actions";

export const listbrands =
  (type, name, sortby, pagenumber, sortdirection) => async (dispatch, getState) => {
    let sortbyq,
      pagenumberq,
      nameq,
      typeq,
      sortdirectionq = "";

    sortby ? (sortbyq = `&sortby=${sortby}`) : (sortbyq = "");
    pagenumber ? (pagenumberq = `?pagenumber=${parseInt(pagenumber)}`) : (pagenumberq = "");
    sortdirection ? (sortdirectionq = `&sortdirection=${sortdirection}`) : (sortdirectionq = "");
    type ? (typeq = `&type=${type}`) : (typeq = "");
    name ? (nameq = `&name=${name}`) : (nameq = "");

    try {
      dispatch({ type: ADMIN_LIST_BRAND_REQUEST });
      const {
        userState: { userInfo },
      } = getState();
      const config = {
        headers: {
          Authorization: userInfo.token,
        },
      };
      const { data } = await axios.get(
        `${BACK_URI}/brand/adminbrand/${pagenumberq}${nameq}${typeq}${sortbyq}${sortdirectionq}`,
        config
      );
      dispatch({
        type: ADMIN_LIST_BRAND_SUCCESS,
        payload: data,
      });
    } catch (error) {
      dispatch({
        type: ADMIN_LIST_BRAND_FAIL,
        payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
      });
    }
  };
export const listallbrands = () => async (dispatch, getState) => {
  try {
    dispatch({ type: ADMIN_ALL_BRAND_REQUEST });
    const {
      userState: { userInfo },
    } = getState();
    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };
    const { data } = await axios.get(`${BACK_URI}/brand/getallbrands/`, config);
    dispatch({
      type: ADMIN_ALL_BRAND_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: ADMIN_ALL_BRAND_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};
export const getBrand = (slug) => async (dispatch, getState) => {
  try {
    dispatch({ type: ADMIN_VIEW_BRAND_REQUEST });
    const {
      userState: { userInfo },
    } = getState();
    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };
    const { data } = await axios.get(`${BACK_URI}/brand/getsinglebrand/${slug}`, config);
    dispatch({
      type: ADMIN_VIEW_BRAND_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: ADMIN_VIEW_BRAND_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const refreshBrand = () => async (dispatch, getState) => {
  try {
    dispatch({ type: ADMIN_REFRESH_BRAND_REQUEST });
    dispatch(setAlert("Proccessing brands (might take a minute)", "loading"));
    const {
      userState: { userInfo },
    } = getState();
    const config = {
      headers: {
        "Content-Type": "application/json",
        Authorization: userInfo.token,
      },
    };

    const { data } = await axios.put(`${BACK_URI}/brand/adminbrand/`, {}, config);
    dispatch({
      type: ADMIN_REFRESH_BRAND_SUCCESS,
      payload: data,
    });
    dispatch(setAlert("Brands Updated", "success", 2500));
  } catch (error) {
    dispatch(setAlert("", "error", 2500));
    dispatch({
      type: ADMIN_REFRESH_BRAND_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};
export const updateBrand = (bid, brand) => async (dispatch, getState) => {
  try {
    dispatch({
      type: ADMIN_UPDATE_BRAND_REQUEST,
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
    const { data } = await axios.put(`${BACK_URI}/brand/adminbrand/${bid}`, brand, config);
    dispatch({
      type: ADMIN_UPDATE_BRAND_SUCCESS,
      payload: data,
    });
    dispatch(setAlert("Merchant Updated Successfully", "success", 1500));
  } catch (error) {
    dispatch(setAlert("", "error", 2500));
    dispatch({
      type: ADMIN_UPDATE_BRAND_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const viewBrand = (bid) => async (dispatch, getState) => {
  try {
    dispatch({ type: ADMIN_VIEW_BRAND_REQUEST });
    const {
      userState: { userInfo },
    } = getState();
    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };
    const { data } = await axios.get(`${BACK_URI}/brand/adminbrand/${bid}`, config);
    dispatch({
      type: ADMIN_VIEW_BRAND_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: ADMIN_VIEW_BRAND_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const removeBrand = (mid, brandId) => async (dispatch, getState) => {
  try {
    dispatch({
      type: ADMIN_REMOVE_BRAND_REQUEST,
    });

    const {
      userState: { userInfo },
    } = getState();

    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };
    const { data } = await axios.put(
      `${BACK_URI}/admin/merchant/removebrand/${mid}`,
      { brandId },
      config
    );
    dispatch({
      type: ADMIN_REMOVE_BRAND_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: ADMIN_REMOVE_BRAND_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const createBrand = (brand) => async (dispatch, getState) => {
  try {
    dispatch(setAlert("", "loading"));

    dispatch({
      type: ADMIN_CREATE_BRAND_REQUEST,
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
    const { data } = await axios.post(`${BACK_URI}/brand/adminbrand/`, brand, config);
    dispatch({
      type: ADMIN_CREATE_BRAND_SUCCESS,
      payload: data,
    });
    dispatch({ type: "ADMIN_CREATE_BRAND_RESET" });
    dispatch(setAlert("brand created Successfully", "success", 1500));
    // setTimeout(() => {
    //   window.location.reload()
    // }, 1500);
  } catch (error) {
    dispatch(setAlert("", "error", 2500));
    dispatch({
      type: ADMIN_CREATE_BRAND_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

//!! deleteing brand from all merchant
export const deleteBrandFromAll = (brandId) => async (dispatch, getState) => {
  try {
    dispatch({
      type: BRAND_DELETE_REQUEST,
    });
    const {
      userState: { userInfo },
    } = getState();

    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };
    const { data } = await axios.post(`${BACK_URI}/brand/remove/${brandId}`, {}, config);
    dispatch({
      type: BRAND_DELETE_SUCCESS,
      payload: data,
    });
    dispatch(setAlert("brand deleted Successfully", "success", 1500));
    dispatch(listbrands("name", 1, "asc"));
  } catch (error) {
    dispatch(setAlert("", "error", 2500));
    dispatch({
      type: BRAND_DELETE_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};
