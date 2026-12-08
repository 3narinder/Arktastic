import {
  PAYMENTS_LIST_REQUEST,
  PAYMENTS_LIST_SUCCESS,
  PAYMENTS_LIST_FAIL,
  PAYMENTS_LIST_RESET,
  PAYMENTS_COMPLETE_REQUEST,
  PAYMENTS_COMPLETE_SUCCESS,
  PAYMENTS_COMPLETE_FAIL,
  PAYMENTS_DELETE_REQUEST,
  PAYMENTS_DELETE_SUCCESS,
  PAYMENTS_DELETE_FAIL,
  PAYMENTS_DELETE_RESET,
  TOKEN_CREATE_SUCCESS,
} from "./payment.types";

export const paymentReducer = (state = { sessionId: {} }, action) => {
  switch (action.type) {
    case PAYMENTS_LIST_REQUEST:
      return { ...state, loading: true, sessionId: {} };
    case PAYMENTS_LIST_SUCCESS:
      return { ...state, loading: false, sessionId: action.payload };
    case PAYMENTS_LIST_FAIL:
      return { ...state, loading: false, error: action.payload };
    case PAYMENTS_LIST_RESET:
      return { ...state, error: null, sessionId: {} };
    case PAYMENTS_COMPLETE_REQUEST:
      return { ...state, loading: true };
    case PAYMENTS_COMPLETE_SUCCESS:
      return { ...state, loading: false, response: action.payload };
    case PAYMENTS_COMPLETE_FAIL:
      return { ...state, loading: false, error: action.payload };

    case PAYMENTS_DELETE_REQUEST:
      return { ...state, loading: true, sessionId: {} };
    case PAYMENTS_DELETE_SUCCESS:
      return { ...state, loading: false, message: action.payload, sessionId: {} };
    case PAYMENTS_DELETE_FAIL:
      return { ...state, loading: false, error: action.payload };
    case PAYMENTS_DELETE_RESET:
      return { ...state, error: null, message: "", sessionId: {} };
    case TOKEN_CREATE_SUCCESS:
      return { ...state, token: action.payload };
    default:
      return state;
  }
};
