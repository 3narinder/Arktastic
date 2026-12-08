import React from "react";
import Image from "next/future/image";
import Link from "next/link";

const BlogPost = ({ post }) => {
  return (
    <div>
      <div className="w-full hover:grayscale-50 transition-all h-auto mb-2">
        <Image
          alt={post?.name}
          src={post?.featuredImage?.url}
          width={post?.featuredImage?.imageSettings?.width}
          height={post?.featuredImage?.imageSettings?.height}
        />
      </div>
      <Link passHref href={`/blog/${post.category}/${post.slug}`}>
        <a href="">
          <div className="uppercase tracking-wide text-center font-semibold mb-2 cursor-pointer hover:text-primary">
            {post?.name}
          </div>
        </a>
      </Link>

      <Link href={`/blog/${post.category}/${post.slug}`}>
        <div className="cursor-pointer uppercase tracking-wider font-serif text-center text-sm text-zinc-500 hover:text-primary">
          read more
        </div>
      </Link>
    </div>
  );
};

export default BlogPost;
