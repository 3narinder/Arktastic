import Head from "next/head";

const MetaComponent = ({ canonical, title, children, description, noOg, noIndex }) => {
  return (
    <Head>
      {title && <title>{title}</title>}
      {noIndex && <meta name="robots" content="noindex, nofollow" />}
      {!noOg && (
        <>
          <meta property="og:type" content="website" />
          <meta property="og:title" content={title} />
          <meta property="og:url" content={`https://www.arktastic.com${canonical}`} />
          <meta property="og:site_name" content="Arktastic" />

          <meta
            property="og:image"
            content="https://arktastic.s3.ap-southeast-2.amazonaws.com/extras/og-logo.jpeg"
          />

          <meta
            name="description"
            content={
              description
                ? description
                : "Discover Global Shopping Experience Under One Destination. Arktastic Brings Verified Sellers To Shop Across Beauty, Watches, Sunglasses & Sustainable Products."
            }
          />
          <meta
            property="og:description"
            content={
              description
                ? description
                : "Discover Global Shopping Experience Under One Destination. Arktastic Brings Verified Sellers To Shop Across Beauty, Watches, Sunglasses & Sustainable Products."
            }
          />
        </>
      )}

      {canonical && <link rel="canonical" href={`https://www.arktastic.com${canonical}`} />}

      {children}
    </Head>
  );
};

export default MetaComponent;
