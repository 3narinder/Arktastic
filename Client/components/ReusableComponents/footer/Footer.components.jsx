import { useState } from "react";
import Image from "next/image";
import FooterFeatuesSection from "./FooterFeaturesSection.components";
import { IconContext } from "react-icons";

import {
  FaLinkedinIn,
  FaFacebookF,
  FaInstagram,
  FaTiktok,
  FaPinterest,
} from "react-icons/fa";
import { IoChevronDown, IoChevronUp, IoLogoTwitter } from "react-icons/io5";
import { BsDashLg } from "react-icons/bs";

const Footer = () => {
  const [footerPanel, setfooterPanel] = useState("");
  const [comingSoon, setcomingSoon] = useState(false);

  const handledropdown = (name) => {
    if (footerPanel === name) {
      setfooterPanel("");
    } else {
      setfooterPanel(name);
    }
  };

  return (
    <>
      {/* <FooterFeatuesSection dark={dark} /> */}
      <IconContext.Provider value={{ style: { fontSize: "18px" } }}>
        <div>
          <div>
            {/* Sustainableon descripti*/}
            <div className=" bg-zinc-100 h-auto w-full flex flex-col text-sm md:text-base text-center md:items-center md:justify-center px-4 xl:px-80 lg:px-48 py-4 md:py-6 md:tracking-wider">
              <p className="capitalize">
                Discover Global Shopping Experience Under One Destination.
                Arktastic Brings Verified Sellers To Shop Across Beauty,
                Watches, Sunglasses & Sustainable Products.
              </p>
            </div>

            {/* SOCIAL MEDIA LINKS */}
            <div className="bg-black strip-text-color text-white flex items-center px-4 justify-between lg:pl-44 md:pl-32 xl:pr-56 lg:pr-44 md:pr-32 h-14 w-full">
              <div className="flex flex-wrap items-center">
                <p className="uppercase text-sm md:text-base font-bold flex justify-between items-center pr-1">
                  Follow us
                </p>

                <p className="text-lg mr-2">:</p>

                <a
                  rel="noreferrer"
                  target="_blank"
                  className="md:mr-4 mr-2"
                  href="https://www.facebook.com/thearktastic/"
                >
                  <FaFacebookF />
                </a>
                <a
                  rel="noreferrer"
                  target="_blank"
                  className="md:mr-4 mr-2"
                  href="https://www.instagram.com/thearktastic"
                >
                  <FaInstagram />
                </a>

                <a
                  rel="noreferrer"
                  target="_blank"
                  className="md:mr-4 mr-2"
                  href="https://www.pinterest.com.au/arktastic/"
                >
                  <FaPinterest />
                </a>
                {/* <a
                  rel="noreferrer"
                  target="_blank"
                  className="md:mr-4 mr-2"
                  href="https://au.linkedin.com/company/arktastic"
                >
                  <FaLinkedinIn />
                </a>
                <a
                  rel="noreferrer"
                  target="_blank"
                  className="md:mr-4 mr-2"
                  href="https://www.tiktok.com/@arktasticworld"
                >
                  <FaTiktok />
                </a> */}
                <a
                  rel="noreferrer"
                  target="_blank"
                  className="md:mr-4 mr-2"
                  href="https://twitter.com/ArktasticWorld"
                >
                  <IoLogoTwitter />
                </a>
              </div>

              <a href="/explore/contactus" className="tracking-wide text-sm">
                Give us feedback
              </a>
            </div>

            {/* COULMNS */}
            <div className="md:flex md:justify-between px-4 lg:pl-44 md:pl-32 md:pt-10">
              <div className="md:flex-1 grid grid-cols-1 md:grid-cols-5 md:justify-between">
                {/* EXPLORE */}
                <div className="mt-6 mb-4 md:mt-0">
                  <div className="relative md:text-base font-semibold flex justify-between items-center uppercase">
                    Explore
                    {footerPanel === "explore" ? (
                      <div
                        className="absolute  w-full flex justify-end  md:hidden "
                        onClick={() => handledropdown("")}
                      >
                        <IoChevronUp size={19} />
                      </div>
                    ) : (
                      <div
                        className="absolute w-full  flex justify-end  md:hidden "
                        onClick={() => handledropdown("explore")}
                      >
                        <IoChevronDown size={19} />
                      </div>
                    )}
                  </div>
                  <div
                    className={`md:text-sm text-sm  color-text mt-3 list-none child-mb-2 child-mb-2 ${
                      footerPanel === "explore" ? "block" : "hidden md:block"
                    }`}
                  >
                    <li>
                      <a href="/explore/delivery">Delivery</a>
                    </li>
                    <li>
                      <a href="/explore/returns">Returns</a>
                    </li>

                    <li>
                      <a href="/explore/cancellations">Cancellations</a>
                    </li>
                    <li>
                      <a href="/explore/faq">FAQ</a>
                    </li>

                    <li>
                      <a href="/explore/contactus">Contact us</a>
                    </li>
                  </div>
                </div>

                {/* information */}
                <div className="mb-4">
                  <div className="relative md:text-base font-semibold flex justify-between items-center uppercase">
                    information
                    {footerPanel === "legal" ? (
                      <div
                        className="absolute  w-full flex justify-end  md:hidden "
                        onClick={() => handledropdown("")}
                      >
                        <IoChevronUp />
                      </div>
                    ) : (
                      <div
                        className="absolute  w-full flex justify-end  md:hidden "
                        onClick={() => handledropdown("legal")}
                      >
                        <IoChevronDown />
                      </div>
                    )}
                  </div>
                  <div
                    className={`md:text-sm text-sm  color-text  mt-3 list-none child-mb-2  ${
                      footerPanel === "legal" ? "block" : "hidden md:block"
                    }`}
                  >
                    <li>
                      <a href="/legal/privacy-policy">Privacy</a>
                    </li>
                    <li>
                      <a href="/legal/tc">Legal</a>
                    </li>
                    <li>
                      <a href="/legal/tc">Terms</a>
                    </li>

                    <li>
                      <a
                        href="https://www.wethrift.com/the-arktastic"
                        target="_blank"
                      >
                        Partner: Arktastic
                      </a>
                    </li>
                  </div>
                </div>

                {/* ABOUT US */}
                <div className="mb-4 md:mb-0">
                  <div className="relative md:text-base font-semibold flex justify-between items-center uppercase">
                    About Us
                    {footerPanel === "aboutus" ? (
                      <div
                        onClick={() => handledropdown("")}
                        className="absolute  w-full flex justify-end  md:hidden "
                      >
                        <IoChevronUp size={19} />
                      </div>
                    ) : (
                      <div
                        onClick={() => handledropdown("aboutus")}
                        className="absolute  w-full flex justify-end  md:hidden "
                      >
                        <IoChevronDown size={19} />
                      </div>
                    )}
                  </div>
                  <div
                    className={`md:text-sm text-sm  color-text mt-3 list-none child-mb-2  ${
                      footerPanel === "aboutus" ? "block" : "hidden md:block"
                    }`}
                  >
                    <li>
                      <a href="/aboutus/whoweare">Who we are?</a>
                    </li>
                    <li>
                      {/* blog link footer */}
                      <a target="_blank" rel="noreferrer" href="/blog">
                        Beauty Blog
                      </a>
                    </li>
                    {/* <li>
                <a href="/aboutus/joinus">Sell with Us</a>
              </li>
              <li>
                <a href="/aboutus/ourmission">Sustainability</a>
              </li> */}
                    <li>
                      <a href="/aboutus/requestproduct">Request a product</a>
                    </li>
                    {/* <li>
                      <a href="/aboutus/requestproduct">Sustainability</a>
                    </li>
                    <li>
                      <a href="/aboutus/requestproduct">Arktastic helpdesk</a>
                    </li> */}
                    {/* <li>
<a href="#">Careers</a>
</li> */}
                  </div>
                </div>

                {/* Arktastic store */}
                <div className="mb-4 md:mb-0">
                  <div className="relative md:text-base font-semibold flex justify-between items-center uppercase">
                    arktastic store
                    {footerPanel === "arktasticstore" ? (
                      <div
                        onClick={() => handledropdown("")}
                        className="absolute  w-full flex justify-end  md:hidden "
                      >
                        <IoChevronUp size={19} />
                      </div>
                    ) : (
                      <div
                        onClick={() => handledropdown("arktasticstore")}
                        className="absolute  w-full flex justify-end  md:hidden "
                      >
                        <IoChevronDown size={19} />
                      </div>
                    )}
                  </div>
                  <div
                    className={`md:text-sm text-sm color-text mt-3 list-none child-mb-2  ${
                      footerPanel === "arktasticstore"
                        ? "block"
                        : "hidden md:block"
                    }`}
                  >
                    <li>
                      <a href="/beauty-store">Beauty Store</a>
                    </li>
                    <li>
                      <a href="/watches-store">Watch Store</a>
                    </li>
                    <li>
                      <a rel="noreferrer" href="/sunglasses-store">
                        Sunglass Store
                      </a>
                    </li>
                    <li>
                      <a rel="noreferrer" href="/">
                        Others
                      </a>
                    </li>

                    {/* <li>
                <a href="/aboutus/joinus">Sell with Us</a>
              </li>
              <li>
                <a href="/aboutus/ourmission">Sustainability</a>
              </li> */}
                    {/* <li>
<a href="#">Careers</a>
</li> */}
                  </div>
                </div>

                {/* OTHER */}
                <div className="mb-4">
                  <div className="relative md:text-base font-semibold flex justify-between items-center uppercase">
                    other
                    {footerPanel === "other" ? (
                      <div
                        className="absolute  w-full flex justify-end  md:hidden "
                        onClick={() => handledropdown("")}
                      >
                        <IoChevronUp />
                      </div>
                    ) : (
                      <div
                        className="absolute  w-full flex justify-end  md:hidden "
                        onClick={() => handledropdown("other")}
                      >
                        <IoChevronDown />
                      </div>
                    )}
                  </div>
                  <div
                    className={`md:text-sm text-sm color-text mt-3 list-none child-mb-2  ${
                      footerPanel === "other" ? "block" : "hidden md:block"
                    }`}
                  >
                    {/* <li>
                      <a href="/">Coupons</a>
                    </li>
                    <li>
                      <a href="/">Gift Card</a>
                    </li>
                    <li>
                      <a href="/">Size Guide</a>
                    </li> */}
                    <li>
                      <a
                        target="_blank"
                        href="https://zip.co/au/shop/search?q=Arktastic&oq="
                      >
                        Zip
                      </a>
                    </li>
                    <li>
                      <a
                        target="_blank"
                        href="https://www.shophumm.com/au/store/arktastic/"
                      >
                        Humm
                      </a>
                    </li>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom strip */}
          <div className="w-full h-auto text-sm py-4 border-t-2">
            <div className="flex flex-col md:flex-row md:justify-between md:items-center lg:pl-44 md:pl-32 xl:pr-56 lg:pr-44 md:pr-32 px-4">
              {/* Shoping card */}
              <div className="md:flex md:items-center mb-4 md:mb-0 ">
                <div className="flex flex-col md:flex-row md:items-center md:gap-2 gap-1 ">
                  <p className="font-semibold text-xs tracking-wide text-zinc-400">
                    Powered by :
                  </p>

                  <div className="flex items-center md:gap-2 gap-1">
                    <span className="w-auto h-7 ">
                      <img
                        className="w-auto h-full "
                        src="/assets/footer/stripe.png"
                      />
                    </span>

                    {/* <BsDashLg className="text-zinc-300" /> */}

                    <span className="w-auto h-6 md:mr-2 mr-1">
                      <img
                        className="w-auto h-full"
                        src="/assets/footer/visa.png"
                      />
                    </span>

                    <span className="w-auto h-6 md:mr-2 mr-1">
                      <img
                        className="w-auto h-full"
                        src="/assets/footer/master-card.png"
                      />
                    </span>

                    <span className="w-auto h-6 md:mr-2 mr-1">
                      <img
                        className="w-auto h-full"
                        src="/assets/footer/amrican-express.png"
                      />
                    </span>

                    <span className="w-auto h-6 md:mr-2 mr-1">
                      <img
                        className="w-auto h-full"
                        src="/assets/footer/ucb.png"
                      />
                    </span>

                    <span className="w-auto h-6 md:mr-2 mr-1">
                      <img
                        className="w-auto h-full"
                        src="/assets/footer/afterpay.png"
                      />
                    </span>

                    <span className="w-auto h-6 md:mr-2 mr-1">
                      <img
                        className="w-auto h-full"
                        src="/assets/footer/zip.png"
                      />
                    </span>

                    <span className="w-auto h-6 md:mr-2 mr-1">
                      <img
                        className="w-auto h-full"
                        src="/assets/footer/humm.png"
                      />
                    </span>
                  </div>
                </div>
              </div>

              {/* Adress */}
              <div className="flex justify-between text-xs items-center md:gap-2 ">
                <div className="flex md:flex-row flex-col md:gap-1 md:items-center text-zinc-400">
                  <p className="md:pt-1">
                    ARKTASTIC PTY LTD. Suite 4633/805/220 Collins St. Melbourne
                    VIC 3000
                  </p>
                  <div className="hidden md:flex text-lg">|</div>

                  <p className="md:pt-1">ABN: 16 643 182 352</p>

                  <div className="hidden md:flex text-xl">|</div>
                </div>

                <a className="h-7 w-auto flex">
                  <Image
                    src="/assets/footer/Arktastik_black.png"
                    height={30}
                    width={30}
                    quality={100}
                    alt="logo"
                    priority
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      </IconContext.Provider>
    </>
  );
};

export default Footer;
