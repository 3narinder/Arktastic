import {
  STOCK_CHECK_REQUEST,
  STOCK_CHECK_FAIL,
  STOCK_CHECK_SUCCESS,
  STOCK_CHECK_RESET,
} from "./apis.types";

export const apisReducer = (state = { validationCities: [] }, action) => {
  switch (action.type) {
    case STOCK_CHECK_REQUEST:
      return { ...state, loading: true, stocks: null };

    case STOCK_CHECK_SUCCESS:
      return { ...state, loading: false, stocks: action.payload };

    case STOCK_CHECK_FAIL:
      return { ...state, loading: false, error: action.payload, stocks: null };
    case STOCK_CHECK_RESET:
      return { ...state, loading: false, stocks: null, stocksSuccess: "" };

    default:
      return state;
  }
};
