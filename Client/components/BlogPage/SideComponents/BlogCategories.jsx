import Link from "next/link";
import React from "react";

const BlogCategories = () => {
  return (
    <div className="mb-16">
      <div className="text-left mb-8">
        <div className="mb-1 uppercase font-semibold tracking-widest">categories</div>
      </div>

      <div className="w-full">
        <Link href="/blog">
          <div className="bg-zinc-100 cursor-pointer hover:bg-zinc-200 py-3 text-sm font-medium tracking-wider text-center uppercase mb-2">
            All posts
          </div>
        </Link>
        <Link href="/blog/beauty">
          <div className="bg-zinc-100 cursor-pointer hover:bg-zinc-200 py-3 text-sm font-medium tracking-wider text-center uppercase mb-2">
            Beauty
          </div>
        </Link>
        <Link href="/blog/watches">
          <div className="bg-zinc-100 cursor-pointer hover:bg-zinc-200 py-3 text-sm font-medium tracking-wider text-center uppercase mb-2">
            Watches
          </div>
        </Link>
        <Link href="/blog/how-to">
          <div className="bg-zinc-100 cursor-pointer hover:bg-zinc-200 py-3 text-sm font-medium tracking-wider text-center uppercase mb-2">
            How To
          </div>
        </Link>
      </div>
    </div>
  );
};

export default BlogCategories;
