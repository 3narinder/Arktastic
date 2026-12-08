import axios from "axios";
import {
  ADMIN_CHAT_USERS_REQUEST,
  ADMIN_CHAT_USERS_SUCCESS,
  ADMIN_CHAT_USERS_FAIL,
  ADMIN_CHAT_SEND_REQUEST,
  ADMIN_CHAT_SEND_SUCCESS,
  ADMIN_CHAT_SEND_FAIL,
  ADMIN_CHAT_RECEIVE_REQUEST,
  ADMIN_CHAT_RECEIVE_SUCCESS,
  ADMIN_CHAT_RECEIVE_FAIL,
} from "./chatTypes";
import { BACK_URI } from "../../config/keys";

export const listChatUsers = () => async (dispatch, getState) => {
  try {
    dispatch({ type: ADMIN_CHAT_USERS_REQUEST });
    const {
      userState: { userInfo },
    } = getState();

    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };
    const { data } = await axios.get(`${BACK_URI}/chat/listusers`, config);
    dispatch({
      type: ADMIN_CHAT_USERS_SUCCESS,
      payload: data,
    });
    console.log(data);
    // sessionStorage.setItem("admins", JSON.stringify(data));
  } catch (error) {
    dispatch({
      type: ADMIN_CHAT_USERS_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const sendMessage = (conversation, content) => async (dispatch, getState) => {
  try {
    dispatch({ type: ADMIN_CHAT_SEND_REQUEST });
    const {
      userState: { userInfo },
    } = getState();

    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };
    const { data } = await axios.post(
      `${BACK_URI}/chat/sendmessage/${conversation}`,
      { content },
      config
    );
    dispatch({
      type: ADMIN_CHAT_SEND_SUCCESS,
      payload: data,
    });
    console.log(data);
    // sessionStorage.setItem("admins", JSON.stringify(data));
  } catch (error) {
    dispatch({
      type: ADMIN_CHAT_SEND_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const getMessage = (id) => async (dispatch, getState) => {
  try {
    dispatch({ type: ADMIN_CHAT_RECEIVE_REQUEST });
    const {
      userState: { userInfo },
    } = getState();

    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };
    const { data } = await axios.get(`${BACK_URI}/chat/getmessage/${id}/${userInfo.id}`, config);
    dispatch({
      type: ADMIN_CHAT_RECEIVE_SUCCESS,
      payload: data,
    });
    // sessionStorage.setItem("admins", JSON.stringify(data));
  } catch (error) {
    dispatch({
      type: ADMIN_CHAT_RECEIVE_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};
