import jwtDecode from "jwt-decode";

export const checkTokenExpirationMiddleware = (store) => (next) => (action) => {
  const token =
    JSON.parse(localStorage.getItem("userInfo")) &&
    JSON.parse(localStorage.getItem("userInfo"))["token"].substring("Bearer ".length);
  if (token) {
    if (jwtDecode(token).exp < Date.now() / 1000) {
      next(action);
      localStorage.clear();
      window.location.reload();
    }
  }
  next(action);
};
