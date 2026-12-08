import {
  BRANDS_LIST_REQUEST,
  BRANDS_LIST_SUCCESS,
  BRANDS_LIST_FAIL,
  BRANDS_LIST_RESET,
  SUBCATEGORY_LIST_REQUEST,
  SUBCATEGORY_LIST_SUCCESS,
  SUBCATEGORY_LIST_FAIL,
  SUBCATEGORY_STATE_REMOVE,
} from "./sidebar.types";

const InitState = {
  categories: [
    {
      _id: "5fb54253fae9270f1022f870",
      name: "tops",
      slug: "tops",
    },

    {
      name: "bottoms",
      slug: "bottoms",
      _id: "5fb54275fae9270f1022f871",
    },

    {
      name: "accessories",
      slug: "accessories",
      _id: "5fb5436bf8d65e25d8a91f72",
    },

    {
      name: "footwear",
      slug: "footwear",
      _id: "5fb54ab234d19128e45463d4",
    },

    {
      name: "health & beauty",
      slug: "health-and-beauty",
      _id: "5fb54ace34d19128e45463d5",
    },
    {
      name: "bags",
      slug: "bags",
      _id: "5fb54ace34d19128e45463d3",
    },
  ],
  subcategories: [],
  brands: [],
};

export const sidebarListReducer = (state = InitState, action) => {
  switch (action.type) {
    case SUBCATEGORY_LIST_REQUEST:
      return { ...state, loading: true, subcategories: [] };
    case SUBCATEGORY_LIST_SUCCESS:
      return {
        ...state,
        loading: false,
        subcategories: action.payload,
      };
    case BRANDS_LIST_REQUEST:
      return { ...state, brandsloading: true, brands: [] };
    case BRANDS_LIST_SUCCESS:
      return {
        ...state,
        brandsloading: false,
        brands: action.payload,
      };
    case SUBCATEGORY_LIST_FAIL || BRANDS_LIST_FAIL:
      return { loading: false, brandsloading: false, error: action.payload };

    case SUBCATEGORY_STATE_REMOVE:
      return { ...state, subcategories: [] };

    case BRANDS_LIST_RESET:
      return { ...state, brands: [] };
    default:
      return state;
  }
};
