import MetaComponent from "../../components/ReusableComponents/metacomponent/MetaComponent";
import BlogSideBar from "../../components/BlogPage/BlogSideBar";
import Sigma from "../../components/Sigma";
import {
  TemplateTraditional,
  TemplateVertical,
  TemplateWide,
  TemplateWideModern,
} from "../../components/BlogPage/Templates";
import { FaShare, FaShareAlt } from "react-icons/fa";
import dayjs from "dayjs";

const Post = ({ page, popular }) => {
  const shareMe = () => {
    if (navigator.share) {
      navigator
        .share({
          title: page?.name,
          text: page?.description,
          url: page?.slug,
        })
        .then(() => console.log("Successful share"))
        .catch((error) => console.log("Error sharing", error));
    } else {
      console.error("Browser doesn't support Web Share API");
    }
  };
  return (
    <main className="mt-16 blog-post">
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
            TRADITIONAL: (
              <TemplateTraditional
                post={page}
                popular={popular}
                Sigma={Sigma}
                Sidebar={BlogSideBar}
              />
            ),
            WIDE: (
              <TemplateWide post={page} popular={popular} Sigma={Sigma} Sidebar={BlogSideBar} />
            ),
            WIDE_MODERN: (
              <TemplateWideModern
                post={page}
                popular={popular}
                Sigma={Sigma}
                Sidebar={BlogSideBar}
              />
            ),
            VERTICAL: (
              <TemplateVertical post={page} popular={popular} Sigma={Sigma} Sidebar={BlogSideBar} />
            ),
          }[page?.postType]
        }
      </>
      <div className="lg:px-32 mb-10 pt-8 md:px-16 px-4 w-full">
        <div className="border border-solid border-zinc-100 p-4 flex items-center justify-between">
          <div className="text-zinc-500 tracking-wide text-sm flex items-center">
            <div className="font-serif">Written by {page?.author || "Admin"}</div>
            <div className="ml-2 ">{dayjs(page?.createdAt).format("DD MMM YYYY")}</div>
          </div>

          <FaShareAlt className="cursor-pointer" onClick={shareMe} />
        </div>
      </div>
    </main>
  );
};

export default Post;

export async function getStaticPaths({ params }) {
  let response = await fetch("http://localhost:5001/api/blog/post");
  let posts = await response.json();
  // Get the paths we want to pre-render based on posts
  const paths = posts.map((page) => ({
    params: { slug: [page.category, page.slug] },
  }));

  return {
    paths,
    fallback: true,
  };
}

export async function getStaticProps({ params }) {
  let response = await fetch(`http://localhost:5001/api/blog/post/single/${params.slug[1]}`, {
    method: "GET",
  });
  let page = await response.json();
  let popular = [];
  if (page.hasOwnProperty("name")) {
    let resPopular = await fetch(
      `http://localhost:5001/api/blog/post?category=${params.slug[0]}&sortby=views&pagesize=6`
    );
    popular = await resPopular.json();
  }

  // Redirection
  if (page?.msg === "No Blog post found.") {
    return {
      notFound: true,
    };
  }

  return { props: { page, popular } };
}
