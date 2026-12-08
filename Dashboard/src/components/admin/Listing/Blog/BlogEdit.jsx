import isEmpty from "lodash/isEmpty";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getSinglePost, updatePost } from "../../../../redux/blog/blogActions";
import Sigma from "../../../../sigma";
import Loader from "../../../Layout/Loader";
import BlogMenu from "./components/BlogMenu";
import moment from "moment";

const TemplateTraditional = ({ singlePost, saveHandler, loading }) => {
  return (
    <div className="lg:px-32 pt-8 md:px-16 px-4 w-full">
      <div className="flex md:flex-row flex-col">
        <div
          className={`${
            singlePost?.sidebar ? "lg:w-3/4 md:w-3/4 w-full lg:mr-12 md:mr-6 mr-0" : "w-full"
          }`}
        >
          <div className="md:px-1 px-0.5">
            <div className="w-full h-auto relative">
              <div className="absolute top-4 left-4 bg-primary text-white font-semibold text-center text-xs flex items-center justify-center px-4 py-1.5">
                {moment(singlePost?.createdAt).format("DD MMM")}
              </div>
              <img
                className="w-full h-auto"
                src={singlePost?.featuredImage?.url}
                alt={singlePost?.name}
              />
            </div>
            <div className="flex items-center uppercase text-xs tracking-wider text-primary mt-5">
              <div>{singlePost?.category || "category"}</div>

              {singlePost?.metaData?.keywords && (
                <div className="ml-1 text-zinc-500">/ {singlePost?.metaData?.keywords} words</div>
              )}
              {singlePost?.metaData?.readTime && (
                <div className="ml-1 text-zinc-500">/ {singlePost?.metaData?.readTime}</div>
              )}
            </div>

            <h1 className="mt-4 font-semibold leading-9 capitalize md:text-3xl text-xl tracking-wider">
              {singlePost?.name}
            </h1>

            <div className="mt-2 mb-4 text-zinc-500 md:text-[16px] text-[14px] font-serif tracking-wide">
              {singlePost?.description}
            </div>
          </div>

          <Sigma
            page={singlePost}
            loading={loading}
            saveHandler={saveHandler}
            REFRESH={"ADMIN_UPDATE_BLOG_SUCCESS"}
          />
        </div>

        {singlePost?.sidebar && (
          <div
            className={`lg:w-1/4 md:w-1/4 w-full h-auto bg-slate-100 rounded mt-6 flex items-center justify-center`}
          >
            SIDEBAR
          </div>
        )}
      </div>
    </div>
  );
};
const TemplateWide = ({ singlePost, saveHandler, loading }) => {
  return (
    <div>
      <div>
        <img
          src={singlePost?.featuredImage?.url}
          width={singlePost?.featuredImage?.imageSettings?.width}
          height={singlePost?.featuredImage?.imageSettings?.height}
          alt={singlePost?.name}
        />
      </div>
      <div className="lg:px-32 pt-8 md:px-16 px-4 w-full">
        <div className="md:px-1 px-0.5">
          <h1 className="mt-4 font-semibold leading-9 capitalize md:text-3xl text-xl tracking-wider">
            {singlePost?.name}
          </h1>
          <div className="flex items-center text-xs text-zinc-500 uppercase tracking-widest mt-2">
            <div className="text-primary">{singlePost?.category?.split("-").join(" ")}</div>
            {singlePost?.metaData?.keywords && (
              <div className="ml-1">/ {singlePost?.metaData?.keywords} words</div>
            )}
            {singlePost?.metaData?.readTime && (
              <div className="ml-1">/ {singlePost?.metaData?.readTime}</div>
            )}
          </div>
          <div className="mt-2 mb-4 text-zinc-500 md:text-[16px] text-[14px] font-serif tracking-wide">
            {singlePost?.description}
          </div>
        </div>
        <div className="flex md:flex-row flex-col">
          <div
            className={`${
              singlePost?.sidebar ? "lg:w-3/4 md:w-3/4 w-full lg:mr-12 md:mr-6 mr-0" : "w-full"
            }`}
          >
            <Sigma
              page={singlePost}
              loading={loading}
              saveHandler={saveHandler}
              REFRESH={"ADMIN_UPDATE_BLOG_SUCCESS"}
            />
          </div>

          {singlePost?.sidebar && (
            <div
              className={`lg:w-1/4 md:w-1/4 w-full h-auto bg-slate-100 rounded mt-6 flex items-center justify-center`}
            >
              SIDEBAR
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
const TemplateWideModern = ({ singlePost, saveHandler, loading }) => {
  return (
    <div className="relative">
      <div>
        <img
          src={singlePost?.featuredImage?.url}
          width={singlePost?.featuredImage?.imageSettings?.width}
          height={singlePost?.featuredImage?.imageSettings?.height}
          alt={singlePost?.name}
        />
      </div>
      <div className="absolute top-6 left-6 bg-white text-zinc-500 font-semibold text-center text-xs flex items-center justify-center w-14 h-8">
        09 FEB
      </div>
      <div className="mt-8 w-full ">
        <div className="md:mx-28 mx-0 relative z-10 bg-white md:px-20 md:py-10 px-4 py-4 md:-mt-32 -mt-20 ">
          <div className="md:px-1 px-0.5 bg-white">
            <h1 className="mt-4 font-semibold leading-9 capitalize md:text-3xl text-xl tracking-wider">
              {singlePost?.name}
            </h1>
            <div className="flex items-center text-xs text-zinc-500 uppercase tracking-widest mt-2">
              <div className="text-primary">{singlePost?.category?.split("-").join(" ")}</div>
              {singlePost?.metaData?.keywords && (
                <div className="ml-1">/ {singlePost?.metaData?.keywords} words</div>
              )}
              {singlePost?.metaData?.readTime && (
                <div className="ml-1">/ {singlePost?.metaData?.readTime}</div>
              )}
            </div>
            <div className="mt-2 mb-4 text-zinc-500 md:text-[16px] text-[14px] font-serif tracking-wide">
              {singlePost?.description}
            </div>
          </div>
          <div className="flex md:flex-row flex-col">
            <div
              className={`${
                singlePost?.sidebar ? "lg:w-3/4 md:w-3/4 w-full lg:mr-12 md:mr-6 mr-0" : "w-full"
              }`}
            >
              <Sigma
                page={singlePost}
                loading={loading}
                saveHandler={saveHandler}
                REFRESH={"ADMIN_UPDATE_BLOG_SUCCESS"}
              />
            </div>

            {singlePost?.sidebar && (
              <div
                className={`lg:w-1/4 md:w-1/4 w-full h-auto bg-slate-100 rounded mt-6 flex items-center justify-center`}
              >
                SIDEBAR
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
const TemplateVertical = ({ singlePost, saveHandler, loading }) => {
  return (
    <div>
      <div className="flex md:flex-row flex-col w-full bg-red-50">
        <div className="relative w-full h-auto">
          <img
            className="w-full h-auto"
            src={singlePost?.featuredImage?.url}
            alt={singlePost?.name}
          />
        </div>
        <div className="flex items-center flex-col justify-center md:p-24 text-center p-2">
          <div className=" text-zinc-600 font-semibold text-center text-sm tracking-wider flex items-center justify-center w-14 h-8">
            09 FEB
          </div>
          <h1 className="mt-4 font-semibold leading-9 capitalize md:text-6xl leading-10 text-xl font-serif tracking-wider">
            {singlePost?.name}
          </h1>
        </div>
      </div>

      <div className="lg:px-32 pt-8 md:px-16 px-4 w-full">
        <div className="md:px-1 px-0.5">
          <div className="flex items-center text-xs text-zinc-500 uppercase tracking-widest mt-2">
            <div className="text-primary">{singlePost?.category?.split("-").join(" ")}</div>
            {singlePost?.metaData?.keywords && (
              <div className="ml-1">/ {singlePost?.metaData?.keywords} words</div>
            )}
            {singlePost?.metaData?.readTime && (
              <div className="ml-1">/ {singlePost?.metaData?.readTime}</div>
            )}
          </div>
          <div className="mt-2 mb-4 text-zinc-500 md:text-[16px] text-[14px] font-serif tracking-wide">
            {singlePost?.description}
          </div>
        </div>
        <div className="flex md:flex-row flex-col">
          <div
            className={`${
              singlePost?.sidebar ? "lg:w-3/4 md:w-3/4 w-full lg:mr-12 md:mr-6 mr-0" : "w-full"
            }`}
          >
            <Sigma
              page={singlePost}
              loading={loading}
              saveHandler={saveHandler}
              REFRESH={"ADMIN_UPDATE_BLOG_SUCCESS"}
            />
          </div>

          {singlePost?.sidebar && (
            <div
              className={`lg:w-1/4 md:w-1/4 w-full h-auto bg-slate-100 rounded mt-6 flex items-center justify-center`}
            >
              SIDEBAR
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const BlogEdit = ({ bid }) => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getSinglePost(bid));
  }, [dispatch, bid]);

  const blogState = useSelector((state) => state.blogState);
  const { singlePost, loading } = blogState;

  const saveHandler = () => {
    dispatch(updatePost(bid, singlePost));
  };
  return (
    <div className="blog-post">
      {!isEmpty(singlePost) && <BlogMenu post={singlePost} REFRESH={"ADMIN_UPDATE_BLOG_SUCCESS"} />}

      {isEmpty(singlePost) ? (
        <Loader />
      ) : (
        <>
          {
            {
              TRADITIONAL: (
                <TemplateTraditional
                  singlePost={singlePost}
                  loading={loading}
                  saveHandler={saveHandler}
                />
              ),
              WIDE: (
                <TemplateWide singlePost={singlePost} loading={loading} saveHandler={saveHandler} />
              ),
              WIDE_MODERN: (
                <TemplateWideModern
                  singlePost={singlePost}
                  loading={loading}
                  saveHandler={saveHandler}
                />
              ),
              VERTICAL: (
                <TemplateVertical
                  singlePost={singlePost}
                  loading={loading}
                  saveHandler={saveHandler}
                />
              ),
            }[singlePost?.postType]
          }
        </>
      )}
    </div>
  );
};

export default BlogEdit;
