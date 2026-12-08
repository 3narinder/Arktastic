import axios from "axios";
import {
  ALLTICKETS_RECEIVE_FAIL,
  ALLTICKETS_RECEIVE_SUCCESS,
  ALLTICKETS_RECEIVE_REQUEST,
  TICKET_CREATE_FAIL,
  TICKET_CREATE_REQUEST,
  TICKET_CREATE_SUCCESS,
  TICKET_ASSIGN_FAIL,
  TICKET_ASSIGN_SUCCESS,
  TICKET_ASSIGN_REQUEST,
  TICKET_CLOSE_FAIL,
  TICKET_CLOSE_SUCCESS,
  TICKET_CLOSE_REQUEST,
  SINGLETICKET_RECEIVE_FAIL,
  SINGLETICKET_RECEIVE_SUCCESS,
  SINGLETICKET_RECEIVE_REQUEST,
  MESSAGE_SEND_REQUEST,
  MESSAGE_SEND_FAIL,
  MESSAGE_SEND_SUCCESS,
  MERCHANTTICKETS_RECEIVE_REQUEST,
  MERCHANTTICKETS_RECEIVE_SUCCESS,
  MERCHANTTICKETS_RECEIVE_FAIL,
} from "./ticketType";

import { BACK_URI } from "../../config/keys";
import { setAlert } from "../Alert/alert.actions";

export const getAllTickets = () => async (dispatch, getState) => {
  try {
    dispatch({ type: ALLTICKETS_RECEIVE_REQUEST });

    const { data } = await axios.get(`${BACK_URI}/ticket`);

    dispatch({
      type: ALLTICKETS_RECEIVE_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: ALLTICKETS_RECEIVE_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const createTicket = (body) => async (dispatch, getState) => {
  try {
    dispatch(setAlert("", "loading"));
    dispatch({ type: TICKET_CREATE_REQUEST });
    const {
      userState: { userInfo },
    } = getState();

    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };

    const { data } = await axios.post(`${BACK_URI}/ticket`, body, config);

    dispatch({
      type: TICKET_CREATE_SUCCESS,
      payload: data,
    });
    dispatch(setAlert("Your Ticket Has Beeb Raised Successfully", "success", 1500));

    dispatch(getMerchantTickets());
  } catch (error) {
    dispatch({
      type: TICKET_CREATE_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const getSingleTicket = (id) => async (dispatch) => {
  try {
    dispatch({ type: SINGLETICKET_RECEIVE_REQUEST });

    const { data } = await axios.get(`${BACK_URI}/ticket/${id}`);

    dispatch({ type: SINGLETICKET_RECEIVE_SUCCESS, payload: data });
  } catch (error) {
    dispatch({
      type: SINGLETICKET_RECEIVE_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const getMerchantTickets = () => async (dispatch, getState) => {
  try {
    dispatch({ type: MERCHANTTICKETS_RECEIVE_REQUEST });

    const {
      userState: { userData },
    } = getState();

    const { data } = await axios.get(`${BACK_URI}/ticket/merchant/${userData._id}`);
    dispatch({ type: MERCHANTTICKETS_RECEIVE_SUCCESS, payload: data });
  } catch (error) {
    dispatch({
      type: MERCHANTTICKETS_RECEIVE_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};
export const sendMessage = (id, content) => async (dispatch, getState) => {
  try {
    const {
      userState: { userInfo },
    } = getState();

    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };

    dispatch({ type: MESSAGE_SEND_REQUEST });

    const { data } = await axios.post(`${BACK_URI}/ticket/${id}`, { content }, config);

    dispatch({ type: MESSAGE_SEND_SUCCESS, payload: data });
    dispatch({ type: SINGLETICKET_RECEIVE_SUCCESS, payload: data });
  } catch (error) {
    dispatch({
      type: MESSAGE_SEND_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const assignTicket = (id) => async (dispatch, getState) => {
  try {
    dispatch({ type: TICKET_ASSIGN_REQUEST });

    const {
      userState: { userInfo },
    } = getState();
    const config = {
      headers: {
        "Content-Type": "application/json",
        Authorization: userInfo.token,
      },
    };
    const { data } = await axios.post(`${BACK_URI}/ticket/assign/${id}`, {}, config);
    dispatch({ type: TICKET_ASSIGN_SUCCESS, payload: data });
    dispatch(getAllTickets());
  } catch (error) {
    dispatch({
      type: TICKET_ASSIGN_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const closeTicket = (id) => async (dispatch, getState) => {
  try {
    dispatch({ type: TICKET_CLOSE_REQUEST });

    const {
      userState: { userInfo },
    } = getState();
    // console.log("USERINFO------->", userInfo);
    const config = {
      headers: {
        "Content-Type": "application/json",
        Authorization: userInfo.token,
      },
    };

    const { data } = await axios.post(`${BACK_URI}/ticket/close/${id}`, {}, config);
    console.log(data);
    dispatch({ type: TICKET_CLOSE_SUCCESS, payload: data });
    dispatch({ type: SINGLETICKET_RECEIVE_SUCCESS, payload: data });
  } catch (error) {
    alert(error);
    dispatch({
      type: TICKET_CLOSE_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};
