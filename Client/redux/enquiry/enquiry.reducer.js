import {
  ENQUIRY_SEND_FAIL,
  ENQUIRY_SEND_REQUEST,
  ENQUIRY_SEND_SUCCESS,
  RETURN_REQ_SEND_REQUEST,
  RETURN_REQ_SEND_SUCCESS,
  RETURN_REQ_SEND_FAIL,
} from "./enquiry.types.js";

export const enquiryReducer = (state = {}, action) => {
  switch (action.type) {
    case ENQUIRY_SEND_REQUEST:
      return { ...state, loading: true, enquiry: {} };
    case ENQUIRY_SEND_SUCCESS:
      return { ...state, loading: false, enquiry: action.payload };
    case ENQUIRY_SEND_FAIL:
      return { ...state, loading: false, errror: action.payload };

    default:
      return state;
  }
};
