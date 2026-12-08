import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaTiktok } from "react-icons/fa";

const BlogSocial = () => {
  return (
    <div className="">
      <div className="text-center mb-8">
        <div className="mb-1 uppercase text-sm text-center tracking-wider">follow us</div>
        <div className="mx-auto text-center rounded-lg w-10 bg-gray-300 h-1"></div>
      </div>

      <div className=" bg-gray-100 py-4 flex items-center justify-center">
        <a
          rel="noreferrer"
          target="_blank"
          className="mr-4"
          href="https://www.facebook.com/thearktastic/"
        >
          <FaFacebookF />
        </a>
        <a
          rel="noreferrer"
          target="_blank"
          className="mr-4"
          href="https://www.instagram.com/thearktastic"
        >
          <FaInstagram />
        </a>
        <a
          rel="noreferrer"
          target="_blank"
          className="mr-4"
          href="https://au.linkedin.com/company/arktastic"
        >
          <FaLinkedinIn />
        </a>
        <a
          rel="noreferrer"
          target="_blank"
          className="mr-4"
          href="https://www.tiktok.com/@arktasticworld"
        >
          <FaTiktok />
        </a>

        <a
          rel="noreferrer"
          target="_blank"
          className="mr-4"
          href="https://twitter.com/ArktasticWorld"
        >
          <FaTwitter />
        </a>
      </div>
    </div>
  );
};

export default BlogSocial;
