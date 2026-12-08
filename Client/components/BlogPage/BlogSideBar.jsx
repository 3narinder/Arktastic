import React from "react";

import BlogCategories from "./SideComponents/BlogCategories";
import BlogPostGrid from "./SideComponents/BlogPostGrid";
import BlogSidePosts from "./SideComponents/BlogSidePosts";
import BlogSocial from "./SideComponents/BlogSocial";

const BlogSideBar = ({ posts, title }) => {
  return (
    <div className="lg:w-1/4 md:w-1/4 w-full lg:mt-0 md:mt-0 mt-5">
      {posts?.length > 0 && <BlogSidePosts title={title || "Popular Posts"} posts={posts} />}

      <BlogCategories />

      <BlogPostGrid />

      <BlogSocial />
    </div>
  );
};

export default BlogSideBar;
