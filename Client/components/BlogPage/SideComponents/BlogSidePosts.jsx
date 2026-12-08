import React from "react";
import dayjs from "dayjs";
import Link from "next/link";

const BlogSidePosts = ({ title, posts }) => {
  return (
    <div className="mb-16">
      <div className="text-left mb-8">
        <div className="mb-1 uppercase font-semibold tracking-widest">{title}</div>
      </div>

      {/* recent posts */}
      <div>
        {posts?.map((post) => (
          <Link key={post?._id} href={`/blog/${post.category}/${post.slug}`}>
            <div className="flex mb-8">
              <div className="h-auto w-40 mr-4 cursor-pointer">
                <img className="h-auto w-40" src={post?.featuredImage?.url} />
              </div>

              <div className="w-full -mt-0.5">
                <div className="uppercase text-xs tracking-wide font-semibold mb-1 cursor-pointer">
                  {post?.name.slice(0, 200) + "..."}
                </div>

                {/* <div className="text-xs mb-3">{post?.description.slice(0, 55) + "..."}</div> */}

                <div className="text-xs text-zinc-400">
                  {dayjs(post?.createdAt).format("DD/MM/YYYY")}
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default BlogSidePosts;
