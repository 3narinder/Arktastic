import axios from "axios";
import {
  MERCHANT_INVOICE_EMAIL_REQUEST,
  MERCHANT_INVOICE_EMAIL_SUCCESS,
  MERCHANT_INVOICE_EMAIL_FAIL,
  ADMIN_GIFTCARDSEND_FAIL,
  ADMIN_GIFTCARDSEND_REQUEST,
  ADMIN_GIFTCARDSEND_SUCCESS,
  CUSTOMER_ABADONEDMAIL_FAIL,
  CUSTOMER_ABADONEDMAIL_REQUEST,
  CUSTOMER_ABADONEDMAIL_SUCCESS,
  ORDERDELAYMAIL_SEND_FAIL,
  ORDERDELAYMAIL_SEND_REQUEST,
  ORDERDELAYMAIL_SEND_SUCCESS,
  CUSTOMERS_REVIEWMAIL_FAIL,
  CUSTOMERS_REVIEWMAIL_REQUEST,
  CUSTOMERS_REVIEWMAIL_SUCCESS,
  ORDERPROCESSINGTIME_MAIL_SEND_FAIL,
  ORDERPROCESSINGTIME_MAIL_SEND_REQUEST,
  ORDERPROCESSINGTIME_MAIL_SEND_SUCCESS,
  EMAIL_SYS_LIST_REQUEST,
  EMAIL_SYS_LIST_SUCCESS,
  EMAIL_SYS_LIST_FAIL,
  EMAIL_SYS_INSTANT_REQUEST,
  EMAIL_SYS_INSTANT_SUCCESS,
  EMAIL_SYS_INSTANT_FAIL,
} from "./emailTypes";
import { BACK_URI } from "../../config/keys";
import { removeAlert, setAlert } from "../Alert/alert.actions";
import { orderReadMerchant } from "../orders/ordersActions";
import { QueryGenerator } from "../../helpers/redux.utilities";

export const sendInvoiceMerchant = (to, response) => async (dispatch, getState) => {
  try {
    dispatch({
      type: MERCHANT_INVOICE_EMAIL_REQUEST,
    });

    dispatch(setAlert("loading"));

    const {
      userState: { userInfo },
    } = getState();

    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };
    const { data } = await axios.post(`${BACK_URI}/email/sendinvoice`, { to, response }, config);

    dispatch({
      type: MERCHANT_INVOICE_EMAIL_SUCCESS,
      payload: data,
    });
    dispatch(setAlert("Invoice Mailed", "success", 2500));
  } catch (error) {
    dispatch(setAlert("", "error", 2500));
    dispatch({
      type: MERCHANT_INVOICE_EMAIL_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const sendCustomerGiftCard = (body) => async (dispatch, getState) => {
  try {
    dispatch({ type: ADMIN_GIFTCARDSEND_REQUEST });
    dispatch(setAlert("loading"));

    const {
      userState: { userInfo },
    } = getState();

    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };
    const { data } = await axios.post(`${BACK_URI}/coupon/customer/giftcard`, body, config);

    dispatch({ type: ADMIN_GIFTCARDSEND_SUCCESS, payload: data });
    dispatch(setAlert(`Gift Card Mail Sent SuccessFully To ${body.email}`, "success", 2500));
  } catch (error) {
    dispatch(setAlert("", "error", 2500));
    dispatch({
      type: ADMIN_GIFTCARDSEND_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const sendAbandonedMails = (body) => async (dispatch, getState) => {
  try {
    dispatch({ type: CUSTOMER_ABADONEDMAIL_REQUEST });
    dispatch(setAlert("loading"));

    const {
      userState: { userInfo },
    } = getState();

    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };
    const { data } = await axios.post(`${BACK_URI}/customer/abandonedCart`, body, config);
    dispatch({ type: CUSTOMER_ABADONEDMAIL_SUCCESS, payload: data });
    dispatch(setAlert(`Abandoned  Mail Sent SuccessFully}`, "success", 2500));
  } catch (error) {
    dispatch(setAlert("", "error", 2500));
    dispatch({
      type: CUSTOMER_ABADONEDMAIL_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const orderProcessingMail = (body, singleOrderID) => async (dispatch, getState) => {
  try {
    dispatch({ type: ORDERPROCESSINGTIME_MAIL_SEND_REQUEST });
    dispatch(setAlert("loading"));

    const {
      userState: { userInfo },
    } = getState();

    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };
    const { data } = await axios.post(`${BACK_URI}/email/processingtime `, body, config);
    dispatch({ type: ORDERPROCESSINGTIME_MAIL_SEND_SUCCESS, payload: data });
    dispatch(orderReadMerchant(singleOrderID));
    dispatch(setAlert(`Order Mail Sent SuccessFully`, "success", 2500));
  } catch (error) {
    dispatch(setAlert("", "error", 2500));
    dispatch({
      type: ORDERDELAYMAIL_SEND_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const sendOrderDelayMail = (body) => async (dispatch, getState) => {
  try {
    dispatch({ type: ORDERDELAYMAIL_SEND_REQUEST });
    dispatch(setAlert("loading"));

    const {
      userState: { userInfo },
    } = getState();

    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };
    console.log(body);
    const { data } = await axios.post(`${BACK_URI}/email/deliverydelay`, body, config);
    dispatch({ type: ORDERDELAYMAIL_SEND_SUCCESS, payload: data });
    dispatch(setAlert(`Order Mail Sent SuccessFully`, "success", 2500));
  } catch (error) {
    console.log(error);
    dispatch(setAlert("", "error", 2500));
    dispatch({
      type: ORDERDELAYMAIL_SEND_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const sendCustomersReviewMail = () => async (dispatch, getState) => {
  try {
    dispatch({ type: CUSTOMERS_REVIEWMAIL_REQUEST });
    dispatch(setAlert("loading"));

    const {
      userState: { userInfo },
    } = getState();

    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };
    const { data } = await axios.post(`${BACK_URI}/email/review `, {}, config);
    dispatch({ type: CUSTOMERS_REVIEWMAIL_SUCCESS, payload: data });
    dispatch(setAlert(`${data.msg}`, "success", 2500));
  } catch (error) {
    dispatch(
      setAlert(
        error.response && error.response.data.msg ? error.response.data.msg : error.msg,
        "error",
        2500
      )
    );
    dispatch({
      type: CUSTOMERS_REVIEWMAIL_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const emailSysList = (queryInput) => async (dispatch, getState) => {
  try {
    dispatch({ type: EMAIL_SYS_LIST_REQUEST });
    let query = await QueryGenerator({ ...queryInput });
    const {
      userState: { userInfo },
    } = getState();

    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };
    const { data } = await axios.get(`${BACK_URI}/email/emailsystem/list${query}`, config);
    dispatch({ type: EMAIL_SYS_LIST_SUCCESS, payload: data });
  } catch (error) {
    dispatch({
      type: EMAIL_SYS_LIST_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const emailSysInstant = (id) => async (dispatch, getState) => {
  try {
    dispatch({ type: EMAIL_SYS_INSTANT_REQUEST });
    dispatch(setAlert("loading"));

    const {
      userState: { userInfo },
    } = getState();

    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };
    const { data } = await axios.get(`${BACK_URI}/email/emailsystem/instant/${id} `, config);

    dispatch({ type: EMAIL_SYS_INSTANT_SUCCESS });

    dispatch(setAlert(`${data.msg}`, "success", 2500));
  } catch (error) {
    dispatch(removeAlert());
    dispatch({
      type: EMAIL_SYS_INSTANT_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};
