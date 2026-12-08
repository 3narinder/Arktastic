import jwtDecode from "jwt-decode";
import cookie from "js-cookie";
import { loginGoogle } from "../redux/auth/auth.actions";
import { isEmpty } from "../helpers/lodash";

export const checkTokenExpirationMiddleware = (store) => (next) => (action) => {
  let token =
    JSON.parse(localStorage.getItem("customerInfo")) &&
    JSON.parse(localStorage.getItem("customerInfo"))["token"].substring("Bearer ".length);

  let cToken = cookie.get("token");

  if (token) {
    if (jwtDecode(token).exp < Date.now() / 1000) {
      next(action);
      localStorage.clear();
      window.location.reload();
    }
  } else if (!isEmpty(cToken)) {
    token = JSON.parse(cToken);
    cookie.remove("token");

    store.dispatch(loginGoogle(token));
  }
  next(action);
};
