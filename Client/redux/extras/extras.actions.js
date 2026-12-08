import { v4 as uuidv4 } from "uuid";
import { SET_QUICK_CART, REMOVE_QUICK_CART } from "./extras.types";

export const setQuickCart = (show, timeout) => (dispatch) => {
  const id = uuidv4();
  dispatch({
    type: SET_QUICK_CART,
    payload: { show, timeout, id },
  });
  if (timeout) {
    setTimeout(() => dispatch({ type: REMOVE_QUICK_CART, payload: id }), timeout);
  }
};
export const removeQuickCart = () => (dispatch) => {
  setTimeout(() => dispatch({ type: REMOVE_QUICK_CART }), 500);
};
