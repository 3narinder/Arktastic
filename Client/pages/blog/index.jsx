import React from "react";
import BlogBottomPosts from "../../components/BlogPage/BlogBottomPosts";

import BlogPoster from "../../components/BlogPage/BlogPoster";
import BlogPosts from "../../components/BlogPage/BlogPosts";
import BlogSideBar from "../../components/BlogPage/BlogSideBar";

const Blog = ({ featured, posts, popular }) => {
  return (
    <main className="">
      <div className="lg:p-20 md:p-10 p-4 w-full">
        <BlogPoster img="https://arktastic.s3.ap-southeast-2.amazonaws.com/extras/TOP+POSTER-+FINAL-min.jpg" />

        {/* <BlogSlider title="trending" /> */}

        <div className="lg:flex md:flex items-start border-t-2 pt-16 ">
          <div className="lg:w-3/4 md:w-3/4 w-full lg:mr-12 md:mr-6 mr-0">
            <BlogPosts posts={posts} featured={featured} />
          </div>

          <BlogSideBar posts={popular} />
        </div>

        {/* <BlogBottomPosts /> */}
      </div>
    </main>
  );
};
export async function getStaticProps() {
  // Call an external API endpoint to get posts.
  // You can use any data fetching library
  const resPosts = await fetch("http://localhost:5001/api/blog/post");
  let posts = await resPosts.json();
  let featured = {};
  let popular = [];
  if (posts && posts[0]) {
    featured = posts[0];
    posts.shift();
    const resPopular = await fetch("http://localhost:5001/api/blog/post?sortby=views&pagesize=6");
    popular = await resPopular.json();
  } else {
    posts = [];
  }

  return {
    props: {
      featured,
      posts,
      popular,
    },
  };
}
export default Blog;
