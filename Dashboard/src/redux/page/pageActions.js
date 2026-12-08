import axios from "axios";
import {
  ADMIN_PAGE_GET_REQUEST,
  ADMIN_PAGE_GET_SUCCESS,
  ADMIN_PAGE_GET_FAIL,
  ADMIN_PAGES_GET_REQUEST,
  ADMIN_PAGES_GET_SUCCESS,
  ADMIN_PAGES_GET_FAIL,
  ADMIN_PAGE_UPDATE_REQUEST,
  ADMIN_PAGE_UPDATE_SUCCESS,
  ADMIN_PAGE_UPDATE_FAIL,
  ADMIN_PAGE_CREATE_REQUEST,
  ADMIN_PAGE_CREATE_SUCCESS,
  ADMIN_PAGE_CREATE_FAIL,
  ADMIN_PAGE_GENERATE_REQUEST,
  ADMIN_PAGE_GENERATE_SUCCESS,
  ADMIN_PAGE_GENERATE_FAIL,
  ADMIN_PAGE_PRESET_GET_REQUEST,
  ADMIN_PAGE_PRESET_GET_SUCCESS,
  ADMIN_PAGE_PRESET_GET_FAIL,
  ADMIN_PAGE_PRESET_SAVE_REQUEST,
  ADMIN_PAGE_PRESET_SAVE_SUCCESS,
  ADMIN_PAGE_PRESET_SAVE_FAIL,
  ADMIN_PAGE_PRESET_REMOVE_REQUEST,
  ADMIN_PAGE_PRESET_REMOVE_SUCCESS,
  ADMIN_PAGE_PRESET_REMOVE_FAIL,
  ADMIN_PAGE_VERSION_GET_REQUEST,
  ADMIN_PAGE_VERSION_GET_SUCCESS,
  ADMIN_PAGE_VERSION_GET_FAIL,
  ADMIN_PAGE_VERSION_CHANGE_REQUEST,
  ADMIN_PAGE_VERSION_CHANGE_SUCCESS,
  ADMIN_PAGE_VERSION_CHANGE_FAIL,
  ADMIN_PAGE_VERSIONS_GET_REQUEST,
  ADMIN_PAGE_VERSIONS_GET_SUCCESS,
  ADMIN_PAGE_VERSIONS_GET_FAIL,
} from "./pageTypes";
import { BACK_URI } from "../../config/keys";
import { setAlert } from "../Alert/alert.actions";
import { QueryGenerator } from "../../helpers/redux.utilities";

export const listPages = () => async (dispatch) => {
  try {
    dispatch({ type: ADMIN_PAGES_GET_REQUEST });

    const { data } = await axios.get(`${BACK_URI}/page/`);
    dispatch({
      type: ADMIN_PAGES_GET_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: ADMIN_PAGES_GET_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const getGeneratedPages = (body) => async (dispatch, getState) => {
  try {
    const {
      userState: { userInfo },
    } = getState();

    dispatch({ type: ADMIN_PAGE_GENERATE_REQUEST });

    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };

    const { data } = await axios.post(`${BACK_URI}/page/generatepages`, body, config);
    dispatch({
      type: ADMIN_PAGE_GENERATE_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: ADMIN_PAGE_GENERATE_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const viewPage = (slug) => async (dispatch) => {
  const body = {};
  body["slug"] = slug.split(",");
  try {
    dispatch({ type: ADMIN_PAGE_GET_REQUEST });

    const { data } = await axios.post(`${BACK_URI}/page/dashboard`, body);
    dispatch({
      type: ADMIN_PAGE_GET_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: ADMIN_PAGE_GET_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const updatePage = (body) => async (dispatch, getState) => {
  try {
    dispatch({ type: ADMIN_PAGE_UPDATE_REQUEST });
    const {
      userState: { userInfo },
    } = getState();
    dispatch(setAlert("", "loading"));

    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };
    const { data } = await axios.post(`${BACK_URI}/page/update`, body, config);
    dispatch({
      type: ADMIN_PAGE_UPDATE_SUCCESS,
      payload: data,
    });
    dispatch(setAlert("Page updated Successfully", "success", 1500));
  } catch (error) {
    dispatch(setAlert("There is an error while updating collection", "error", 2500));
    dispatch({
      type: ADMIN_PAGE_UPDATE_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const createPages = (body) => async (dispatch, getState) => {
  try {
    dispatch({ type: ADMIN_PAGE_CREATE_REQUEST });
    const {
      userState: { userInfo },
    } = getState();
    dispatch(setAlert("", "loading"));

    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };
    const { data } = await axios.post(`${BACK_URI}/page`, body, config);
    dispatch({
      type: ADMIN_PAGE_CREATE_SUCCESS,
      payload: data,
    });
    dispatch(setAlert("Page created Successfully", "success", 1500));
    // setTimeout(() => {
    //   window.location.reload();
    // }, 1500);
  } catch (error) {
    dispatch(setAlert("There is an error while updating collection", "error", 2500));
    dispatch({
      type: ADMIN_PAGE_CREATE_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const filterPages = (body) => async (dispatch) => {
  try {
    dispatch({ type: ADMIN_PAGES_GET_REQUEST });

    let query = await QueryGenerator({
      ...body,
      search: body.search?.length > 1 ? body.search : null,
    });
    const { data } = await axios.get(`${BACK_URI}/page/slug/search${query}`);
    dispatch({
      type: ADMIN_PAGES_GET_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: ADMIN_PAGES_GET_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

// PRESET MANAGEMENT
export const getPagePresets = (elementType) => async (dispatch) => {
  try {
    dispatch({ type: ADMIN_PAGE_PRESET_GET_REQUEST });

    const { data } = await axios.get(`${BACK_URI}/page/preset/${elementType}`);
    dispatch({
      type: ADMIN_PAGE_PRESET_GET_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: ADMIN_PAGE_PRESET_GET_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const addPagePreset = (body) => async (dispatch, getState) => {
  try {
    const {
      userState: { userInfo },
    } = getState();

    dispatch({ type: ADMIN_PAGE_PRESET_SAVE_REQUEST });

    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };
    const { data } = await axios.post(`${BACK_URI}/page/preset`, body, config);
    dispatch({
      type: ADMIN_PAGE_PRESET_SAVE_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: ADMIN_PAGE_PRESET_SAVE_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const deletePagePreset = (id) => async (dispatch, getState) => {
  try {
    const {
      userState: { userInfo },
    } = getState();

    dispatch({ type: ADMIN_PAGE_PRESET_REMOVE_REQUEST });

    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };
    const { data } = await axios.delete(`${BACK_URI}/page/preset?id={id}`, config);
    dispatch({
      type: ADMIN_PAGE_PRESET_REMOVE_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: ADMIN_PAGE_PRESET_REMOVE_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

// VERSION MANAGEMENT
export const getPageVersions = (id) => async (dispatch) => {
  try {
    dispatch({ type: ADMIN_PAGE_VERSIONS_GET_REQUEST });

    const { data } = await axios.get(`${BACK_URI}/page/dashboard/version/${id}`);

    dispatch({
      type: ADMIN_PAGE_VERSIONS_GET_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: ADMIN_PAGE_VERSIONS_GET_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const updateVersion = (body) => async (dispatch, getState) => {
  try {
    dispatch({ type: ADMIN_PAGE_UPDATE_REQUEST });
    const {
      userState: { userInfo },
    } = getState();
    dispatch(setAlert("", "loading"));

    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };
    const { data } = await axios.post(`${BACK_URI}/page/update/version`, body, config);
    dispatch({
      type: ADMIN_PAGE_UPDATE_SUCCESS,
      payload: data,
    });
    dispatch(setAlert("Page updated Successfully", "success", 1500));
  } catch (error) {
    dispatch(setAlert("There is an error while updating collection", "error", 2500));
    dispatch({
      type: ADMIN_PAGE_UPDATE_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const getPageVersion = (id, pageId) => async (dispatch, getState) => {
  try {
    dispatch({ type: ADMIN_PAGE_VERSION_GET_REQUEST });
    const {
      userState: { userInfo },
    } = getState();

    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };
    const { data } = await axios.post(
      `${BACK_URI}/page/dashboard/version/${id}`,
      { pageId },
      config
    );
    dispatch({
      type: ADMIN_PAGE_VERSION_GET_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: ADMIN_PAGE_VERSION_GET_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const changePageVersion = (id, pageId) => async (dispatch, getState) => {
  try {
    dispatch({ type: ADMIN_PAGE_VERSION_CHANGE_REQUEST });

    const { data } = await axios.post(`${BACK_URI}/page/dashboard/version/change`, { id, pageId });

    dispatch({
      type: ADMIN_PAGE_VERSION_CHANGE_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: ADMIN_PAGE_VERSION_CHANGE_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const createPageVersion = (body) => async (dispatch, getState) => {
  try {
    dispatch({ type: ADMIN_PAGE_VERSION_CHANGE_REQUEST });

    const { data } = await axios.post(`${BACK_URI}/page/dashboard/version/create`, body);

    dispatch({
      type: ADMIN_PAGE_VERSION_CHANGE_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: ADMIN_PAGE_VERSION_CHANGE_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};
