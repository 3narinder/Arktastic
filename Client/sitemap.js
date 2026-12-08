const fs = require("fs");
const path = require("path");
const axios = require("axios");
// const { brandsList } = require("./helpers/constants");
const { BACK_URI } = require("./config/keys");

const generate = async () => {
  let baseUrl = "https://www.arktastic.com";

  // pages sitemap URI
  let pagesRes = await axios.get(`${BACK_URI}/api/page/sitemap`);

  // blog sitemap URI
  let postsRes = await axios.get(`${BACK_URI}/api/blog/post/sitemap`);

  // products sitemap URI
  let productsRes = await axios.get(`${BACK_URI}/api/product/search/seo`);

  let pages = pagesRes.data;
  let pagesCount = pages.length;

  let posts = postsRes.data;
  let postsCount = posts.length;

  let products = productsRes.data;
  let productsCount = products.length;

  let finalPages = [...products, ...pages, ...posts];
  let finalTotal = Number(pagesCount) + Number(postsCount) + Number(productsCount);

  // let splitSize = Math.ceil(finalTotal / 3);

  // console.log(finalPages);
  console.log(finalTotal);
  // console.log(splitSize * 3);

  let staticPages = [
    "register",
    "login",
    "order/shipment",
    "legal/privacy-policy",
    "legal/tc",
    "explore/contactus",
    "explore/cancellations",
    "explore/delivery",
    "explore/faq",
    "explore/returns",
    "aboutus/joinus",
    "aboutus/ourmission",
    "aboutus/requestproduct",
    "aboutus/whoweare",
    "blog",
    "blog/beauty",
    "blog/watches",
  ];

  let robots = `# *
  User-agent: *
  Allow: /
  
  # Host
  Host: https://www.arktastic.com
  
  # Sitemaps
  Sitemap: https://www.arktastic.com/sitemap.xml  
 
  `;

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
        <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:mobile="http://www.google.com/schemas/sitemap-mobile/1.0" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
            <url>
              <loc>https://arktastic.com</loc>
              <lastmod>${new Date().toISOString()}</lastmod>
              <changefreq>monthly</changefreq>
              <priority>1.0</priority>
            </url>
      
            ${staticPages
              .map(
                (url) =>
                  `<url>
              <loc>${baseUrl + "/" + url}</loc>
              <lastmod>${new Date().toISOString()}</lastmod>
              <changefreq>monthly</changefreq>
              <priority>1.0</priority>
            </url>
            `
              )
              .join("")}
              ${finalPages
                .map((page) =>
                  page.url
                    ? `<url>
                    <loc>${baseUrl + page.url}</loc>
                    <lastmod>${new Date().toISOString()}</lastmod>
                    <changefreq>monthly</changefreq>
                    <priority>1.0</priority>
                  </url>
                  `
                    : page?.category
                    ? `<url>
                    <loc>${`${baseUrl}/blog/${page.category}/${page.slug}`}</loc>
                    <lastmod>${new Date().toISOString()}</lastmod>
                    <changefreq>monthly</changefreq>
                    <priority>1.0</priority>
                  </url>
                  `
                    : `<url>
                <loc>${baseUrl + "/details/" + page.slug}</loc>
                <lastmod>${new Date().toISOString()}</lastmod>
                <changefreq>monthly</changefreq>
                <priority>1.0</priority>
              </url>
              `
                )
                .join("")}
  
    </urlset>`;

  // WRITING OF SITEMAP(S)
  fs.writeFile(`./public/sitemap.xml`, sitemap, (err) => {
    if (err) console.log(err);
    else {
      console.log(`created sitemap-${i}`);
    }
  });

  // WRITING OF ROBOTS(S)
  fs.writeFile("./public/robots.txt", robots, (err) => {
    if (err) console.log(err);
    else {
      console.log("Done robots");
    }
  });
};

for (var i = 0; i < process.argv.length; i++) {
  switch (process.argv[i]) {
    case "generate":
      generate();
      break;
  }
}
module.exports.generate = generate;
