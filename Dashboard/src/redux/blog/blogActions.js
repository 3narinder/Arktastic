import axios from "axios";
import {
  ADMIN_CREATE_BLOG_REQUEST,
  ADMIN_CREATE_BLOG_SUCCESS,
  ADMIN_CREATE_BLOG_FAIL,
  ADMIN_LIST_BLOG_REQUEST,
  ADMIN_LIST_BLOG_SUCCESS,
  ADMIN_LIST_BLOG_FAIL,
  ADMIN_VIEW_BLOG_REQUEST,
  ADMIN_VIEW_BLOG_SUCCESS,
  ADMIN_VIEW_BLOG_FAIL,
  ADMIN_REMOVE_BLOG_REQUEST,
  ADMIN_REMOVE_BLOG_SUCCESS,
  ADMIN_REMOVE_BLOG_FAIL,
  ADMIN_UPDATE_BLOG_REQUEST,
  ADMIN_UPDATE_BLOG_SUCCESS,
  ADMIN_UPDATE_BLOG_FAIL,
} from "./blogTypes";
import { BACK_URI } from "../../config/keys";
import { removeAlert, setAlert } from "../Alert/alert.actions";

export const createPost = (body) => async (dispatch, getState) => {
  try {
    dispatch({ type: ADMIN_CREATE_BLOG_REQUEST });
    const {
      userState: { userInfo },
    } = getState();
    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };

    const { data } = await axios.post(`${BACK_URI}/blog/post`, body, config);
    dispatch({ type: ADMIN_CREATE_BLOG_SUCCESS, payload: data });

    window.location = `/blog/postedit/${data._id}`;
  } catch (error) {
    dispatch({
      type: ADMIN_CREATE_BLOG_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const listBlogPosts = () => async (dispatch, getState) => {
  try {
    dispatch({ type: ADMIN_LIST_BLOG_REQUEST });
    const {
      userState: { userInfo },
    } = getState();
    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };
    const { data } = await axios.get(`${BACK_URI}/blog/post?includedraft=true`, config);
    dispatch({
      type: ADMIN_LIST_BLOG_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: ADMIN_LIST_BLOG_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const getSinglePost = (id) => async (dispatch, getState) => {
  try {
    dispatch({ type: ADMIN_VIEW_BLOG_REQUEST });
    const {
      userState: { userInfo },
    } = getState();
    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };
    const { data } = await axios.get(`${BACK_URI}/blog/post/${id}`, config);
    dispatch({
      type: ADMIN_VIEW_BLOG_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: ADMIN_VIEW_BLOG_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const removePost = (pid) => async (dispatch, getState) => {
  try {
    dispatch({
      type: ADMIN_REMOVE_BLOG_REQUEST,
    });

    const {
      userState: { userInfo },
    } = getState();

    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };
    const { data } = await axios.delete(`${BACK_URI}/blog/post/${pid}`, config);
    dispatch({
      type: ADMIN_REMOVE_BLOG_SUCCESS,
      payload: data,
    });
    dispatch(listBlogPosts());
  } catch (error) {
    dispatch({
      type: ADMIN_REMOVE_BLOG_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const updatePost = (id, body) => async (dispatch, getState) => {
  try {
    // dispatch(setAlert("", "loading"));

    dispatch({
      type: ADMIN_UPDATE_BLOG_REQUEST,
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
    const { data } = await axios.post(`${BACK_URI}/blog/post/${id}`, body, config);
    dispatch({
      type: ADMIN_UPDATE_BLOG_SUCCESS,
      payload: data,
    });
    // dispatch(setAlert("POST SAVED", "success", 2500));
  } catch (error) {
    dispatch(setAlert("", "error", 2500));
    dispatch({
      type: ADMIN_UPDATE_BLOG_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};
