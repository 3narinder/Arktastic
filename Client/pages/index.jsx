import dynamic from "next/dynamic";

import MetaComponent from "../components/ReusableComponents/metacomponent/MetaComponent";
import Sigma from "../components/Sigma";

const index = ({ page }) => {
  return (
    <main>
      <MetaComponent
        title={"Buy Kbeauty, Watches, Sunglasses Online in Australia | ARKTASTIC"}
        canonical={"/"}
        description="Discover Global Shopping Experience Under One Destination. Arktastic Brings Verified Sellers To Shop Across Beauty, Watches, Sunglasses & Sustainable Products."
      />

      <Sigma page={page} />
    </main>
  );
};

export default index;

export async function getStaticProps({ params }) {
  let response = await fetch(`http://localhost:5001/api/page/isr`, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      slug: "home",
    }),
  });
  let page = await response.json();

  // Redirection
  if (!page) {
    return {
      notFound: true,
    };
  }

  return { props: { page }, revalidate: 1200 };
}
