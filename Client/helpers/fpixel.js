export const FB_PIXEL_ID = "374406964038690";

export const pageview = () => {
  window.fbq("track", "PageView");
};

// https://developers.facebook.com/docs/facebook-pixel/advanced/
export const event = (name, options = {}) => {
  window.fbq("track", name, options);
};
export const customEvent = (name, options = {}) => {
  window.fbq("trackCustom", name, options);
};
