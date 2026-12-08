import DetailsProduct from "../../components/DetailsPage";

import { BACK_URI } from "../../config/keys";
import Head from "next/head";
import { ecSendClick, ga4EcSendClick } from "../../helpers/ec";
import { useEffect } from "react";

// This is Detail Page for the single product
const Details = ({ singleProduct }) => {
  const sendClickHandler = async () => {
    await ecSendClick(singleProduct);
    await ga4EcSendClick(singleProduct);
  };
  useEffect(() => {
    sendClickHandler();
  }, [singleProduct]);

  return (
    <main style={{ minHeight: "100vh" }}>
      <Head>
        <title>
          {singleProduct && singleProduct?.seoFields?.metaTitle
            ? singleProduct?.seoFields?.metaTitle + " | Arktastic"
            : singleProduct?.name
                ?.toLowerCase()
                .includes(singleProduct?.brand?.toLowerCase().replace("and", "&"))
            ? singleProduct?.name + " | Arktastic"
            : singleProduct?.brand?.charAt(0)?.toUpperCase() +
              singleProduct?.brand?.slice(1)?.toLowerCase() +
              " " +
              singleProduct?.name +
              " | Arktastic"}
        </title>
        <meta
          name="description"
          content={
            singleProduct && singleProduct?.seoFields?.metaDescription
              ? singleProduct?.seoFields?.metaDescription
              : singleProduct?.description?.replace(/<\/?[^>]+(>|$)/g, "")
          }
        />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={singleProduct?.name} />
        <meta property="og:site_name" content="Arktastic" />
        <meta
          property="og:url"
          content={`https://www.arktastic.com/details/${singleProduct?.slug}`}
        />
        <meta
          property="og:image"
          content={
            singleProduct?.images && singleProduct?.images[0] && singleProduct?.images[0].url
          }
        />
        <meta
          property="og:description"
          content={
            singleProduct && singleProduct?.seoFields?.metaDescription
              ? singleProduct?.seoFields?.metaDescription
              : singleProduct?.description?.replace(/<\/?[^>]+(>|$)/g, "")
          }
        />

        <link rel="canonical" href={`https://www.arktastic.com/details/${singleProduct?.slug}`} />
      </Head>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org/",
            "@type": "Product",
            name: "Arktastic",
            image: "<logo url>",
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.9",
              bestRating: "5",
              worstRating: "3",
              ratingCount: "200",
              reviewCount: "200",
            },
            review: {
              "@type": "Review",
              reviewBody: "",
              reviewRating: {
                "@type": "Rating",
                ratingValue: "4.9",
                bestRating: "5",
                worstRating: "3",
              },
              author: { "@type": "Person", name: "" },
            },
          }),
        }}
      />
      <div className="container-standard md:pt-8 pt-4">
        {singleProduct && <DetailsProduct singleProduct={singleProduct} />}
      </div>
    </main>
  );
};

export async function getServerSideProps({ query }) {
  const res = await fetch(`${BACK_URI}/api/product/slug/${query.product}`);
  const singleProduct = await res.json();

  // Pass singleProduct to the page via props

  if (singleProduct?.msg) {
    return {
      notFound: true,
    };
  } else {
    return { props: { singleProduct } };
  }
}

export default Details;
