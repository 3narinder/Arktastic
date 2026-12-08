import axios from "axios";
import { BACK_URI } from "../../config/keys";
import {
  SUPPORT_STATUS_REQUEST,
  SUPPORT_STATUS_FAIL,
  SUPPORT_STATUS_SUCCESS,
  SUPPORT_CREATE_REQUEST,
  SUPPORT_CREATE_FAIL,
  SUPPORT_CREATE_SUCCESS,
  GET_CHAT_REQUEST,
  GET_CHAT_SUCCESS,
  GET_CHAT_FAIL,
  POST_CHAT_REQUEST,
  POST_CHAT_SUCCESS,
  POST_CHAT_FAIL,
  ADDTO_CHAT_SUCCESS,
} from "./support.types";

export const getSupportStatus = () => async (dispatch) => {
  try {
    dispatch({ type: SUPPORT_STATUS_REQUEST });

    const { data } = await axios.get(`${BACK_URI}/api/admin/ticket/availability`);
    dispatch({
      type: SUPPORT_STATUS_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: SUPPORT_STATUS_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const addSupportTicket = (body) => async (dispatch) => {
  try {
    dispatch({ type: SUPPORT_CREATE_REQUEST });

    const { data } = await axios.post(`${BACK_URI}/api/ticket`, body);

    dispatch({
      type: SUPPORT_CREATE_SUCCESS,
      payload: data,
    });

    if (body?.type === "CUSTOMER_CHAT") {
      localStorage.setItem("supportSession", JSON.stringify({ ...data }));
      dispatch(getSupportTicketChat(data?._id));
    } else {
      sessionStorage.setItem("callAssigned", "true");
    }
  } catch (error) {
    dispatch({
      type: SUPPORT_CREATE_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const getSupportTicketChat = (id) => async (dispatch, getState) => {
  try {
    dispatch({ type: GET_CHAT_REQUEST });

    // const { data } = await axios.get(`${BACK_URI}/api/ticket/single/${id}/chat`);
    const { data } = await axios.get(`${BACK_URI}/api/chat/message?reference=${id}&onModel=Ticket`);

    dispatch({
      type: GET_CHAT_SUCCESS,
      payload: data,
    });
  } catch (error) {
    console.log(error);
    dispatch({
      type: GET_CHAT_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const sendChatMessage = (id, body) => async (dispatch) => {
  try {
    dispatch({ type: POST_CHAT_REQUEST });

    const { data } = await axios.post(`${BACK_URI}/api/chat/message`, {
      ...body,
      reference: id,
      onModel: "Ticket",
    });
    dispatch({
      type: POST_CHAT_SUCCESS,
      payload: body,
    });
  } catch (error) {
    dispatch({
      type: POST_CHAT_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};
export const addToChat = (data) => async (dispatch) => {
  dispatch({
    type: ADDTO_CHAT_SUCCESS,
    payload: data,
  });
};

export const seenMessage = (data) => async (dispatch) => {
  dispatch({
    type: "SEEN_MESSAGE",
    payload: data,
  });
};
