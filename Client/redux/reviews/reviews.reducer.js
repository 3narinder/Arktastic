import {
  REVIEW_ADD_REQUEST,
  REVIEW_ADD_FAIL,
  REVIEW_ADD_SUCCESS,
  REVIEW_CHECK_REQUEST,
  REVIEW_CHECK_SUCCESS,
  REVIEW_CHECK_FAIL,
  REVIEW_LIST_REQUEST,
  REVIEW_LIST_SUCCESS,
  REVIEW_LIST_FAIL,
  REVIEW_PRODUCT_LIST_FAIL,
  REVIEW_PRODUCT_LIST_REQUEST,
  REVIEW_PRODUCT_LIST_SUCCESS,
} from "./reviews.types";

export const reviewsReducer = (state = { messagecheck: "", reviews: [] }, action) => {
  switch (action.type) {
    case REVIEW_CHECK_REQUEST:
      return { ...state, loading: true };

    case REVIEW_CHECK_SUCCESS:
      return { ...state, loading: false, messagecheck: action.payload };

    case REVIEW_LIST_REQUEST:
      return { ...state, loading: true, success: false };

    case REVIEW_LIST_SUCCESS:
      return {
        ...state,
        loading: false,
        reviews: action.payload.reviews,
        success: true,
        reviewsCount: action.payload.totalReviewCount,
      };

    case REVIEW_PRODUCT_LIST_REQUEST:
      return { ...state, loading: true, success: false };

    case REVIEW_PRODUCT_LIST_SUCCESS:
      return {
        ...state,
        loading: false,
        reviewProducts: action.payload,
        success: true,
      };

    case REVIEW_PRODUCT_LIST_FAIL:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };

    case REVIEW_CHECK_FAIL:
      return { ...state, loading: false, error: action.payload };

    case REVIEW_ADD_REQUEST:
      return { ...state, loading: true, search: [], error: "" };

    case REVIEW_ADD_SUCCESS:
      return {
        ...state,
        loading: false,
        message: action.payload,
        error: "",
        reviewaddsuccess: true,
      };

    default:
      return state;
  }
};
