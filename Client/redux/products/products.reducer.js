import {
  PRODUCTS_LIST_REQUEST,
  PRODUCTS_LIST_SUCCESS,
  PRODUCTS_LIST_FAIL,
  PRODUCTS_LIST_RESET,
  SEARCH_LIST_REQUEST,
  SEARCH_LIST_SUCCESS,
  SEARCH_LIST_FAIL,
  SEARCH_LIST_CLEAR,
  PRODUCT_GET_REQUEST,
  PRODUCT_GET_SUCCESS,
  PRODUCT_GET_FAIL,
  WOMEN_PRODUCT_GET_REQUEST,
  WOMEN_PRODUCT_GET_SUCCESS,
  WOMEN_PRODUCT_GET_FAIL,
  MEN_PRODUCT_GET_REQUEST,
  MEN_PRODUCT_GET_SUCCESS,
  MEN_PRODUCT_GET_FAIL,
} from "./products.types";

export const productsReducer = (
  state = { loading: true, messagecheck: "", products: [] },
  action
) => {
  switch (action.type) {
    case PRODUCTS_LIST_REQUEST:
      return { ...state, loading: true, products: [] };

    case PRODUCTS_LIST_RESET:
      return { ...state, loading: true, subcategory_filters: [] };

    case PRODUCTS_LIST_SUCCESS:
      let { gender } = action.payload.filters;
      delete action.payload.filters["gender"];
      return {
        ...state,
        loading: false,
        count: action.payload.totalProducts,
        products: action.payload.products,
        filters: action.payload.filters,
        baseFilters: { gender },
        // category_filters: action.payload.filters.category_filters,
        // subcategory_filters: action.payload.filters.subcategory_filters,
        // brands_filters: action.payload.filters.brandSlug_filters,
        // prices_filters: action.payload.filters.price_filters,
        // sizes_filters: action.payload.filters.sizesname_filters,
        // tags_filters: action.payload.filters.productTagname_filters?.filter(
        //   (aa) => aa._id !== null
        // ),
        // itemType_filters: action.payload.filters.itemType_filters?.filter((aa) => aa._id !== null),
        // strap_filters: action.payload.filters.articleAttributesstrap_filters?.filter(
        //   (aa) => aa._id !== null
        // ),
        // skin_filters: action.payload.filters.articleAttributesskinType_filters?.filter(
        //   (aa) => aa._id !== null
        // ),
        // style_filters: action.payload.filters.articleAttributesstyle_filters?.filter(
        //   (aa) => aa._id !== null
        // ),
        // ingredient_filters: action.payload.filters.articleAttributeskeyIngredient_filters?.filter(
        //   (aa) => aa._id !== null
        // ),
        // productcategory_filters:
        //   action.payload.filters.articleAttributesproductCategory_filters?.filter(
        //     (aa) => aa._id !== null
        //   ),
        // producttype_filters: action.payload.filters.articleAttributesproductType_filters?.filter(
        //   (aa) => aa._id !== null
        // ),
        // frameshape_filters: action.payload.filters.articleAttributesframeShape_filters?.filter(
        //   (aa) => aa._id !== null
        // ),
        // frametype_filters: action.payload.filters.articleAttributesframeType_filters?.filter(
        //   (aa) => aa._id !== null
        // ),
        // lenseffect_filters: action.payload.filters.articleAttributeslensEffect_filters?.filter(
        //   (aa) => aa._id !== null
        // ),

        // page: action.payload.page,
      };
    case PRODUCTS_LIST_FAIL:
      return { ...state, loading: false, error: action.payload };

    // Search
    case SEARCH_LIST_REQUEST:
      return { ...state, searchLoading: true, search: [] };

    case SEARCH_LIST_SUCCESS:
      return {
        ...state,
        searchLoading: false,
        search: action.payload,
      };
    case SEARCH_LIST_FAIL:
      return { ...state, searchLoading: false, error: action.payload };
    case SEARCH_LIST_CLEAR:
      return { ...state, searchLoading: false, search: [] };

    // get single product
    case PRODUCT_GET_REQUEST:
      return { ...state, loading: true };

    case PRODUCT_GET_SUCCESS:
      return { ...state, singleProduct: action.payload, loading: false };

    case PRODUCT_GET_FAIL:
      return { ...state, loading: false };

    // get women products
    case WOMEN_PRODUCT_GET_REQUEST:
      return { ...state, loading: true };

    case WOMEN_PRODUCT_GET_SUCCESS:
      return {
        ...state,
        loading: false,
        womenProducts: action.payload.products,
      };
    case WOMEN_PRODUCT_GET_FAIL:
      return { ...state, loading: false, error: action.payload };

    // get men products
    case MEN_PRODUCT_GET_REQUEST:
      return { ...state, loading: true };

    case MEN_PRODUCT_GET_SUCCESS:
      return {
        ...state,
        loading: false,
        menProducts: action.payload.products,
      };
    case MEN_PRODUCT_GET_FAIL:
      return { ...state, loading: false, error: action.payload };

    default:
      return state;
  }
};
