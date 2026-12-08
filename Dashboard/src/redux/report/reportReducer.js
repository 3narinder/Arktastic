import {
  REPORT_LIST_REQUEST,
  REPORT_LIST_SUCCESS,
  REPORT_LIST_FAIL,
  ADVANCE_REPORT_REQUEST,
  ADVANCE_REPORT_SUCCESS,
  ADVANCE_REPORT_FAIL,
} from "./reportTypes";

export const reportReducer = (state = {}, action) => {
  switch (action.type) {
    //list
    case REPORT_LIST_REQUEST:
      return { ...state, loading: true };

    case REPORT_LIST_SUCCESS:
      return {
        ...state,
        loading: false,
        list: action.payload.reports,
        total: action.payload.total,
      };

    case REPORT_LIST_FAIL:
      return { ...state, loading: false, error: action.payload };

    //advance

    case ADVANCE_REPORT_REQUEST:
      return { ...state, loading: true };

    case ADVANCE_REPORT_SUCCESS:
      return { ...state, loading: false, advance: action.payload };

    case ADVANCE_REPORT_FAIL:
      return { ...state, loading: false, error: action.payload };

    default:
      return state;
  }
};
