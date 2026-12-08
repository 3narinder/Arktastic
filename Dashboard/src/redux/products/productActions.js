import axios from "axios";
import {
  MERCHANT_PRODUCT_LIST_REQUEST,
  MERCHANT_PRODUCT_LIST_SUCCESS,
  MERCHANT_PRODUCT_LIST_FAIL,
  MERCHANT_PRODUCT_CREATE_REQUEST,
  MERCHANT_PRODUCT_CREATE_SUCCESS,
  MERCHANT_PRODUCT_CREATE_FAIL,
  MERCHANT_PRODUCT_DELETE_REQUEST,
  MERCHANT_PRODUCT_DELETE_SUCCESS,
  MERCHANT_PRODUCT_DELETE_FAIL,
  MERCHANT_PRODUCT_DETAILS_REQUEST,
  MERCHANT_PRODUCT_DETAILS_SUCCESS,
  MERCHANT_PRODUCT_DETAILS_FAIL,
  MERCHANT_PRODUCT_STOCK_CHANGE_REQUEST,
  MERCHANT_PRODUCT_STOCK_CHANGE_SUCCESS,
  MERCHANT_PRODUCT_STOCK_CHANGE_FAIL,
  MERCHANT_PRODUCT_BULK_APPLY_REQUEST,
  MERCHANT_PRODUCT_BULK_APPLY_SUCCESS,
  MERCHANT_PRODUCT_BULK_APPLY_FAIL,
  MERCHANT_PRODUCT_BULK_APPLY_RESET,
  SIZES_CREATE_REQUEST,
  SIZES_CREATE_SUCCESS,
  SIZES_CREATE_FAIL,
  SIZES_UPDATE_REQUEST,
  SIZES_UPDATE_SUCCESS,
  SIZES_UPDATE_FAIL,
  STOCK_CHECK_REQUEST,
  STOCK_CHECK_SUCCESS,
  STOCK_CHECK_FAIL,
  MERCHANT_PRODUCT_UPDATE_REQUEST,
  MERCHANT_PRODUCT_UPDATE_SUCCESS,
  MERCHANT_PRODUCT_UPDATE_FAIL,
  // admin types
  ADMIN_APPROVE_PRODUCT_REQUEST,
  ADMIN_APPROVE_PRODUCT_SUCCESS,
  ADMIN_APPROVE_PRODUCT_FAIL,
  SEARCH_PRODUCT_REQUEST,
  SEARCH_PRODUCT_SUCCESS,
  SEARCH_PRODUCT_FAIL,
  MERCHANT_PRODUCT_VALIDATE_REQUEST,
  MERCHANT_PRODUCT_VALIDATE_SUCCESS,
  MERCHANT_PRODUCT_VALIDATE_FAIL,
  SIZES_UPDATE_RESET,
  ADMIN_CUSTOM_PRODUCTSEXPORT_FAIL,
  ADMIN_CUSTOM_PRODUCTSEXPORT_REQUEST,
  ADMIN_CUSTOM_PRODUCTSEXPORT_RESET,
  ADMIN_CUSTOM_PRODUCTSEXPORT_SUCCESS,
  PRODUCT_CUSTOMER_REQUEST,
  PRODUCT_CUSTOMER_SUCCESS,
  PRODUCT_CUSTOMER_FAIL,
} from "./productTypes";
import { BACK_URI } from "../../config/keys";
import { setAlert, removeAlert } from "../Alert/alert.actions";
import { QueryGenerator } from "../../helpers/redux.utilities";

export const createProduct = (product) => async (dispatch, getState) => {
  try {
    dispatch(setAlert("Product Creation In Progress", "loading"));
    dispatch({
      type: MERCHANT_PRODUCT_CREATE_REQUEST,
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
    const { data } = await axios.post(`${BACK_URI}/product/`, product, config);
    dispatch({
      type: MERCHANT_PRODUCT_CREATE_SUCCESS,
      payload: data,
    });
    data && dispatch(setAlert("Product Created Successfully", "success", 1500));
    setTimeout(() => {
      window.location.reload();
    }, 1600);
  } catch (error) {
    dispatch(setAlert("", "error", 2500));

    dispatch({
      type: MERCHANT_PRODUCT_CREATE_FAIL,
      payload:
        error.response && error.response.data.msg
          ? error.response.data.msg
          : error.msg,
    });
  }
};

export const listProducts =
  (
    search,
    pagesize,
    pagenumber = 1,
    merchant,
    draft,
    brandSlug,
    subcategory,
    type,
    status,
    category,
    department,
    collection,
    tag,
    sortby,
    sortdir,
    itemType,
    productcategory,
    producttype,
    ingredient,
    strap,
    skin,
    gtin,
    isUnlimitedStock,
    routine
    // league
  ) =>
  async (dispatch, getState) => {
    try {
      dispatch({ type: MERCHANT_PRODUCT_LIST_REQUEST });
      const {
        userState: { userInfo },
      } = getState();
      let query = await QueryGenerator({
        search: search?.length > 2 ? search : null,
        pagenumber,
        pagesize,
        merchant,
        brandSlug,
        subcategory,
        type,
        draft,
        status,
        category,
        collection,
        tag,
        sortby,
        sortdir,
        department,
        itemType,
        productcategory,
        producttype,
        strap,
        skin,
        ingredient,
        gtin,
        isUnlimitedStock,
        routine,
      });

      const config = {
        headers: {
          Authorization: userInfo.token,
        },
      };
      const { data } = await axios.get(
        `${BACK_URI}/product/search/dashboard${query}`,
        config
      );
      dispatch({
        type: MERCHANT_PRODUCT_LIST_SUCCESS,
        payload: data,
      });
      dispatch({ type: MERCHANT_PRODUCT_BULK_APPLY_RESET });
      dispatch({ type: SIZES_UPDATE_RESET });
    } catch (error) {
      dispatch({
        type: MERCHANT_PRODUCT_LIST_FAIL,
        payload:
          error.response && error.response.data.msg
            ? error.response.data.msg
            : error.msg,
      });
    }
  };

export const updateProduct = (product, mid) => async (dispatch, getState) => {
  try {
    let midq = "";

    mid ? (midq = `?mid=${mid}`) : (midq = "");
    dispatch({
      type: MERCHANT_PRODUCT_UPDATE_REQUEST,
    });

    const {
      userState: { userInfo },
    } = getState();
    dispatch(setAlert("updating Product", "loading"));
    const config = {
      headers: {
        "Content-Type": "application/json",
        Authorization: userInfo.token,
      },
    };

    const { data } = await axios.put(
      `${BACK_URI}/product/single/${product.id}${midq}`,
      product,
      config
    );
    dispatch(setAlert("product updated", "success", 1500));
    dispatch({
      type: MERCHANT_PRODUCT_UPDATE_SUCCESS,
      payload: data.message,
    });
  } catch (error) {
    dispatch({
      type: MERCHANT_PRODUCT_UPDATE_FAIL,
      payload:
        error.response && error.response.data.msg
          ? error.response.data.msg
          : error.msg,
    });
  }
};

export const listproductDetails = (id, mid) => async (dispatch, getState) => {
  let midq = "";

  mid ? (midq = `?mid=${mid}`) : (midq = "");
  try {
    dispatch({ type: MERCHANT_PRODUCT_DETAILS_REQUEST });
    const {
      userState: { userInfo },
    } = getState();

    const config = {
      headers: {
        "Content-Type": "application/json",
        Authorization: userInfo.token,
      },
    };
    const { data } = await axios.get(
      `${BACK_URI}/product/single/${id}${midq}`,
      config
    );

    dispatch({
      type: MERCHANT_PRODUCT_DETAILS_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: MERCHANT_PRODUCT_DETAILS_FAIL,
      payload:
        error.response && error.response.data.msg
          ? error.response.data.msg
          : error.msg,
    });
  }
};

export const createSizes = (product) => async (dispatch, getState) => {
  try {
    dispatch({
      type: SIZES_CREATE_REQUEST,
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

    const { data } = await axios.post(
      `${BACK_URI}/merchant/sizes/${product.id}`,
      product,
      config
    );

    dispatch({
      type: SIZES_CREATE_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: SIZES_CREATE_FAIL,
      payload:
        error.response && error.response.data.msg
          ? error.response.data.msg
          : error.msg,
    });
  }
};
export const updateSize = (size) => async (dispatch, getState) => {
  try {
    dispatch({
      type: SIZES_UPDATE_REQUEST,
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

    const { data } = await axios.put(
      `${BACK_URI}/merchant/sizes/${size.id}`,
      size,
      config
    );

    dispatch({
      type: SIZES_UPDATE_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: SIZES_UPDATE_FAIL,
      payload:
        error.response && error.response.data.msg
          ? error.response.data.msg
          : error.msg,
    });
  }
};

export const deleteProduct = (id, mid) => async (dispatch, getState) => {
  try {
    let midq = "";
    dispatch(setAlert("", "loading"));
    mid ? (midq = `?mid=${mid}`) : (midq = "");
    dispatch({
      type: MERCHANT_PRODUCT_DELETE_REQUEST,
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

    await axios.delete(`${BACK_URI}/product/single/${id}${midq}`, config);

    dispatch({
      type: MERCHANT_PRODUCT_DELETE_SUCCESS,
    });
    dispatch(setAlert("Product Deleted SuccesFully", "success", 1500));
  } catch (error) {
    dispatch({
      type: MERCHANT_PRODUCT_DELETE_FAIL,
      payload:
        error.response && error.response.data.msg
          ? error.response.data.msg
          : error.msg,
    });
  }
};

// export const bulkApplyProducts = (obj) => async (dispatch, getState) => {
//   try {
//     dispatch({ type: MERCHANT_PRODUCT_BULK_APPLY_REQUEST });
//     const {
//       userState: { userInfo },
//     } = getState();
//     const config = {
//       headers: {
//         Authorization: userInfo.token,
//       },
//     };
//     const { data } = await axios.put(`${BACK_URI}/product/bulkoperations`, obj, config);
//     dispatch({
//       type: MERCHANT_PRODUCT_BULK_APPLY_SUCCESS,
//       payload: data,
//     });
//   } catch (error) {
//     dispatch({
//       type: MERCHANT_PRODUCT_BULK_APPLY_FAIL,
//       payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
//     });
//   }
// };

// export const approveProduct = (id, price, mrp) => async (dispatch, getState) => {
//   try {
//     dispatch({ type: ADMIN_APPROVE_PRODUCT_REQUEST });
//     const {
//       userState: { userInfo },
//     } = getState();

//     const config = {
//       headers: {
//         "Content-Type": "application/json",
//         Authorization: userInfo.token,
//       },
//     };
//     const { data } = await axios.put(`${BACK_URI}/product/approve/${id}`, { price, mrp }, config);
//     dispatch({
//       type: ADMIN_APPROVE_PRODUCT_SUCCESS,
//       payload: data,
//     });
//   } catch (error) {
//     dispatch({
//       type: ADMIN_APPROVE_PRODUCT_FAIL,
//       payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
//     });
//   }
// };

export const searchProducts = (search) => async (dispatch, getState) => {
  try {
    dispatch({ type: SEARCH_PRODUCT_REQUEST });
    const {
      userState: { userInfo },
    } = getState();

    const config = {
      headers: {
        "Content-Type": "application/json",
        Authorization: userInfo.token,
      },
    };
    const { data } = await axios.get(
      `${BACK_URI}/product/search/all?search=${search}&pagesize=6`,
      config
    );
    dispatch({
      type: SEARCH_PRODUCT_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: SEARCH_PRODUCT_FAIL,
      payload:
        error.response && error.response.data.msg
          ? error.response.data.msg
          : error.msg,
    });
  }
};

export const stockChange = (id) => async (dispatch, getState) => {
  try {
    dispatch({ type: MERCHANT_PRODUCT_STOCK_CHANGE_REQUEST });
    const {
      userState: { userInfo },
    } = getState();
    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };
    const { data } = await axios.get(
      `${BACK_URI}/merchant/stock/${id}`,
      config
    );
    dispatch({
      type: MERCHANT_PRODUCT_STOCK_CHANGE_SUCCESS,
      payload: data,
    });
    dispatch(setAlert("", "loading", 1500));
  } catch (error) {
    dispatch(setAlert("", "error", 2500));
    dispatch({
      type: MERCHANT_PRODUCT_STOCK_CHANGE_FAIL,
      payload:
        error.response && error.response.data.msg
          ? error.response.data.msg
          : error.msg,
    });
  }
};

export const validateProduct = (product) => async (dispatch, getState) => {
  try {
    dispatch(setAlert("Validating Data", "loading", 1500));
    dispatch({ type: MERCHANT_PRODUCT_VALIDATE_REQUEST });
    const {
      userState: { userInfo },
    } = getState();
    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };
    const { data } = await axios.post(
      `${BACK_URI}/product/checkforproductduplicates`,
      product,
      config
    );
    dispatch({
      type: MERCHANT_PRODUCT_VALIDATE_SUCCESS,
      payload: data,
    });
    if (data == "") {
      dispatch(createProduct(product));
    } else {
      dispatch(setAlert("", "error", 2500));
    }
  } catch (error) {
    dispatch(setAlert("", "error", 2500));
    dispatch({
      type: MERCHANT_PRODUCT_VALIDATE_FAIL,
      payload:
        error.response && error.response.data.msg
          ? error.response.data.msg
          : error.msg,
    });
  }
};

export const customProductExport =
  (query, body) => async (dispatch, getState) => {
    try {
      dispatch(setAlert("", "loading", 1500));
      dispatch({ type: ADMIN_CUSTOM_PRODUCTSEXPORT_REQUEST });

      const {
        userState: { userInfo },
      } = getState();
      const config = {
        headers: {
          Authorization: userInfo.token,
        },
      };
      const { data } = await axios.post(
        `${BACK_URI}/export/products/customexport${query}`,
        body,
        config
      );

      dispatch({
        type: ADMIN_CUSTOM_PRODUCTSEXPORT_SUCCESS,
        payload: data,
      });

      dispatch(setAlert("Product Export Sent SuccesFully", "success", 1500));
    } catch (error) {
      dispatch(setAlert("", "error", 2500));
      dispatch({
        type: ADMIN_CUSTOM_PRODUCTSEXPORT_FAIL,
        payload:
          error.response && error.response.data.msg
            ? error.response.data.msg
            : error.msg,
      });
    }
  };

export const stockCheck = (productIds) => async (dispatch) => {
  try {
    dispatch({ type: STOCK_CHECK_REQUEST });
    const { data } = await axios.post(`${BACK_URI}/product/stock`, {
      productIds,
    });
    dispatch({
      type: STOCK_CHECK_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: STOCK_CHECK_FAIL,
      payload:
        error.response && error.response.data.msg
          ? error.response.data.msg
          : error.msg,
    });
  }
};

export const bulkApplyUnlimitedStock = (body) => async (dispatch, getState) => {
  const {
    userState: { userInfo },
  } = getState();
  try {
    dispatch({ type: MERCHANT_PRODUCT_BULK_APPLY_REQUEST });
    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };

    const { data } = await axios.post(
      `${BACK_URI}/product/managebulkstock`,
      body,
      config
    );
    dispatch({
      type: MERCHANT_PRODUCT_BULK_APPLY_SUCCESS,
      payload: data,
    });
    dispatch(setAlert("", "success", 2000));
  } catch (error) {
    dispatch({
      type: MERCHANT_PRODUCT_BULK_APPLY_FAIL,
      payload:
        error.response && error.response.data.msg
          ? error.response.data.msg
          : error.msg,
    });
  }
};

export const findCustomerForProducts = (pid) => async (dispatch) => {
  try {
    dispatch({ type: PRODUCT_CUSTOMER_REQUEST });

    const { data } = await axios.get(`${BACK_URI}/product/customers/${pid}`);
    dispatch({ type: PRODUCT_CUSTOMER_SUCCESS, payload: data });
  } catch (error) {
    dispatch({
      type: PRODUCT_CUSTOMER_FAIL,
      payload:
        error.response && error.response.data.msg
          ? error.response.data.msg
          : error.msg,
    });
  }
};
