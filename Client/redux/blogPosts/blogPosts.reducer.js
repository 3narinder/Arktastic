import { POSTS_REQUEST, POSTS_SUCCESS, POSTS_FAIL } from "./blogPosts.types";

export const blogPostReducer = (state = { posts: [] }, action) => {
  switch (action.type) {
    case POSTS_REQUEST:
      return { ...state, loading: true };

    case POSTS_SUCCESS:
      return { ...state, loading: false, posts: action.payload };

    case POSTS_FAIL:
      return { ...state, loading: false, error: action.payload };

    default:
      return state;
  }
};
