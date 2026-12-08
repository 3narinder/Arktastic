import { createStore, applyMiddleware } from "redux";
import { composeWithDevTools } from "redux-devtools-extension";
// import { persistStore } from "redux-persist";
import thunk from "redux-thunk";
import { environment } from "../config/keys";
import { checkTokenExpirationMiddleware } from "../middlewares/checkTokenExpirationMiddleware";

import rootReducer from "./root-reducer";
const middleware = [thunk];

export const store = createStore(
  rootReducer,
  environment === "live"
    ? applyMiddleware(...middleware, checkTokenExpirationMiddleware)
    : composeWithDevTools(applyMiddleware(...middleware, checkTokenExpirationMiddleware))
);

// export const persistor = persistStore(store);

export default { store };
