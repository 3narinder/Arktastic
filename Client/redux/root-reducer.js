import { combineReducers } from "redux";
// import { persistReducer } from "redux-persist";
// import storage from "redux-persist/lib/storage";

import { alertReducer } from "./Alert/alert.reducers";
import cartReducer from "./cart/cart.reducer";
import authReducer from "./auth/auth.reducer";
import { profileReducer, profileCreateReducer } from "./profile/profile.reducers";
import { sidebarListReducer } from "./sidebar/sidebar.reducers";
import { productsReducer } from "./products/products.reducer";
import storeSelectReducer from "./storeSelect/storeSelect.reducers";

import { paymentReducer } from "./payment/payment.reducer";
import { reviewsReducer } from "./reviews/reviews.reducer";
import { brandsReducer } from "./brands/brands.reducer";
import { apisReducer } from "./apis/apis.reducer";
import { enquiryReducer } from "./enquiry/enquiry.reducer";
import { supportReducer } from "./support/support.reducer";
import { extrasReducer } from "./extras/extras.reducers";
import { blogPostReducer } from "./blogPosts/blogPosts.reducer";

// Page based
// const persistConfig = {
//   key: "root",
//   storage,
//   // whitelist - slices of the store that are persisted
//   whitelist: ["cart"],
// };

const rootReducer = combineReducers({
  alertShow: alertReducer,
  cart: cartReducer,
  auth: authReducer,
  profileCreate: profileCreateReducer,
  profileState: profileReducer,
  sidebarList: sidebarListReducer,
  productsState: productsReducer,
  reviewsState: reviewsReducer,
  storeSelectState: storeSelectReducer,
  paymentState: paymentReducer,
  brandsState: brandsReducer,
  apisState: apisReducer,
  enquiryState: enquiryReducer,
  supportState: supportReducer,
  extraState: extrasReducer,
  blogPostState: blogPostReducer,
});

// export default persistReducer(persistConfig, rootReducer);
export default rootReducer;
