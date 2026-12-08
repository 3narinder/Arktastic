import React from "react";
import Testimony from "../Testimony/Testimony";
import SocialMedia from "../SocialMedia/SocialMedia";

const TestSocialGroup = () => {
  let currentUrl;

  if (typeof window !== "undefined") {
    currentUrl = window.location.pathname; // Get the current URL
  }

  return (
    <>
      {currentUrl === "/" && <Testimony />}
      {currentUrl === "/" && <SocialMedia />}
    </>
  );
};

export default TestSocialGroup;
