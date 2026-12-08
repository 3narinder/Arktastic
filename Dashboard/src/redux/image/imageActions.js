import axios from "axios";
import {
  IMAGES_UPLOAD_REQUEST,
  IMAGES_UPLOAD_SUCCESS,
  IMAGES_UPLOAD_FAIL,
  IMAGES_UPLOAD_RESET,
  IMAGE_UPLOAD_REQUEST,
  IMAGE_UPLOAD_SUCCESS,
  IMAGE_UPLOAD_FAIL,
  PDF_UPLOAD_REQUEST,
  PDF_UPLOAD_SUCCESS,
  PDF_UPLOAD_FAIL,
  IMAGE_REMOVE_REQUEST,
  IMAGE_REMOVE_SUCCESS,
  IMAGE_REMOVE_FAIL,
} from "./imageTypes";
import { BACK_URI } from "../../config/keys";
import { removeAlert, setAlert } from "../Alert/alert.actions";
import { createProduct, valAndCreate, validateProduct } from "../products/productActions";

export const uploadImages = (rawImages, newproduct) => async (dispatch, getState) => {
  try {
    dispatch({
      type: IMAGES_UPLOAD_REQUEST,
    });

    const {
      userState: { userInfo },
    } = getState();

    dispatch(setAlert("", "loading"));

    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };
    let uploadPromises = rawImages.map(async (image) => {
      let data = new FormData();
      data.append("image", image, image.name);
      return await axios.post(`${BACK_URI}/storage/upload`, data, config);
    });
    let res = await axios.all(uploadPromises);

    // dispatch(setAlert("Pictures Uploaded", "success", 1500));

    dispatch({
      type: IMAGES_UPLOAD_SUCCESS,
      payload: res.map((data) => data.data),
    });

    if (newproduct) {
      newproduct.images = res.map((data) => data.data);
      dispatch(validateProduct(newproduct));
    }
    dispatch({ type: IMAGES_UPLOAD_RESET });
  } catch (error) {
    dispatch(setAlert("", "error", 2500));

    dispatch({
      type: IMAGES_UPLOAD_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const uploadMultiImage = async (datam, options) => {
  try {
    let { data } = await axios.post(`${BACK_URI}/storage/multi`, datam, options);
    return data;
  } catch (error) {
    console.log(error);
  }
};

export const uploadCollectionImage = async (datam, options) => {
  try {
    let { data } = await axios.post(`${BACK_URI}/storage/collection`, datam, options);
    return data;
  } catch (error) {
    console.log(error);
  }
};

export const uploadPagesImage = async (datam, options) => {
  try {
    let { data } = await axios.post(`${BACK_URI}/storage/pages`, datam, options);
    return data;
  } catch (error) {
    console.log(error);
  }
};

export const removeImage = (public_id) => async (dispatch, getState) => {
  try {
    dispatch({ type: IMAGE_REMOVE_REQUEST });
    const {
      userState: { userInfo },
    } = getState();

    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };

    const { data } = await axios.post(`${BACK_URI}/storage/remove`, { public_id }, config);

    dispatch({
      type: IMAGE_REMOVE_SUCCESS,
      payload: data,
    });
  } catch (error) {
    console.log(error);
    dispatch({
      type: IMAGE_REMOVE_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};

export const uploadPdf = (buffer) => async (dispatch) => {
  try {
    dispatch({
      type: PDF_UPLOAD_REQUEST,
    });
    dispatch(setAlert("uploading pdf", "loading"));

    const { data } = await axios.post(`${BACK_URI}/storage/buffer/labels`, { buffer });

    dispatch(setAlert("pdf Uploaded", "success", 1500));

    dispatch({
      type: PDF_UPLOAD_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch(setAlert("", "error", 2500));
    dispatch({
      type: PDF_UPLOAD_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};
