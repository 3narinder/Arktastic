import { setAlert, removeAlert } from "../Alert/alert.actions";
import {
  ENQUIRY_SEND_FAIL,
  ENQUIRY_SEND_REQUEST,
  ENQUIRY_SEND_SUCCESS,
  RETURN_REQ_SEND_REQUEST,
  RETURN_REQ_SEND_SUCCESS,
  RETURN_REQ_SEND_FAIL,
} from "./enquiry.types";
import { BACK_URI } from "../../config/keys";
import axios from "axios";

export const sendEnquiry = (enquiryData) => async (dispatch) => {
  try {
    dispatch({ type: ENQUIRY_SEND_REQUEST });
    dispatch(setAlert(" ", "loading"));

    const { data } = await axios.post(`${BACK_URI}/api/enquiry`, enquiryData);
    dispatch({ type: ENQUIRY_SEND_SUCCESS, payload: data });

    data.raisedBy === "REQUESTFORM" ?
    dispatch(setAlert("Your Request Submitted successfuly", "success", 3000)) :
    dispatch(setAlert("Our Team Will Get In Touch With You Soon", "success", 3000))

  } catch (error) {
    dispatch({ type: ENQUIRY_SEND_FAIL, payload: error.message });
  }
};

