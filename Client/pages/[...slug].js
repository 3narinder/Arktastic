import MetaComponent from "../components/ReusableComponents/metacomponent/MetaComponent";
import Sigma from "../components/Sigma";

const Dynamic = ({ page }) => {
  return (
    <main className="sigma">
      <MetaComponent
        title={page?.metaTitle || "Beauty, Watches, Sunglasses & Sustainable | ARKTASTIC"}
        canonical={page?.url?.endsWith("/") ? page?.url?.slice(0, -1) : page?.url}
        description={
          page?.metaDescription ||
          "Discover Global Shopping Experience Under One Destination. Arktastic Brings Verified Sellers To Shop Across Beauty, Watches, Sunglasses & Sustainable Products."
        }
      />
      <Sigma page={page} />
    </main>
  );
};

export default Dynamic;

export async function getStaticPaths({ params }) {
  let response = await fetch("http://localhost:5001/api/page");
  let pages = await response.json();
  // Get the paths we want to pre-render based on pages
  const paths = pages.map((page) => ({
    params: { slug: page.slug },
  }));

  return {
    paths,
    fallback: true,
  };
}

export async function getStaticProps({ params }) {
  let response = await fetch(`http://localhost:5001/api/page/data`, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      slug: params.slug,
    }),
  });
  let page = await response.json();

  // Redirection
  if (!page) {
    return {
      notFound: true,
    };
  }
  if (page?.redirection?.length > 0) {
    return {
      props: {},
      redirect: {
        permanent: true,
        destination: page.redirection,
      },
    };
  }
  return { props: { page } };
}
