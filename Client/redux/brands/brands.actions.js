import axios from "axios";
import { BACK_URI } from "../../config/keys";
import { BRAND_VIEW_REQUEST, BRAND_VIEW_FAIL, BRAND_VIEW_SUCCESS } from "./brands.types";

export const getBrand = (name) => async (dispatch, getState) => {
  try {
    dispatch({ type: BRAND_VIEW_REQUEST });

    const {
      auth: { customerInfo },
    } = getState();
    const config = {
      headers: {
        "Content-Type": "application/json",
        Authorization: customerInfo.token,
      },
    };
    const { data } = await axios.get(
      `${BACK_URI}/api/brand/getsinglebrand/${name}`,
      config
    );
    dispatch({
      type: BRAND_VIEW_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: BRAND_VIEW_FAIL,
      payload: error.response && error.response.data.msg ? error.response.data.msg : error.msg,
    });
  }
};
