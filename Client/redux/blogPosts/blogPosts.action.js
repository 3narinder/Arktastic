import axios from "axios";
import { BACK_URI } from "../../config/keys";

import { POSTS_REQUEST, POSTS_SUCCESS, POSTS_FAIL } from "./blogPosts.types";

export const getBlogPosts = (category) => async (dispatch) => {
  try {
    dispatch({ type: POSTS_REQUEST });

    let categoryQ = category ? `?category=${category}` : "";

    const { data } = await axios.get(`${BACK_URI}/api/blog/post${categoryQ}`);
    dispatch({ type: POSTS_SUCCESS, payload: data });
  } catch (error) {
    dispatch({ type: POSTS_FAIL, payload: error?.response?.data?.msg || error?.msg });
  }
};
