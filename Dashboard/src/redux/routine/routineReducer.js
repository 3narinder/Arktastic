import {
  ROUTINE_CREATE_REQUEST,
  ROUTINE_CREATE_SUCCESS,
  ROUTINE_CREATE_FAIL,
  ROUTINE_LIST_REQUEST,
  ROUTINE_LIST_SUCCESS,
  ROUTINE_LIST_FAIL,
  ROUTINE_PRODUCT_ADD_REQUEST,
  ROUTINE_PRODUCT_ADD_SUCCESS,
  ROUTINE_PRODUCT_ADD_FAIL,
  ROUTINE_SINGLE_REQUEST,
  ROUTINE_SINGLE_SUCCESS,
  ROUTINE_SINGLE_FAIL,
} from "./routineType";

export const routineReducer = (state = {}, action) => {
  switch (action.type) {
    // CREATE
    case ROUTINE_CREATE_REQUEST: {
      return { ...state, loading: true };
    }

    case ROUTINE_CREATE_SUCCESS:
      return {
        ...state,
        loading: false,
        routineCreate: action.payload,
        success: true,
      };

    case ROUTINE_CREATE_FAIL:
      return {
        ...state,
        loading: false,
        error: action.payload,
        success: false,
      };

    //LIST

    case ROUTINE_SINGLE_REQUEST:
      return { ...state, loading: true };
    case ROUTINE_SINGLE_SUCCESS:
      return {
        ...state,
        loading: false,
        routine: action.payload,
      };
    case ROUTINE_SINGLE_FAIL:
      return { ...state, loading: false, error: action.payload };

    //GET SINGLE ROUTINE

    case ROUTINE_LIST_REQUEST:
      return { ...state, loading: true };
    case ROUTINE_LIST_SUCCESS:
      return {
        ...state,
        loading: false,
        routines: action.payload,
      };
    case ROUTINE_LIST_FAIL:
      return { ...state, loading: false, error: action.payload };

    //ADD product to routine

    case ROUTINE_PRODUCT_ADD_REQUEST:
      return { ...state, loading: true };
    case ROUTINE_PRODUCT_ADD_SUCCESS:
      return {
        ...state,
        loading: false,
        addProduct: action.payload,
      };
    case ROUTINE_PRODUCT_ADD_FAIL:
      return { ...state, loading: false, error: action.payload };

    default:
      return state;
  }
};
