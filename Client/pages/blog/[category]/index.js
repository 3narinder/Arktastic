import React from "react";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import BlogPosts from "../../../components/BlogPage/BlogPosts";
import BlogSideBar from "../../../components/BlogPage/BlogSideBar";

// import BlogBottomPosts from "../../components/Blog/BlogBottomPosts";

const BlogCat = ({ posts, featured, popular }) => {
  // const router = useRouter();

  // const dispatch = useDispatch();

  // const blogPostState = useSelector((state) => state.blogPostState);

  // const { posts } = blogPostState;

  return (
    <main className="">
      <div className="lg:p-20 md:p-10 p-4 w-full">
        {/* <BlogPoster img="https://images.unsplash.com/photo-1564277817182-ea6c78ffafe0?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80" /> */}
        {/* <BlogSlider title="trending" /> */}
        <div className="lg:flex md:flex items-start pt-16 ">
          <div className="lg:w-3/4 md:w-3/4 w-full lg:mr-12 md:mr-6 mr-0">
            {posts?.length > 0 ? (
              <BlogPosts posts={posts} featured={featured} />
            ) : (
              <div className="my-8">
                <div className="text-center font-light text-zinc-800 uppercase text-lg md:text-xl tracking-widest">
                  No Posts Found.
                </div>
                <div className="text-center font-serif text-zinc-500 tracking-wider">
                  Sorry for inconvenience, There are no posts in this category,
                  <br /> kindly try any other category from sidebar.
                </div>
              </div>
            )}
          </div>

          <BlogSideBar posts={popular} />
        </div>

        {/* <BlogBottomPosts /> */}
      </div>
    </main>
  );
};

export default BlogCat;

export async function getStaticPaths({ params }) {
  let response = await fetch("http://localhost:5001/api/blog/category");
  let cats = await response.json();
  // Get the paths we want to pre-render based on cats
  const paths = cats.map((cat) => ({
    params: { category: cat.slug },
  }));

  return {
    paths,
    fallback: true,
  };
}

export async function getStaticProps({ params }) {
  // Call an external API endpoint to get posts.
  // You can use any data fetching library
  const resPosts = await fetch(`http://localhost:5001/api/blog/post?category=${params.category}`);

  let posts = await resPosts.json();
  let featured = {};
  let popular = [];
  if (posts && posts[0]) {
    featured = posts[0];
    posts.shift();
    const resPopular = await fetch(
      `http://localhost:5001/api/blog/post?category=${params.category}&sortby=views&pagesize=6`
    );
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
