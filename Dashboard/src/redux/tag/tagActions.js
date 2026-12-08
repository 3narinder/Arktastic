import axios from "axios";
import {
  ADMIN_TAG_LIST_REQUEST,
  ADMIN_TAG_LIST_SUCCESS,
  ADMIN_TAG_LIST_FAIL,
  ADMIN_TAG_CREATE_REQUEST,
  ADMIN_TAG_CREATE_SUCCESS,
  ADMIN_TAG_CREATE_FAIL,
  ADMIN_TAG_READ_REQUEST,
  ADMIN_TAG_READ_SUCCESS,
  ADMIN_TAG_READ_FAIL,
  ADMIN_TAG_UPDATE_REQUEST,
  ADMIN_TAG_UPDATE_SUCCESS,
  ADMIN_TAG_UPDATE_FAIL,
  ADMIN_TAG_UPDATE_RESET,
  ADMIN_INSTANT_OFF_UPDATE_REQUEST,
  ADMIN_INSTANT_OFF_UPDATE_SUCCESS,
  ADMIN_INSTANT_OFF_UPDATE_FAIL,
  ADMIN_ADD_PRODUCT_TAG_REQUEST,
  ADMIN_ADD_PRODUCT_TAG_SUCCESS,
  ADMIN_ADD_PRODUCT_TAG_FAIL,
  ADMIN_ADD_PRODUCTS_TAG_REQUEST,
  ADMIN_ADD_PRODUCTS_TAG_SUCCESS,
  ADMIN_ADD_PRODUCTS_TAG_FAIL,
  ADMIN_REMOVE_PRODUCT_TAG_REQUEST,
  ADMIN_REMOVE_PRODUCT_TAG_SUCCESS,
  ADMIN_REMOVE_PRODUCT_TAG_FAIL,
  ADMIN_REMOVE_PRODUCTS_TAG_REQUEST,
  ADMIN_REMOVE_PRODUCTS_TAG_SUCCESS,
  ADMIN_REMOVE_PRODUCTS_TAG_FAIL,
} from "./tagTypes";
import { BACK_URI } from "../../config/keys";
import { removeAlert, setAlert } from "../Alert/alert.actions";

export const tagList = () => async (dispatch, getState) => {
  try {
    dispatch({
      type: ADMIN_TAG_LIST_REQUEST,
    });

    const {
      userState: { userInfo },
    } = getState();

    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };
    const { data } = await axios.get(`${BACK_URI}/offertag`, config);
    dispatch({
      type: ADMIN_TAG_LIST_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: ADMIN_TAG_LIST_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const tagRemove = (id) => async (dispatch, getState) => {
  try {
    // dispatch({
    //   type: ADMIN_TAG_LIST_REQUEST,
    // });

    const {
      userState: { userInfo },
    } = getState();
    dispatch(setAlert("", "loading"));

    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };
    const { data } = await axios.delete(`${BACK_URI}/offertag/${id}`, config);
    dispatch(tagList());
    dispatch(setAlert("", "success", 2000));
  } catch (error) {
    dispatch(setAlert("", "error", 2500));

    dispatch({
      type: ADMIN_TAG_LIST_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const tagReadAction = (id) => async (dispatch, getState) => {
  try {
    dispatch({
      type: ADMIN_TAG_READ_REQUEST,
    });

    const {
      userState: { userInfo },
    } = getState();

    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };
    const { data } = await axios.get(`${BACK_URI}/offertag/${id}`, config);
    dispatch({
      type: ADMIN_TAG_READ_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch(setAlert("", "error", 2500));

    dispatch({
      type: ADMIN_TAG_READ_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};
export const tagUpdateAction = (obj, singleTag) => async (dispatch, getState) => {
  try {
    dispatch({
      type: ADMIN_TAG_UPDATE_REQUEST,
    });
    dispatch(setAlert("", "loading"));

    const {
      userState: { userInfo },
    } = getState();

    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };
    const { data } = await axios.post(`${BACK_URI}/offertag/${singleTag._id}/update`, obj, config);
    dispatch({
      type: ADMIN_TAG_UPDATE_SUCCESS,
      payload: data,
    });
    dispatch(setAlert("Tags Added", "success", 1000));
    window.location.reload();
  } catch (error) {
    dispatch(setAlert("", "error", 2500));
    dispatch({
      type: ADMIN_TAG_UPDATE_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const tagCreateAction = (obj) => async (dispatch, getState) => {
  try {
    dispatch({
      type: ADMIN_TAG_CREATE_REQUEST,
    });
    dispatch(setAlert("", "loading"));

    const {
      userState: { userInfo },
    } = getState();

    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };
    const { data } = await axios.post(`${BACK_URI}/offertag`, obj, config);
    dispatch({
      type: ADMIN_TAG_CREATE_SUCCESS,
      payload: data,
    });
    dispatch(setAlert("Tag Created", "success", 1000));
  } catch (error) {
    dispatch(setAlert("", "error", 2500));
    dispatch({
      type: ADMIN_TAG_CREATE_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

// export const offUpdate = (obj) => async (dispatch, getState) => {
//   try {
//     dispatch({
//       type: ADMIN_INSTANT_OFF_UPDATE_REQUEST,
//     });
//     dispatch(setAlert("", "loading"));

//     const {
//       userState: { userInfo },
//     } = getState();

//     const config = {
//       headers: {
//         Authorization: userInfo.token,
//       },
//     };
//     const { data } = await axios.post(`${BACK_URI}/product/instantoff`, obj, config);
//     dispatch({
//       type: ADMIN_INSTANT_OFF_UPDATE_SUCCESS,
//       payload: data,
//     });
//     dispatch(setAlert("Tags Added", "success", 1000));
//   } catch (error) {
//     dispatch(setAlert("", "error", 2500));
//     dispatch({
//       type: ADMIN_INSTANT_OFF_UPDATE_FAIL,
//       payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
//     });
//   }
// };

export const addProductsToTag = (id, obj) => async (dispatch, getState) => {
  try {
    dispatch({ type: ADMIN_ADD_PRODUCTS_TAG_REQUEST });
    const {
      userState: { userInfo },
    } = getState();
    dispatch(setAlert("", "loading"));

    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };
    const { data } = await axios.post(`${BACK_URI}/offertag/${id}/products`, obj, config);
    dispatch({
      type: ADMIN_ADD_PRODUCTS_TAG_SUCCESS,
      payload: data,
    });
    dispatch(setAlert("", "success", 2000));
  } catch (error) {
    dispatch(setAlert("", "error", 2500));
    dispatch({
      type: ADMIN_ADD_PRODUCTS_TAG_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

// export const addProductToTag = (id, productId, fetchProducts) => async (dispatch, getState) => {
//   try {
//     dispatch({ type: ADMIN_ADD_PRODUCT_TAG_REQUEST });
//     const {
//       userState: { userInfo },
//     } = getState();
//     dispatch(setAlert("", "loading"));

//     const config = {
//       headers: {
//         Authorization: userInfo.token,
//       },
//     };
//     const { data } = await axios.post(`${BACK_URI}/offertag/${id}/product`, { productId }, config);
//     dispatch({
//       type: ADMIN_ADD_PRODUCT_TAG_SUCCESS,
//       payload: data,
//     });
//     dispatch(setAlert("", "success", 2000));
//     fetchProducts();
//   } catch (error) {
//     dispatch(setAlert("", "error", 2500));
//     dispatch({
//       type: ADMIN_ADD_PRODUCT_TAG_FAIL,
//       payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
//     });
//   }
// };

export const addTagToProducts =
  (id, productIds, FiltersApplied, offerTagExclude, successMsg) => async (dispatch, getState) => {
    try {
      dispatch({ type: ADMIN_ADD_PRODUCTS_TAG_REQUEST });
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
        `${BACK_URI}/offertag/${id}/products`,
        { productIds, FiltersApplied, offerTagExclude },
        config
      );
      dispatch({
        type: ADMIN_ADD_PRODUCTS_TAG_SUCCESS,
        payload: data,
      });
      dispatch(setAlert("", "success", 2000));
      successMsg?.("products Added to Tag SuccessFully");
    } catch (error) {
      dispatch(setAlert("", "error", 2500));
      dispatch({
        type: ADMIN_ADD_PRODUCTS_TAG_FAIL,
        payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
      });
    }
  };

export const removeProductFromTag =
  (id, productIds, fetchProducts, FiltersApplied) => async (dispatch, getState) => {
    try {
      dispatch({ type: ADMIN_REMOVE_PRODUCT_TAG_REQUEST });
      const {
        userState: { userInfo },
      } = getState();
      dispatch(setAlert("", "loading"));

      const { data } = await axios.delete(`${BACK_URI}/offertag/${id}/products`, {
        headers: {
          Authorization: userInfo.token,
        },
        data: { productIds, FiltersApplied },
      });
      dispatch({
        type: ADMIN_REMOVE_PRODUCT_TAG_SUCCESS,
        payload: data,
      });
      dispatch(setAlert("", "success", 2000));
      if (fetchProducts) {
        setTimeout(() => {
          fetchProducts();
        }, 500);
      }
    } catch (error) {
      dispatch(setAlert("", "error", 2500));
      // console.log(error);
      dispatch({
        type: ADMIN_REMOVE_PRODUCT_TAG_FAIL,
        payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
      });
    }
  };

export const clearTagFromAllProducts =
  (id, productIds, fetchProducts, FiltersApplied) => async (dispatch, getState) => {
    try {
      dispatch({ type: ADMIN_REMOVE_PRODUCT_TAG_REQUEST });
      const {
        userState: { userInfo },
      } = getState();
      dispatch(setAlert("", "loading"));

      const { data } = await axios.delete(`${BACK_URI}/offertag/${id}/products/all`, {
        headers: {
          Authorization: userInfo.token,
        },
        // data: { productIds, FiltersApplied },
      });
      dispatch({
        type: ADMIN_REMOVE_PRODUCT_TAG_SUCCESS,
        payload: data,
      });
      dispatch(setAlert("", "success", 2000));
      if (fetchProducts) {
        setTimeout(() => {
          fetchProducts();
        }, 500);
      }
    } catch (error) {
      dispatch(setAlert("", "error", 2500));
      // console.log(error);
      dispatch({
        type: ADMIN_REMOVE_PRODUCT_TAG_FAIL,
        payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
      });
    }
  };
