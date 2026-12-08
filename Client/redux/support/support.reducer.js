import {
  SUPPORT_STATUS_REQUEST,
  SUPPORT_STATUS_FAIL,
  SUPPORT_STATUS_SUCCESS,
  SUPPORT_CREATE_REQUEST,
  SUPPORT_CREATE_FAIL,
  SUPPORT_CREATE_SUCCESS,
  GET_CHAT_REQUEST,
  GET_CHAT_SUCCESS,
  GET_CHAT_FAIL,
  POST_CHAT_REQUEST,
  POST_CHAT_SUCCESS,
  POST_CHAT_FAIL,
  SUPPORT_RESET,
  ADDTO_CHAT_SUCCESS,
} from "./support.types";

if (typeof window !== "undefined") {
  var sessionRestore = localStorage.getItem("supportSession")
    ? JSON.parse(localStorage.getItem("supportSession"))
    : null;
}
if (typeof window !== "undefined") {
  var sessionRestoreCall = sessionStorage.getItem("callAssigned")
    ? JSON.parse(sessionStorage.getItem("callAssigned"))
    : null;
}
const INIT_STATE = {
  chat: [],
};
if (sessionRestore) {
  INIT_STATE.ticket = sessionRestore;
}
if (sessionRestoreCall) {
  INIT_STATE.callAssigned = true;
}

export const supportReducer = (state = INIT_STATE, action) => {
  switch (action.type) {
    case SUPPORT_STATUS_REQUEST:
      return { ...state, loading: true };

    case SUPPORT_STATUS_SUCCESS:
      return { ...state, loading: false, supportStatus: action.payload };

    case SUPPORT_STATUS_FAIL:
      return { ...state, loading: false, error: action.payload };

    // create
    case SUPPORT_CREATE_REQUEST:
      return { ...state, loading: true };

    case SUPPORT_CREATE_SUCCESS:
      return {
        ...state,
        loading: false,
        supportCreationSuccess: "We are calling you, ETA 5 minutes",
        ticket: action.payload,
      };

    case SUPPORT_CREATE_FAIL:
      return { ...state, loading: false, error: action.payload };

    // get chat
    case GET_CHAT_REQUEST:
      return { ...state, loading: true };

    case GET_CHAT_SUCCESS:
      return {
        ...state,
        loading: false,
        chat: action.payload.chat.reverse(),
        supportPerson: action.payload.support,
      };

    case GET_CHAT_FAIL:
      return { ...state, loading: false, error: action.payload };
    // post chat
    case POST_CHAT_REQUEST:
      return { ...state, loading: true };

    // case POST_CHAT_SUCCESS:
    //   return { ...state, loading: false, chat: [...state.chat, action.payload] };

    case POST_CHAT_FAIL:
      return { ...state, loading: false, error: action.payload };

    case ADDTO_CHAT_SUCCESS:
      return { ...state, loading: false, chat: [...state.chat, action.payload] };

    case "SEEN_MESSAGE":
      return {
        ...state,
        loading: false,
        chat: state.chat.map((element) => ({ ...element, isSeen: true })),
      };

    case SUPPORT_RESET:
      return {
        ...state,
        loading: false,
        chat: [],
        supportPerson: null,
        supportCreationSuccess: null,
        ticket: null,
      };

    default:
      return state;
  }
};
