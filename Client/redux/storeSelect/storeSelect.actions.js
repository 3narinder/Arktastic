import { SAVE_STORE_STATE } from "./storeSelect.types";

export const saveStoreState = (stateObj) => {
  localStorage.removeItem("storeState");
  localStorage.setItem("storeState", JSON.stringify(stateObj));
  return {
    type: SAVE_STORE_STATE,
    payload: stateObj,
  };
};
