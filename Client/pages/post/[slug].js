import MetaComponent from "../../components/ReusableComponents/metacomponent/MetaComponent";
import BlogSideBar from "../../components/BlogPage/BlogSideBar";
import Sigma from "../../components/Sigma";
import {
  TemplateTraditional,
  TemplateVertical,
  TemplateWide,
  TemplateWideModern,
} from "../../components/BlogPage/Templates";

const Post = ({ page }) => {
  return (
    <main className="mt-16">
      <MetaComponent
        title={page?.metaTitle || "Beauty, Watches, Sunglasses & Sustainable | ARKTASTIC"}
        canonical={"/post/" + page?.slug}
        description={
          page?.metaDescription ||
          "Discover Global Shopping Experience Under One Destination. Arktastic Brings Verified Sellers To Shop Across Beauty, Watches, Sunglasses & Sustainable Products."
        }
      />

      <>
        {
          {
            TRADITIONAL: <TemplateTraditional post={page} Sigma={Sigma} Sidebar={BlogSideBar} />,
            WIDE: <TemplateWide post={page} Sigma={Sigma} Sidebar={BlogSideBar} />,
            WIDE_MODERN: <TemplateWideModern post={page} Sigma={Sigma} Sidebar={BlogSideBar} />,
            VERTICAL: <TemplateVertical post={page} Sigma={Sigma} Sidebar={BlogSideBar} />,
          }[page?.postType]
        }
      </>
    </main>
  );
};

export default Post;

export async function getStaticPaths({ params }) {
  let response = await fetch("http://localhost:5001/api/blog/post");
  let posts = await response.json();
  // Get the paths we want to pre-render based on posts
  const paths = posts.map((page) => ({
    params: { slug: page.slug },
  }));

  return {
    paths,
    fallback: true,
  };
}

export async function getStaticProps({ params }) {
  let response = await fetch(`http://localhost:5001/api/blog/post/single/${params.slug}`, {
    method: "GET",
  });
  let page = await response.json();

  // Redirection
  if (!page) {
    return {
      notFound: true,
    };
  }

  //   if (page?.redirection?.length > 0) {
  //     return {
  //       props: {},
  //       redirect: {
  //         destination: page.redirection,
  //       },
  //     };
  //   }
  return { props: { page } };
}
