import axios from "axios";
import {
  ADMIN_COLLECTION_CREATE_REQUEST,
  ADMIN_COLLECTION_CREATE_FAIL,
  ADMIN_COLLECTION_CREATE_SUCCESS,
  ADMIN_COLLECTION_LIST_REQUEST,
  ADMIN_COLLECTION_LIST_FAIL,
  ADMIN_COLLECTION_LIST_SUCCESS,
  ADMIN_COLLECTION_SEARCH_REQUEST,
  ADMIN_COLLECTION_SEARCH_FAIL,
  ADMIN_COLLECTION_SEARCH_SUCCESS,
  ADMIN_COLLECTION_VIEW_REQUEST,
  ADMIN_COLLECTION_VIEW_FAIL,
  ADMIN_COLLECTION_VIEW_SUCCESS,
  ADMIN_COLLECTION_DELETE_REQUEST,
  ADMIN_COLLECTION_DELETE_FAIL,
  ADMIN_COLLECTION_DELETE_SUCCESS,
  ADMIN_COLLECTION_UPDATE_REQUEST,
  ADMIN_COLLECTION_UPDATE_FAIL,
  ADMIN_COLLECTION_UPDATE_SUCCESS,
  ADMIN_ADD_PRODUCT_COLLECTION_REQUEST,
  ADMIN_ADD_PRODUCT_COLLECTION_SUCCESS,
  ADMIN_ADD_PRODUCT_COLLECTION_FAIL,
  ADMIN_ADD_PRODUCTS_COLLECTION_REQUEST,
  ADMIN_ADD_PRODUCTS_COLLECTION_SUCCESS,
  ADMIN_ADD_PRODUCTS_COLLECTION_FAIL,
  ADMIN_REMOVE_PRODUCT_COLLECTION_REQUEST,
  ADMIN_REMOVE_PRODUCT_COLLECTION_SUCCESS,
  ADMIN_REMOVE_PRODUCT_COLLECTION_FAIL,
  ADMIN_REMOVE_PRODUCTS_COLLECTION_REQUEST,
  ADMIN_REMOVE_PRODUCTS_COLLECTION_SUCCESS,
  ADMIN_REMOVE_PRODUCTS_COLLECTION_FAIL,
  ADMIN_ADD_PRODUCTSIDS_COLLECTION_FAIL,
  ADMIN_ADD_PRODUCTSIDS_COLLECTION_REQUEST,
  ADMIN_ADD_PRODUCTSIDS_COLLECTION_SUCCESS,
  ADMIN_ADD_PRODUCTSIDS_COLLECTION_SUCCESS_RESET,
  ADMIN_REMOVE_ALL_PRODUCT_COLLECTION_FAIL,
  ADMIN_REMOVE_ALL_PRODUCT_COLLECTION_REQUEST,
  ADMIN_REMOVE_ALL_PRODUCT_COLLECTION_SUCCESS,
} from "./collectionTypes";
import { BACK_URI } from "../../config/keys";
import { removeAlert, setAlert } from "../Alert/alert.actions";

export const searchCollections = (query) => async (dispatch, getState) => {
  try {
    dispatch({ type: ADMIN_COLLECTION_SEARCH_REQUEST });
    const {
      userState: { userInfo },
    } = getState();

    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };

    const { data } = await axios.get(`${BACK_URI}/collection/search/${query}`, config);

    dispatch({
      type: ADMIN_COLLECTION_SEARCH_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: ADMIN_COLLECTION_SEARCH_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const listCollections =
  (type = null) =>
  async (dispatch, getState) => {
    try {
      let CollectionType;
      dispatch({ type: ADMIN_COLLECTION_LIST_REQUEST });
      const {
        userState: { userInfo },
      } = getState();

      const config = {
        headers: {
          Authorization: userInfo.token,
        },
      };
      type ? (CollectionType = `?type=${type}`) : (CollectionType = "");

      const { data } = await axios.get(`${BACK_URI}/collection${CollectionType}`, config);
      dispatch({
        type: ADMIN_COLLECTION_LIST_SUCCESS,
        payload: data,
      });
    } catch (error) {
      dispatch({
        type: ADMIN_COLLECTION_LIST_FAIL,
        payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
      });
    }
  };

export const viewCollection = (id) => async (dispatch, getState) => {
  try {
    dispatch({ type: ADMIN_COLLECTION_VIEW_REQUEST });
    const {
      userState: { userInfo },
    } = getState();

    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };
    const { data } = await axios.get(`${BACK_URI}/collection/${id}`, config);
    dispatch({
      type: ADMIN_COLLECTION_VIEW_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: ADMIN_COLLECTION_VIEW_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const addCollection = (body) => async (dispatch, getState) => {
  try {
    dispatch({ type: ADMIN_COLLECTION_CREATE_REQUEST });
    const {
      userState: { userInfo },
    } = getState();
    dispatch(setAlert("", "loading"));

    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };
    const { data } = await axios.post(`${BACK_URI}/collection/`, body, config);
    dispatch({
      type: ADMIN_COLLECTION_CREATE_SUCCESS,
      payload: data,
    });
    dispatch(setAlert("Collection Created Successfully", "success", 1500));
  } catch (error) {
    dispatch({
      type: ADMIN_COLLECTION_CREATE_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};
export const addCollectionSilent = (body) => async (dispatch, getState) => {
  try {
    dispatch({ type: ADMIN_COLLECTION_CREATE_REQUEST });
    const {
      userState: { userInfo },
    } = getState();

    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };
    const { data } = await axios.post(`${BACK_URI}/collection/`, body, config);
    dispatch({
      type: ADMIN_COLLECTION_CREATE_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: ADMIN_COLLECTION_CREATE_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};
export const updateCollection = (id, body) => async (dispatch, getState) => {
  try {
    dispatch({ type: ADMIN_COLLECTION_UPDATE_REQUEST });
    const {
      userState: { userInfo },
    } = getState();
    dispatch(setAlert("", "loading"));

    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };
    const { data } = await axios.post(`${BACK_URI}/collection/${id}`, body, config);
    dispatch({
      type: ADMIN_COLLECTION_UPDATE_SUCCESS,
      payload: data,
    });
    dispatch(setAlert("Collection updated Successfully", "success", 1500));
    setTimeout(() => {
      window.location.reload();
    }, 1500);
  } catch (error) {
    dispatch(setAlert("There is an error while updating collection", "error", 2500));
    dispatch({
      type: ADMIN_COLLECTION_UPDATE_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

// export const addProductToCollection = (id, productId, discount) => async (dispatch, getState) => {
//   try {
//     dispatch({ type: ADMIN_ADD_PRODUCT_COLLECTION_REQUEST });
//     const {
//       userState: { userInfo },
//     } = getState();
//     let discountq = "";
//     discount ? (discountq = discount) : (discountq = "");
//     const config = {
//       headers: {
//         Authorization: userInfo.token,
//       },
//     };
//     const { data } = await axios.post(
//       `${BACK_URI}/collection/${id}/product`,
//       { productId, discount },
//       config
//     );
//     dispatch({
//       type: ADMIN_ADD_PRODUCT_COLLECTION_SUCCESS,
//       payload: data,
//     });
//   } catch (error) {
//     dispatch({
//       type: ADMIN_ADD_PRODUCT_COLLECTION_FAIL,
//       payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
//     });
//   }
// };

// export const removeProductFromCollection = (id, productIds) => async (dispatch, getState) => {
//   try {
//     dispatch({ type: ADMIN_REMOVE_PRODUCT_COLLECTION_REQUEST });
//     const {
//       userState: { userInfo },
//     } = getState();

//     dispatch(setAlert("", "loading"));
//     const { data } = await axios.delete(`${BACK_URI}/collection/${id}/products`, {
//       headers: {
//         Authorization: userInfo.token,
//       },
//       data: {
//         productIds,
//       },
//     });
//     dispatch({
//       type: ADMIN_REMOVE_PRODUCT_COLLECTION_SUCCESS,
//       payload: data,
//     });

//     dispatch(setAlert("Product Removed Successfully", "success", 1500));
//   } catch (error) {
//     console.log(error);
//     dispatch({
//       type: ADMIN_REMOVE_PRODUCT_COLLECTION_FAIL,
//       payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
//     });
//   }
// };

export const removeCollection = (id) => async (dispatch, getState) => {
  try {
    dispatch({ type: ADMIN_COLLECTION_DELETE_REQUEST });
    const {
      userState: { userInfo },
    } = getState();

    const { data } = await axios.delete(`${BACK_URI}/collection/${id}`, {
      headers: {
        Authorization: userInfo.token,
      },
    });
    dispatch({
      type: ADMIN_COLLECTION_DELETE_SUCCESS,
      payload: data,
    });
  } catch (error) {
    console.log(error);
    dispatch({
      type: ADMIN_COLLECTION_DELETE_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const addProductsToCollection =
  (id, productIds, FiltersApplied, successMsg) => async (dispatch, getState) => {
    try {
      dispatch({ type: ADMIN_ADD_PRODUCTSIDS_COLLECTION_REQUEST });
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
        `${BACK_URI}/collection/${id}/products`,
        { productIds, FiltersApplied },
        config
      );
      dispatch({
        type: ADMIN_ADD_PRODUCTSIDS_COLLECTION_SUCCESS,
        payload: data,
      });
      dispatch(setAlert("", "success", 2000));
      successMsg?.("products Added to Collection SuccessFully");
    } catch (error) {
      dispatch(setAlert("", "error", 2500));
      dispatch({
        type: ADMIN_ADD_PRODUCTSIDS_COLLECTION_FAIL,
        payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
      });
    }
  };

export const removeProductsFromCollection =
  (id, productIds, FiltersApplied, successMsg) => async (dispatch, getState) => {
    try {
      dispatch({ type: ADMIN_REMOVE_PRODUCTS_COLLECTION_REQUEST });
      const {
        userState: { userInfo },
      } = getState();
      dispatch(setAlert("", "loading"));

      const { data } = await axios.delete(`${BACK_URI}/collection/${id}/products`, {
        headers: {
          Authorization: userInfo.token,
        },
        data: { productIds, FiltersApplied },
      });
      dispatch({
        type: ADMIN_REMOVE_PRODUCTS_COLLECTION_SUCCESS,
        payload: data,
      });
      dispatch(setAlert("", "success", 2000));
    } catch (error) {
      dispatch(setAlert("", "error", 2500));
      // console.log(error);
      dispatch({
        type: ADMIN_REMOVE_PRODUCTS_COLLECTION_FAIL,
        payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
      });
    }
  };

export const removeAllProductFromCollection = (id) => async (dispatch, getState) => {
  try {
    dispatch({ type: ADMIN_REMOVE_ALL_PRODUCT_COLLECTION_REQUEST });
    const {
      userState: { userInfo },
    } = getState();

    dispatch(setAlert("", "loading"));

    const { data } = await axios.delete(`${BACK_URI}/collection/${id}/products/all`, {
      headers: {
        Authorization: userInfo.token,
      },
    });

    dispatch({
      type: ADMIN_REMOVE_ALL_PRODUCT_COLLECTION_SUCCESS,
      payload: data,
    });
    dispatch(setAlert("All Products Removed Successfully", "success", 1500));
  } catch (error) {
    console.log(error);
    dispatch({
      type: ADMIN_REMOVE_ALL_PRODUCT_COLLECTION_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};
