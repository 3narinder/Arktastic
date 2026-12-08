import dayjs from "dayjs";
import Image from "next/future/image";

export const TemplateTraditional = ({ post, Sigma, Sidebar, popular }) => {
  return (
    <div className="lg:px-32 pt-8 md:px-16 px-4 w-full">
      <div className="flex md:flex-row flex-col">
        <div
          className={`${
            post?.sidebar ? "lg:w-3/4 md:w-3/4 w-full lg:mr-12 md:mr-6 mr-0" : "w-full"
          }`}
        >
          <div className="md:px-1 px-0.5">
            <div className="w-full h-auto relative">
              <div className="absolute top-4 left-4 bg-primary text-white font-semibold text-center text-xs flex items-center justify-center px-4 py-1.5">
                {dayjs(post?.createdAt).format("DD MMM")}
              </div>
              <Image
                priority={true}
                quality={85}
                width={post?.featuredImage?.imageSettings?.width}
                height={post?.featuredImage?.imageSettings?.height}
                className="w-full h-auto"
                src={post?.featuredImage?.url}
                alt={post?.name}
              />
            </div>

            <div className="flex items-center uppercase text-xs tracking-wider text-primary mt-5">
              <div>{post?.category || "uncategorised"}</div>

              {post?.metaData?.keywords && (
                <div className="ml-1 text-zinc-500">/ {post?.metaData?.keywords} words</div>
              )}
              {post?.metaData?.readTime && (
                <div className="ml-1 text-zinc-500">/ {post?.metaData?.readTime}</div>
              )}
            </div>

            <h1 className="mt-4 font-semibold leading-9 capitalize md:text-3xl text-xl tracking-wider">
              {post?.name}
            </h1>

            <div className="mt-2 mb-4 text-zinc-500 md:text-[16px] text-[14px] font-serif tracking-wide">
              {post?.description}
            </div>
          </div>

          <Sigma page={post} />
        </div>

        {post?.sidebar && <Sidebar title="Related Posts" posts={popular} />}
      </div>
    </div>
  );
};
export const TemplateWide = ({ post, Sigma, Sidebar, popular }) => {
  return (
    <div>
      <div className="w-full h-auto">
        <Image
          priority={true}
          src={post?.featuredImage?.url}
          width={post?.featuredImage?.imageSettings?.width}
          height={post?.featuredImage?.imageSettings?.height}
          alt={post?.name}
          quality={85}
        />
      </div>

      <div className="lg:px-32 pt-8 md:px-16 px-4 w-full">
        <div className="md:px-1 px-0.5">
          <h1 className="mt-4 font-semibold leading-9 capitalize md:text-3xl text-xl tracking-wider">
            {post?.name}
          </h1>
          <div className="flex items-center text-xs text-zinc-500 uppercase tracking-widest mt-2">
            <div className="text-primary">{post?.category?.split("-").join(" ")}</div>
            {post?.metaData?.keywords && (
              <div className="ml-1">/ {post?.metaData?.keywords} words</div>
            )}
            {post?.metaData?.readTime && <div className="ml-1">/ {post?.metaData?.readTime}</div>}
          </div>
          <div className="mt-2 mb-4 text-zinc-500 md:text-[16px] text-[14px] font-serif tracking-wide">
            {post?.description}
          </div>
        </div>
        <div className="flex md:flex-row flex-col">
          <div
            className={`${
              post?.sidebar ? "lg:w-3/4 md:w-3/4 w-full lg:mr-12 md:mr-6 mr-0" : "w-full"
            }`}
          >
            <Sigma page={post} />
          </div>

          {post?.sidebar && <Sidebar title="Related Posts" posts={popular} />}
        </div>
      </div>
    </div>
  );
};
export const TemplateWideModern = ({ post, Sigma, Sidebar, popular }) => {
  return (
    <div className="relative">
      <div>
        <Image
          priority={true}
          src={post?.featuredImage?.url}
          width={post?.featuredImage?.imageSettings?.width}
          height={post?.featuredImage?.imageSettings?.height}
          alt={post?.name}
          quality={85}
        />
      </div>

      <div className="absolute top-6 left-6 bg-white text-zinc-500 font-semibold text-center text-xs flex items-center justify-center w-14 h-8">
        09 FEB
      </div>
      <div className="mt-8 w-full ">
        <div className="md:mx-28 mx-0 relative z-10 bg-white md:px-20 md:py-10 px-4 py-4 md:-mt-32 -mt-20 ">
          <div className="md:px-1 px-0.5 bg-white">
            <h1 className="mt-4 font-semibold leading-9 capitalize md:text-3xl text-xl tracking-wider">
              {post?.name}
            </h1>
            <div className="flex items-center text-xs text-zinc-500 uppercase tracking-widest mt-2">
              <div className="text-primary">{post?.category?.split("-").join(" ")}</div>
              {post?.metaData?.keywords && (
                <div className="ml-1">/ {post?.metaData?.keywords} words</div>
              )}
              {post?.metaData?.readTime && <div className="ml-1">/ {post?.metaData?.readTime}</div>}
            </div>
            <div className="mt-2 mb-4 text-zinc-500 md:text-[16px] text-[14px] font-serif tracking-wide">
              {post?.description}
            </div>
          </div>
          <div className="flex md:flex-row flex-col">
            <div
              className={`${
                post?.sidebar ? "lg:w-3/4 md:w-3/4 w-full lg:mr-12 md:mr-6 mr-0" : "w-full"
              }`}
            >
              <Sigma page={post} />
            </div>
            {post?.sidebar && <Sidebar title="Related Posts" posts={popular} />}
          </div>
        </div>
      </div>
    </div>
  );
};
export const TemplateVertical = ({ post, Sigma, Sidebar, popular }) => {
  return (
    <div>
      <div className="flex md:flex-row flex-col w-full bg-red-50">
        <div className="relative w-full h-auto">
          <Image
            priority={true}
            width={post?.featuredImage?.imageSettings?.width}
            height={post?.featuredImage?.imageSettings?.height}
            className="w-full h-auto"
            src={post?.featuredImage?.url}
            alt={post?.name}
            quality={85}
          />
        </div>
        <div className="flex items-center flex-col justify-center md:p-24 text-center p-2">
          <div className=" text-zinc-600 font-semibold text-center text-sm tracking-wider flex items-center justify-center w-14 h-8">
            09 FEB
          </div>
          <h1 className="mt-4 font-semibold leading-9 capitalize md:text-6xl leading-10 text-xl font-serif tracking-wider">
            {post?.name}
          </h1>
        </div>
      </div>

      <div className="lg:px-32 pt-8 md:px-16 px-4 w-full">
        <div className="md:px-1 px-0.5">
          <div className="flex items-center text-xs text-zinc-500 uppercase tracking-widest mt-2">
            <div className="text-primary">{post?.category?.split("-").join(" ")}</div>
            {post?.metaData?.keywords && (
              <div className="ml-1">/ {post?.metaData?.keywords} words</div>
            )}
            {post?.metaData?.readTime && <div className="ml-1">/ {post?.metaData?.readTime}</div>}
          </div>
          <div className="mt-2 mb-4 text-zinc-500 md:text-[16px] text-[14px] font-serif tracking-wide">
            {post?.description}
          </div>
        </div>
        <div className="flex md:flex-row flex-col">
          <div
            className={`${
              post?.sidebar ? "lg:w-3/4 md:w-3/4 w-full lg:mr-12 md:mr-6 mr-0" : "w-full"
            }`}
          >
            <Sigma page={post} />
          </div>

          {post?.sidebar && <Sidebar title="Related Posts" posts={popular} />}
        </div>
      </div>
    </div>
  );
};
