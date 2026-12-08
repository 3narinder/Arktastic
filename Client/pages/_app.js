import "../styles/index.css";

import "swiper/css";
import "swiper/css/navigation";
import "react-image-lightbox/style.css";

import { Provider } from "react-redux";
import dynamic from "next/dynamic";
import Script from "next/script";
// import * as fbq from "../helpers/fpixel";

// import { useRouter } from "next/router";

import { store } from "../redux/store";
import Head from "next/head";
import HeaderBar from "../components/Layout/NavBar/HeaderBar";
// import { useEffect } from "react";

import { SocketContext, socket } from "../context/socket";
import { environment } from "../config/keys";
import TimerBar from "../components/Layout/NavBar/TimerBar";
import { useEffect } from "react";
import TestSocialGroup from "../components/TestSocialGroup/TestSocialGroup";

// import StartupBanner from "../components/StartupBanners/StartupBanner";
// import TimerBar from "../components/Layout/NavBar/TimerBar";
// ----------- DYNAMIC IMPORTING ------------ //
// const FootBar = dynamic(() => import("../components/Layout/FootBar/FootBar"), {
//   ssr: false,
// });
const Alert = dynamic(() => import("../components/Layout/Alert/Alert"), {
  ssr: false,
});
const SupportBot = dynamic(
  () => import("../components/Layout/SupportBot/SupportBot"),
  {
    ssr: false,
  }
);

// const QuickCart = dynamic(() => import("../components/Layout/QuickCart/QuickCart"), {
//   ssr: false,
// });
const NavBar = dynamic(() => import("../components/Layout/NavBar/NavBar"), {
  ssr: false,
});
const Footer = dynamic(
  () => import("../components/ReusableComponents/footer/Footer.components"),
  {
    ssr: false,
  }
);
const GoToTop = dynamic(
  () => import("../components/Layout/go-to-top/GoToTop.module"),
  {
    ssr: false,
  }
);

function MyApp({ Component, pageProps }) {
  // const [cookieAccepted, setcookieAccepted] = useState(true);
  // const [StartupBannerShow, setStartupBannerShow] = useState(false);

  // const handleRouteChange = (url) => {
  //   environment == "live" &&
  //     window.gtag("config", "AW-339125596", {
  //       page_path: url,
  //     });
  // };

  // const showBanner = () => {
  //   let bannerAccepted = sessionStorage.getItem("BannerAccepted");
  //   if (bannerAccepted == null) {
  //     setStartupBannerShow(true);
  //   }
  // };

  useEffect(() => {
    if (!sessionStorage.getItem("localization")) {
      fetchLocation();
    }
  }, []);

  const fetchLocation = async () => {
    let response = await fetch("https://ip.nf/me.json");
    let data = await response.json();
    // if (data.ip.country == "New Zealand") {
    //   showBanner();
    // }
    sessionStorage.setItem("localization", data.ip.country);
  };

  return (
    <Provider store={store}>
      <SocketContext.Provider value={socket}>
        {/* <SimpleReactLightbox> */}
        {/* <Overlay /> */}
        {environment == "live" && (
          <>
            <Script
              defer
              strategy="lazyOnload"
              dangerouslySetInnerHTML={{
                __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
                  new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
                  j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
                  'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
                  })(window,document,'script','dataLayer','GTM-KDTP9KS')`,
              }}
            />

            <Script
              defer
              strategy="lazyOnload"
              dangerouslySetInnerHTML={{
                __html: `window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
              
                gtag('config', 'AW-343672925');`,
              }}
            />

            {/* <Script
              defer
              strategy="lazyOnload"
              dangerouslySetInnerHTML={{
                __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start': 
                  new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0], 
                  j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src= 
                  'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f); 
                  })(window,document,'script','dataLayer','GTM-PRRNGFT')`,
              }}
            /> */}
          </>
        )}

        <Head>
          <title>Beauty, Watches, Sunglasses & Sustainable | ARKTASTIC</title>
          {/* <meta name="viewport" content="user-scalable=no, width=device-width, initial-scale=1.0" /> */}
          <meta
            name="viewport"
            content="minimum-scale=1, initial-scale=1, width=device-width, shrink-to-fit=no, user-scalable=no, viewport-fit=cover"
          />
          {/* <meta name="apple-mobile-web-app-capable" content="yes" /> */}
        </Head>

        <NavBar />
        {/* <HeaderBar /> */}
        <TimerBar />
        <Alert />
        <GoToTop />
        <Component {...pageProps} />
        <SupportBot />

        <TestSocialGroup />
        <Footer />
        {/* <FootBar /> */}
        {/* <QuickCart /> */}
        {/* <CustomerBox /> */}

        {/* {StartupBannerShow && <StartupBanner setStartupBannerShow={setStartupBannerShow} />} */}

        {/* {!cookieAccepted ? <CookiesBar setcookieAccepted={setcookieAccepted}/> : null} */}
      </SocketContext.Provider>
    </Provider>
  );
}

export default MyApp;
