import Link from "next/link";
import { RiCloseLine } from "react-icons/ri";
import dayjs from "dayjs";
const StartupBanner = ({ setStartupBannerShow }) => {
  const handleAccept = () => {
    sessionStorage.setItem("BannerAccepted", true);
    setStartupBannerShow(false);
  };
  return (
    <>
      <div className="fixed top-0 left-0 z-50 h-screen w-screen ">
        <div
          className="fixed top-0 left-0  h-screen w-screen bg-black bg-opacity-25 -z-1"
          onClick={handleAccept}
        ></div>
        <div className="w-auto absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <div className="relative">
            <div className="bg-black cursor-pointer absolute right-0 top-0 h-10 w-10 z-50 flex items-center justify-center">
              <RiCloseLine className="text-white " size={30} onClick={handleAccept} />
            </div>
          </div>
          <div className="p-2 md:p-0 flex flex-col banner-box md:flex-row overflow-hidden   bg-white">
            <section className="h-auto  my-auto banner-box-text">
              <article class="text-info">
                <h2 className="text-red-500">We're In</h2>
                <h2>
                  New
                  <br />
                  Zealand
                </h2>
                <p className="font-light">
                  Grab Your Special Offer using Code
                  <span className="text-lg ml-2 font-medium">ARKNZ2022 </span>
                  <br /> Extra 10% off at checkout on min buy of 45AUD
                </p>
              </article>
            </section>
            <section className="banner-box-image">
              <img
                className="md:w-full md:h-full md:object-cover"
                src="/assets/banner.jpg"
                alt="Femail athlete squinting towards the camera."
              />
            </section>
          </div>
        </div>
      </div>
    </>
  );
};

export default StartupBanner;
