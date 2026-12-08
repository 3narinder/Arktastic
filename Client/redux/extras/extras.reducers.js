import { SET_QUICK_CART, REMOVE_QUICK_CART } from "./extras.types";

export const extrasReducer = (state = { quickCart: {} }, action) => {
  const { type, payload } = action;

  switch (type) {
    case SET_QUICK_CART:
      return { ...state, quickCart: payload };
    case REMOVE_QUICK_CART:
      return { quickCart: {} };
    default:
      return state;
  }
};
