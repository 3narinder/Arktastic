import axios from "axios";
import {
  MERCHANT_ORDER_LIST_REQUEST,
  MERCHANT_ORDER_LIST_SUCCESS,
  MERCHANT_ORDER_LIST_FAIL,
  MERCHANT_ORDER_READ_REQUEST,
  MERCHANT_ORDER_READ_SUCCESS,
  MERCHANT_ORDER_READ_FAIL,
  MERCHANT_ORDER_READ_RESET,
  MERCHANT_ORDER_ACCEPT_REQUEST,
  MERCHANT_ORDER_ACCEPT_SUCCESS,
  MERCHANT_ORDER_ACCEPT_FAIL,
  ADMIN_ORDER_LIST_REQUEST,
  ADMIN_ORDER_LIST_SUCCESS,
  ADMIN_ORDER_LIST_FAIL,
  MERCHANT_ORDER_SHIPMENT_REQUEST,
  MERCHANT_ORDER_SHIPMENT_SUCCESS,
  MERCHANT_ORDER_SHIPMENT_FAIL,
  ADMIN_ORDER_STATUS_CHANGE_REQUEST,
  ADMIN_ORDER_STATUS_CHANGE_SUCCESS,
  ADMIN_ORDER_STATUS_CHANGE_FAIL,
  ADMIN_ORDER_UPDATE_REQUEST,
  ADMIN_ORDER_UPDATE_SUCCESS,
  ADMIN_ORDER_UPDATE_FAIL,
  ADMIN_ALLORDERSLIST_FAIL,
  ADMIN_ALLORDERSLIST_REQUEST,
  ADMIN_ALLORDERSLIST_SUCCESS,
  ADMIN_SINGLEORDER_FAIL,
  ADMIN_SINGLEORDER_REQUEST,
  ADMIN_SINGLEORDER_SUCCESS,
  ADMIN_ALLORDER_SEARCH_FAIL,
  ADMIN_ALLORDER_SEARCH_REQUEST,
  ADMIN_ALLORDER_SEARCH_SUCCESS,
  ADMIN_SINGLEORDER_SEARCH_FAIL,
  ADMIN_SINGLEORDER_SEARCH_REQUEST,
  ADMIN_SINGLEORDER_SEARCH_SUCCESS,
  ADMIN_SINGLEORDER_MESSAGELOG_ADD_FAIL,
  ADMIN_SINGLEORDER_MESSAGELOG_ADD_REQUEST,
  ADMIN_SINGLEORDER_MESSAGELOG_ADD_SUCCESS,
} from "./ordersTypes";
import { BACK_URI } from "../../config/keys";
import { removeAlert, setAlert } from "../Alert/alert.actions";

export const orderSigleSearch = (id) => async (dispatch, getState) => {
  try {
    dispatch({
      type: ADMIN_SINGLEORDER_SEARCH_REQUEST,
    });
    const {
      userState: { userInfo },
    } = getState();

    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };

    const { data } = await axios.get(`${BACK_URI}/orderproduct/single/${id}/`, config);
    dispatch({
      type: ADMIN_SINGLEORDER_SEARCH_SUCCESS,
      payload: data,
    });
  } catch (error) {
    console.error(error);
    dispatch({
      type: ADMIN_SINGLEORDER_SEARCH_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const allOrderSingleSearch = (id) => async (dispatch, getState) => {
  try {
    dispatch({
      type: ADMIN_ALLORDER_SEARCH_REQUEST,
    });
    const {
      userState: { userInfo },
    } = getState();

    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };

    const { data } = await axios.get(`${BACK_URI}/order/singleorder?orderid=${id}`, config);

    if (data) {
      dispatch({
        type: ADMIN_ALLORDER_SEARCH_SUCCESS,
        payload: data,
      });
    }
  } catch (error) {
    dispatch({
      type: ADMIN_ALLORDER_SEARCH_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const orderListMerchant =
  (pagenumber, type, merchant, user, abandoned = false) =>
  async (dispatch, getState) => {
    try {
      dispatch({
        type: MERCHANT_ORDER_LIST_REQUEST,
      });
      let typeq,
        pagenumberq,
        abandonedq,
        userq,
        merchantq = "";
      merchant ? (merchantq = `&merchant=${merchant}`) : (merchantq = "");
      pagenumber ? (pagenumberq = `?pagenumber=${pagenumber}`) : (pagenumberq = "");
      type ? (typeq = `&type=${type}`) : (typeq = "");
      abandoned ? (abandonedq = `&abandoned=${abandoned}`) : (abandonedq = "");
      user ? (userq = `&user=${user}`) : (userq = "");
      const {
        userState: { userInfo },
      } = getState();

      const config = {
        headers: {
          Authorization: userInfo.token,
        },
      };
      const { data } = await axios.get(
        `${BACK_URI}/orderproduct${pagenumberq}${typeq}${merchantq}${userq}${abandonedq}`,
        config
      );

      dispatch({
        type: MERCHANT_ORDER_LIST_SUCCESS,
        payload: data,
      });
    } catch (error) {
      dispatch({
        type: MERCHANT_ORDER_LIST_FAIL,
        payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
      });
    }
  };

export const orderReadMerchant = (oId) => async (dispatch, getState) => {
  try {
    dispatch({
      type: MERCHANT_ORDER_READ_REQUEST,
    });

    const {
      userState: { userInfo },
    } = getState();

    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };
    const { data } = await axios.get(`${BACK_URI}/orderproduct/single/${oId}/`, config);
    dispatch({
      type: MERCHANT_ORDER_READ_SUCCESS,
      payload: data,
    });
    sessionStorage.removeItem("orderItem");
    sessionStorage.setItem("orderItem", JSON.stringify(data));
    dispatch({ type: MERCHANT_ORDER_READ_RESET });
  } catch (error) {
    dispatch({
      type: MERCHANT_ORDER_READ_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const orderAcceptMerchant = (id, status) => async (dispatch, getState) => {
  try {
    dispatch({
      type: MERCHANT_ORDER_ACCEPT_REQUEST,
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
    const { data } = await axios.post(`${BACK_URI}/orderproduct/accept/${id}/`, { status }, config);
    dispatch({
      type: MERCHANT_ORDER_ACCEPT_SUCCESS,
      payload: data,
    });
    setTimeout(() => {
      dispatch(setAlert("Accepted", "success", "2000"));
      window.location.reload();
    }, 1000);
  } catch (error) {
    dispatch(setAlert("", "error", 2500));
    dispatch({
      type: MERCHANT_ORDER_ACCEPT_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const orderListAdmin = (pagenumber) => async (dispatch, getState) => {
  try {
    dispatch({
      type: ADMIN_ORDER_LIST_REQUEST,
    });
    const {
      userState: { userInfo },
    } = getState();

    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };
    const { data } = await axios.get(
      `${BACK_URI}/orderproduct/invoices?pagenumber=${pagenumber}`,
      config
    );
    dispatch({
      type: ADMIN_ORDER_LIST_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch(setAlert("", "error", 2500));
    dispatch({
      type: ADMIN_ORDER_LIST_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const AllOrdersList = (pagenumber, pagesize, user, statea) => async (dispatch, getState) => {
  try {
    console.log(pagesize);
    dispatch({
      type: ADMIN_ALLORDERSLIST_REQUEST,
    });
    const {
      userState: { userInfo },
    } = getState();

    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };
    let userq;
    user ? (userq = `&user=${user}`) : (userq = "");
    const { data } = await axios.get(
      `${BACK_URI}/order/listallorders?pagenumber=${pagenumber}&pagesize=${pagesize}${userq}`,
      config
    );
    let payload = { ...data, filter: statea };
    console.log(payload);
    dispatch({
      type: ADMIN_ALLORDERSLIST_SUCCESS,
      payload,
    });
  } catch (error) {
    dispatch(setAlert("", "error", 2500));
    dispatch({
      type: ADMIN_ALLORDERSLIST_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const getSingleOrder = (id) => async (dispatch, getState) => {
  try {
    dispatch({
      type: ADMIN_SINGLEORDER_REQUEST,
    });
    const {
      userState: { userInfo },
    } = getState();

    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };
    const { data } = await axios.get(`${BACK_URI}/order/singleorder?orderid=${id}`, config);

    dispatch({
      type: ADMIN_SINGLEORDER_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch(setAlert("", "error", 2500));
    dispatch({
      type: ADMIN_SINGLEORDER_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const adminSingleOrderMessageAdd =
  (message, id, closeModel) => async (dispatch, getState) => {
    try {
      dispatch({
        type: ADMIN_SINGLEORDER_MESSAGELOG_ADD_REQUEST,
      });
      const {
        userState: { userInfo },
      } = getState();

      const config = {
        headers: {
          Authorization: userInfo.token,
        },
      };
      const { data } = await axios.post(
        `${BACK_URI}/orderproduct/notes/${id}`,
        { message },
        config
      );

      dispatch({
        type: ADMIN_SINGLEORDER_MESSAGELOG_ADD_SUCCESS,
        payload: data,
      });

      window.location.reload();
      dispatch(setAlert("", "success", 2500));
      closeModel();
    } catch (error) {
      dispatch(setAlert("", "error", 2500));
      dispatch({
        type: ADMIN_SINGLEORDER_MESSAGELOG_ADD_FAIL,
        payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
      });
    }
  };

// http://localhost:5000

export const addShipmentMerchant = (body) => async (dispatch, getState) => {
  try {
    dispatch(setAlert("setting pickup schedule", "loading"));
    dispatch({
      type: MERCHANT_ORDER_SHIPMENT_REQUEST,
    });

    const {
      userState: { userInfo },
    } = getState();

    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };
    const { data } = await axios.post(`${BACK_URI}/delivery/addshipment/`, body, config);
    dispatch(setAlert("Order Scheduled completed", "success", 2000));
    dispatch({
      type: MERCHANT_ORDER_SHIPMENT_SUCCESS,
      payload: data,
    });
    setTimeout(() => {
      window.location.reload();
      dispatch(orderReadMerchant(body.orderProduct_id));
    }, 1000);
  } catch (error) {
    dispatch(setAlert("", "error", 2500));
    dispatch({
      type: MERCHANT_ORDER_SHIPMENT_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const changeOrderStatus = (id, body) => async (dispatch, getState) => {
  try {
    dispatch(setAlert("updating Status", "loading"));
    dispatch({
      type: ADMIN_ORDER_STATUS_CHANGE_REQUEST,
    });

    const {
      userState: { userInfo },
    } = getState();

    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };
    const { data } = await axios.post(`${BACK_URI}/orderproduct/changestatus/${id}`, body, config);

    dispatch({
      type: ADMIN_ORDER_STATUS_CHANGE_SUCCESS,
      payload: data,
    });
    dispatch(setAlert("Order Status updated", "success", 2000));
    dispatch(orderReadMerchant(id));
  } catch (error) {
    dispatch(setAlert("", "error", 2500));
    dispatch({
      type: ADMIN_ORDER_STATUS_CHANGE_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const updateOrder = (id, body) => async (dispatch, getState) => {
  try {
    dispatch(setAlert("updating order", "loading"));
    dispatch({
      type: ADMIN_ALLORDERSLIST_REQUEST,
    });

    const {
      userState: { userInfo },
    } = getState();

    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };
    const { data } = await axios.post(`${BACK_URI}/orderproduct/single/${id}`, body, config);
    dispatch(setAlert("Order updated", "success", 2000));
    dispatch({
      type: ADMIN_ALLORDERSLIST_SUCCESS,
      payload: data,
    });
    dispatch(orderReadMerchant(id));
  } catch (error) {
    dispatch(setAlert("", "error", 2500));
    dispatch({
      type: ADMIN_ALLORDERSLIST_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};
