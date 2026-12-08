import Document, { Html, Head, Main, NextScript } from "next/document";
// import crypto from "crypto";
// import { v4 } from "uuid";
import { BACK_URI, BACK_URI_SOCKET, environment } from "../config/keys";
import { FB_PIXEL_ID } from "../helpers/fpixel";

// const generateCsp = () => {
//   // generate random nonce converted to base64. Must be different on every HTTP page load
//   const hash = crypto.createHash("sha256");
//   hash.update(v4());
//   const nonce = hash.digest("base64");
//   // script - 'nonce-${nonce}'
//   let csp = ``;
//   csp += `default-src 'self' https://www.google-analytics.com https://www.googletagmanager.com www.googletagmanager.com https://*.stripe.com;`;
//   csp += `base-uri 'self';`;
//   csp += `style-src 'self' https://tagmanager.google.com/ https://www.google-analytics.com  https://*.googleapis.com https://ssl.google-analytics.com https://www.googletagmanager.com www.googletagmanager.com 'unsafe-inline';`; // NextJS requires 'unsafe-inline'
//   csp += `script-src 'self' https://tagmanager.google.com/ https://www.clarity.ms www.facbook.com connect.facebook.net www.google-analytics.com https://www.googletagmanager.com www.googletagmanager.com cdnjs.cloudflare.com https://*.stripe.com http://*.hotjar.com https://*.hotjar.com http://*.hotjar.io https://*.hotjar.io 'unsafe-inline' ${
//     environment === "live" ? "" : "'unsafe-eval'"
//   };`; // NextJS requires 'self' and 'unsafe-eval' in dev (faster source maps)
//   csp += `font-src 'self' data: https://*.gstatic.com http://*.hotjar.com https://*.hotjar.com http://*.hotjar.io https://*.hotjar.io;`;
//   csp += `img-src 'self' www.facebook.com https://www.googletagmanager.com www.googletagmanager.com https://www.google-analytics.com www.google-analytics.com www.googletagmanager.com data: arktastic.s3.ap-southeast-2.amazonaws.com arktastic.s3-ap-southeast-2.amazonaws.com https://encrypted-tbn0.gstatic.com https://cdn.shopify.com http://*.hotjar.com https://*.hotjar.com http://*.hotjar.io https://*.hotjar.io https://images.dmca.com https://firstmile.com https://*.clarity.ms https://res.cloudinary.com;`;
//   csp += `connect-src 'self' https://www.googletagmanager.com https://*.clarity.ms www.googletagmanager.com https://www.google-analytics.com www.google-analytics.com http://*.hotjar.com:* https://*.hotjar.com:* http://*.hotjar.io https://*.hotjar.io wss://*.hotjar.com ${BACK_URI_SOCKET} ${BACK_URI};`;
//   csp += `frame-src 'self' www.facebook.com https://*.hotjar.com http://*.hotjar.io https://*.stripe.com https://*.hotjar.io;`;
//   return [csp, nonce];
// };

class MyDocument extends Document {
  render() {
    // const [csp, nonce] = generateCsp();
    return (
      <Html lang="en">
        {/* <Head nonce={nonce}> */}

        <Head>
          {/* <meta property="csp-nonce" content={nonce} />
          <meta httpEquiv="Content-Security-Policy" content={csp} /> */}

          <meta
            name="application-name"
            content="ARKTASTIC - Beauty, Watches, Sunglasses & Sustainable"
          />
          <meta name="apple-mobile-web-app-capable" content="yes" />
          <meta
            name="apple-mobile-web-app-status-bar-style"
            content="default"
          />
          <meta name="apple-mobile-web-app-title" content="Arktastic" />
          <meta
            name="description"
            content="Discover Global Shopping Experience Under One Destination."
          />
          <meta name="format-detection" content="telephone=no" />
          <meta name="mobile-web-app-capable" content="yes" />
          <meta name="msapplication-config" content="/browserconfig.xml" />
          <meta name="msapplication-TileColor" content="#18181b" />
          <meta name="msapplication-tap-highlight" content="no" />
          <meta name="theme-color" content="#18181b" />
          <link rel="manifest" href="/manifest.json" />

          <link rel="apple-touch-icon" href="/icons/touch-icon-iphone.png" />
          <link
            rel="apple-touch-icon"
            sizes="180x180"
            href="/icons/touch-icon-iphone-retina.png"
          />

          {/* apple splash screen images  */}
          <link
            href="splashscreens/iphone5_splash.png"
            media="(device-width: 320px) and (device-height: 568px) and (-webkit-device-pixel-ratio: 2)"
            rel="apple-touch-startup-image"
          />
          <link
            href="splashscreens/iphone6_splash.png"
            media="(device-width: 375px) and (device-height: 667px) and (-webkit-device-pixel-ratio: 2)"
            rel="apple-touch-startup-image"
          />
          <link
            href="splashscreens/iphoneplus_splash.png"
            media="(device-width: 621px) and (device-height: 1104px) and (-webkit-device-pixel-ratio: 3)"
            rel="apple-touch-startup-image"
          />
          <link
            href="splashscreens/iphonex_splash.png"
            media="(device-width: 375px) and (device-height: 812px) and (-webkit-device-pixel-ratio: 3)"
            rel="apple-touch-startup-image"
          />
          <link
            href="splashscreens/iphonexr_splash.png"
            media="(device-width: 414px) and (device-height: 896px) and (-webkit-device-pixel-ratio: 2)"
            rel="apple-touch-startup-image"
          />
          <link
            href="splashscreens/iphonexsmax_splash.png"
            media="(device-width: 414px) and (device-height: 896px) and (-webkit-device-pixel-ratio: 3)"
            rel="apple-touch-startup-image"
          />
          <link
            href="splashscreens/ipad_splash.png"
            media="(device-width: 768px) and (device-height: 1024px) and (-webkit-device-pixel-ratio: 2)"
            rel="apple-touch-startup-image"
          />
          <link
            href="splashscreens/ipadpro1_splash.png"
            media="(device-width: 834px) and (device-height: 1112px) and (-webkit-device-pixel-ratio: 2)"
            rel="apple-touch-startup-image"
          />
          <link
            href="splashscreens/ipadpro3_splash.png"
            media="(device-width: 834px) and (device-height: 1194px) and (-webkit-device-pixel-ratio: 2)"
            rel="apple-touch-startup-image"
          />
          <link
            href="splashscreens/ipadpro2_splash.png"
            media="(device-width: 1024px) and (device-height: 1366px) and (-webkit-device-pixel-ratio: 2)"
            rel="apple-touch-startup-image"
          />
          {environment === "live" && (
            <>
              <meta
                name="google-site-verification"
                content="E5J2LwmLJKLyzmqH18bt8wiSt6mogyOgXHqAPFNSVQE"
              />
              <meta
                name="google-site-verification"
                content="Hm67zCy90pzaIWfMS0gdy-gTTrrS-f1BC76DTU_7ois"
              />
              <meta
                name="dmca-site-verification"
                content="Um9meVZCWkFXL3c1bEMxUllSeVZxUk9Vd3Q3QWFhdkVPQ2pJNStYTU5RRT01"
              />
              <meta
                name="p:domain_verify"
                content="7840defca969c472609dab8ea2fb457d"
              />
              <meta
                name="google-site-verification"
                content="mS2xuMDplWpN-2zJtS9K_UViAiLRVszz8NrsUQAyUBA"
              />
              {/* FACEBOOK */}
              <meta property="fb:pages" content="538614916667068" />
              <meta
                name="facebook-domain-verification"
                content="lejhn0olmmwp5w89azqknv0mqiofzu"
              />

              <script
                async
                src="https://www.googletagmanager.com/gtag/js?id=AW-343672925"
              ></script>
            </>
          )}
          {/* <link rel="preconnect" href="https://fonts.googleapis.com" />
          <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin />
          <link
            href="https://fonts.googleapis.com/css2?family=Source+Sans+Pro:wght@200;300;400;600;700;900&display=swap"
            rel="stylesheet"/> */}

          <link rel="preconnect" href="https://fonts.googleapis.com" />
          <link
            rel="preconnect"
            href="https://fonts.gstatic.com"
            crossOrigin="true"
          />
          <link
            href="https://fonts.googleapis.com/css2?family=Raleway:wght@100;200;300;400;500;600;700;800&family=Roboto:wght@100;300;400;500;700;900&display=swap"
            rel="stylesheet"
          />

          {environment === "local" && (
            <meta name="robots" content="noindex, nofollow" />
          )}
        </Head>
        <body>
          {environment === "live" && (
            <>
              <noscript>
                <img
                  height="1"
                  width="1"
                  src={`https://www.facebook.com/tr?id=${FB_PIXEL_ID}&ev=PageView&noscript=1`}
                  style={{ display: "none" }}
                />
              </noscript>
              {/* <noscript>
                <img
                  height="1"
                  width="1"
                  style={{ display: "none", visibility: "hidden" }}
                  src="https://www.facebook.com/tr?id=850928205821968&ev=PageView&noscript=1"
                />
              </noscript> */}
              <noscript>
                <iframe
                  src="https://www.googletagmanager.com/ns.html?id=GTM-KDTP9KS"
                  height="0"
                  width="0"
                  style={{ display: "none", visibility: "hidden" }}
                ></iframe>
              </noscript>

              <noscript>
                <img
                  height="1"
                  width="1"
                  style={{ display: "none" }}
                  src="https://www.facebook.com/tr?id=840104393275755&ev=PageView&noscript=1"
                />
              </noscript>
            </>
          )}

          <Main />
          {/* <NextScript nonce={nonce} /> */}
          <NextScript />
        </body>
      </Html>
    );
  }
}

export default MyDocument;
