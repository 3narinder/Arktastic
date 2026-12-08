import { BRAND_VIEW_REQUEST, BRAND_VIEW_FAIL, BRAND_VIEW_SUCCESS } from "./brands.types";

export const brandsReducer = (state = {singleBrand:{}}, action) => {
  switch (action.type) {
    case BRAND_VIEW_REQUEST:
      return { ...state, loading: true };

    case BRAND_VIEW_SUCCESS:
      return { ...state, loading: false, singleBrand: action.payload };

    case BRAND_VIEW_FAIL:
      return { ...state, loading: false, error: action.payload };

    default:
      return state;
  }
};
