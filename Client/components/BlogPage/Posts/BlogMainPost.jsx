import Image from "next/future/image";

const BlogMainPost = ({ featured }) => {
  return (
    <div className="mb-16">
      <a href={`/blog/${featured?.category}/${featured?.slug}`}>
        <div className="w-full h-auto mb-6 cursor-pointer hover:grayscale-50 transition-all">
          <Image
            alt={featured?.name}
            src={featured?.featuredImage?.url}
            width={featured?.featuredImage?.imageSettings?.width}
            height={featured?.featuredImage?.imageSettings?.height}
          />
        </div>
        <div className="text-center mb-2">
          <div className="mb-1 uppercase text-center text-xl font-bold tracking-wider hover:text-primary">
            {featured?.name}
          </div>
        </div>
        <div className="mx-4 text-center text-zinc-500 text-sm tracking-wider font-serif">
          {featured?.description.slice(0, 300) + "..."}
        </div>
      </a>
    </div>
  );
};

export default BlogMainPost;
