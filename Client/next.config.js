const { createSecureHeaders } = require("next-secure-headers");
const { environment } = require("./config/keys");
// const withBundleAnalyzer = require("@next/bundle-analyzer")({
//   enabled: process.env.ANALYZE === "true",
// });

const withPWA = require("next-pwa")({
  dest: "public",
  disable: environment === "local",
});

// module.exports = withBundleAnalyzer({
module.exports = withPWA({
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: createSecureHeaders({}),
      },
    ];
  },
  poweredByHeader: false,
  // experimental: { images: { allowFutureImage: true } },
  images: {
    minimumCacheTTL: 43200,
    domains: [
      "arktastic.s3.ap-southeast-2.amazonaws.com",
      "arktastic.s3-ap-southeast-2.amazonaws.com",
    ],
  },
});
// });

// {
//   contentSecurityPolicy: {
//     directives: {
//       defaultSrc: "'self'",
//       styleSrc: ["'self'"],
//       scriptSrc: ["self", "https://unpkg.com", "https://cdnjs.cloudflare.com/"],
//       prefetchSrc: ["https://fonts.googleapis.com", "https://fonts.gstatic.com"],
//       imgSrc: [
//         "self",
//         "arktastic.s3.ap-southeast-2.amazonaws.com",
//         "arktastic.s3-ap-southeast-2.amazonaws.com",
//       ],
//     },
//   },
//   forceHTTPSRedirect: [true, { maxAge: 60 * 60 * 24 * 4, includeSubDomains: true }],
//   referrerPolicy: "same-origin",
// }
