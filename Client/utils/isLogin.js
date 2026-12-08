export default function isLogin() {
  if (typeof window !== "undefined") {
    var customerInfoFromStorage = localStorage.getItem("customerInfo")
      ? JSON.parse(localStorage.getItem("customerInfo"))
      : null;
  }

  if (Object.keys(customerInfoFromStorage).length !== 0 && customerInfoFromStorage.constructor === Object) {
    return true;
  } else {
    return false;
  }
}
