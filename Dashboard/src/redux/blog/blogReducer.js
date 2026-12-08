import {
  ADMIN_CREATE_BLOG_REQUEST,
  ADMIN_CREATE_BLOG_SUCCESS,
  ADMIN_CREATE_BLOG_FAIL,
  ADMIN_LIST_BLOG_REQUEST,
  ADMIN_LIST_BLOG_SUCCESS,
  ADMIN_LIST_BLOG_FAIL,
  ADMIN_VIEW_BLOG_REQUEST,
  ADMIN_VIEW_BLOG_SUCCESS,
  ADMIN_VIEW_BLOG_FAIL,
  ADMIN_UPDATE_BLOG_REQUEST,
  ADMIN_UPDATE_BLOG_SUCCESS,
  ADMIN_UPDATE_BLOG_FAIL,
  ADMIN_REMOVE_BLOG_REQUEST,
  ADMIN_REMOVE_BLOG_SUCCESS,
} from "./blogTypes";

export const blogReducer = (state = { posts: [] }, action) => {
  switch (action.type) {
    // CREATE

    case ADMIN_CREATE_BLOG_REQUEST:
      return { ...state, loading: true };
    case ADMIN_CREATE_BLOG_SUCCESS:
      return { ...state, loading: false, post: action.payload, success: true };
    case ADMIN_CREATE_BLOG_FAIL:
      return { ...state, loading: false, error: action.payload };

    // LIST
    case ADMIN_LIST_BLOG_REQUEST:
      return { ...state, loading: true };
    case ADMIN_LIST_BLOG_SUCCESS:
      return {
        ...state,
        loading: false,
        posts: action.payload,
        // total: action.payload.totalBrandCount,
      };
    case ADMIN_LIST_BLOG_FAIL:
      return { ...state, loading: false, error: action.payload };

    //  VIEW
    case ADMIN_VIEW_BLOG_REQUEST:
      return { ...state, loading: true };
    case ADMIN_VIEW_BLOG_SUCCESS:
      return { ...state, loading: false, singlePost: action.payload };
    case ADMIN_VIEW_BLOG_FAIL:
      return { ...state, loading: false, error: action.payload };

    // // UPDATE
    case ADMIN_UPDATE_BLOG_REQUEST:
      return { ...state, loading: true };
    case ADMIN_UPDATE_BLOG_SUCCESS:
      return { ...state, loading: false, singlePost: action.payload };
    case ADMIN_UPDATE_BLOG_FAIL:
      return { ...state, loading: false, error: action.payload };

    // DELETE
    case ADMIN_REMOVE_BLOG_REQUEST:
      return { ...state, loading: true };
    case ADMIN_REMOVE_BLOG_SUCCESS:
      return { ...state, loading: false };

    default:
      return state;
  }
};
