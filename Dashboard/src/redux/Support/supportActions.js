import axios from "axios";
import {
  TICKETS_RECEIVE_FAIL,
  TICKETS_RECEIVE_SUCCESS,
  TICKETS_RECEIVE_REQUEST,
  TICKET_RECEIVE_FAIL,
  TICKET_RECEIVE_SUCCESS,
  TICKET_RECEIVE_REQUEST,
  TICKET_UPDATE_FAIL,
  TICKET_UPDATE_SUCCESS,
  TICKET_UPDATE_REQUEST,
  TICKET_CREATE_FAIL,
  TICKET_CREATE_SUCCESS,
  TICKET_CREATE_REQUEST,
  GET_CHAT_REQUEST,
  GET_CHAT_SUCCESS,
  GET_CHAT_FAIL,
  POST_CHAT_REQUEST,
  POST_CHAT_SUCCESS,
  POST_CHAT_FAIL,
  ADDTO_CHAT_SUCCESS,
  ADMIN_STATUS_REQUEST,
  ADMIN_STATUS_SUCCESS,
  ADMIN_STATUS_FAIL,
  SEND_TRANSCRIPT_REQUEST,
  SEND_TRANSCRIPT_SUCCESS,
  SEND_TRANSCRIPT_FAIL,
} from "./supportType";

import { BACK_URI } from "../../config/keys";
import { loadAdmin } from "../user/userActions";

export const getAllSupports = () => async (dispatch, getState) => {
  try {
    const {
      userState: { userInfo },
    } = getState();
    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };
    dispatch({ type: TICKETS_RECEIVE_REQUEST });

    const { data } = await axios.get(`${BACK_URI}/ticket`, config);

    dispatch({
      type: TICKETS_RECEIVE_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: TICKETS_RECEIVE_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const getSingleSupport = (id) => async (dispatch, getState) => {
  try {
    const {
      userState: { userInfo },
    } = getState();
    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };
    dispatch({ type: TICKET_RECEIVE_REQUEST });

    const { data } = await axios.get(`${BACK_URI}/ticket/single/${id}`, config);

    dispatch({ type: TICKET_RECEIVE_SUCCESS, payload: data });

    dispatch(getSupportTicketChat(data._id));
  } catch (error) {
    dispatch({
      type: TICKET_RECEIVE_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const updateSupport = (id, body) => async (dispatch, getState) => {
  try {
    const {
      userState: { userInfo },
    } = getState();
    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };
    dispatch({ type: TICKET_UPDATE_REQUEST });

    const { data } = await axios.put(`${BACK_URI}/ticket/single/${id}`, body, config);

    dispatch({ type: TICKET_UPDATE_SUCCESS, payload: data });
  } catch (error) {
    dispatch({
      type: TICKET_UPDATE_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const getSupportTicketChat = (id) => async (dispatch, getState) => {
  try {
    dispatch({ type: GET_CHAT_REQUEST });

    const { data } = await axios.get(`${BACK_URI}/chat/message?reference=${id}&onModel=Ticket`);
    dispatch({
      type: GET_CHAT_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: GET_CHAT_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};
export const sendChatMessage = (id, body) => async (dispatch) => {
  try {
    dispatch({ type: POST_CHAT_REQUEST });

    const { data } = await axios.post(`${BACK_URI}/chat/message`, {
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
  console.log("aa=>", data);
  dispatch({
    type: ADDTO_CHAT_SUCCESS,
    payload: data,
  });
};

export const addSupportTicket = (body) => async (dispatch) => {
  try {
    dispatch({ type: TICKET_CREATE_REQUEST });

    const { data } = await axios.post(`${BACK_URI}/ticket`, body);

    dispatch({
      type: TICKET_CREATE_SUCCESS,
      payload: data,
    });

    dispatch(getSupportTicketChat(data?._id));
    window.location.reload();
  } catch (error) {
    dispatch({
      type: TICKET_CREATE_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const adminStatus = (id, body) => async (dispatch, getState) => {
  try {
    const {
      userState: { userInfo },
    } = getState();
    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };
    dispatch({ type: ADMIN_STATUS_REQUEST });

    const { data } = await axios.put(`${BACK_URI}/admin/${id}`, body, config);

    dispatch({
      type: ADMIN_STATUS_SUCCESS,
      payload: data,
    });
    dispatch(loadAdmin());
  } catch (error) {
    dispatch({
      type: ADMIN_STATUS_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const seenMessage = (data) => async (dispatch) => {
  dispatch({
    type: "SEEN_MESSAGE",
    payload: data,
  });
};

export const sendTranscript = (body) => async (dispatch) => {
  try {
    dispatch({ type: SEND_TRANSCRIPT_REQUEST });

    const { data } = await axios.post(`${BACK_URI}/chat/message/export`, body);

    dispatch({
      type: SEND_TRANSCRIPT_SUCCESS,
      payload: data,
    });

    dispatch(updateSupport(body.reference, { closureEmailFlag: true }));
  } catch (error) {
    dispatch({
      type: SEND_TRANSCRIPT_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};
