import { FiEdit } from "react-icons/fi";
import { RiDeleteBin6Line } from "react-icons/ri";
import { Link } from "react-router-dom";
import moment from "moment";

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { listBlogPosts, createPost, removePost } from "../../redux/blog/blogActions";
import Loader from "../../components/Layout/Loader";

const BlogListScreen = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(listBlogPosts());
  }, []);

  const createPostHandler = () => {
    let body = {
      name: `This is the title - ${Math.floor(Math.random() * 10000)}`,
      category: "uncategorized",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum",
    };
    dispatch(createPost(body));
  };

  const removeHandler = (pid) => {
    dispatch(removePost(pid));
  };

  const blogState = useSelector((state) => state.blogState);
  const { posts, loading } = blogState;

  return (
    <main className="flex mt-16">
      <div className="m-4 w-full">
        <div className="flex items-center mb-4 mx-2">
          <Link to="/blog/category">
            <button className="btn--secondary mr-2">Blog categories</button>
          </Link>

          <button disabled={loading} onClick={() => createPostHandler()} className="btn--green">
            create post
          </button>
        </div>

        {/* top info */}
        {/* <div className="flex items-center justify-between">
          <div className="flex items-center bg-white px-6 py-4 rounded-lg mr-4">
            <div className="mr-2 bg-teal-100 p-2 text-teal-600 text-xl rounded-lg">
              <FaUsers className="" />
            </div>

            <div>
              <div className="text-zinc-600 font-bold">14.200</div>
              <div className="text-xxs text-zinc-300">Followers</div>
            </div>
          </div>

          <div className="flex items-center bg-white px-6 py-4 rounded-lg mr-4">
            <div className="mr-2 bg-teal-100 p-2 text-teal-600 text-xl rounded-lg">
              <FaUsers className="" />
            </div>

            <div>
              <div className="text-zinc-600 font-bold">14.200</div>
              <div className="text-xxs text-zinc-300">Followers</div>
            </div>
          </div>

          <div className="flex items-center bg-white px-6 py-4 rounded-lg mr-4">
            <div className="mr-2 bg-teal-100 p-2 text-teal-600 text-xl rounded-lg">
              <FaUsers className="" />
            </div>

            <div>
              <div className="text-zinc-600 font-bold">14.200</div>
              <div className="text-xxs text-zinc-300">Followers</div>
            </div>
          </div>

          <div className="flex items-center bg-white px-6 py-4 rounded-lg mr-4">
            <div className="mr-2 bg-teal-100 p-2 text-teal-600 text-xl rounded-lg">
              <FaUsers className="" />
            </div>

            <div>
              <div className="text-zinc-600 font-bold">14.200</div>
              <div className="text-xxs text-zinc-300">Followers</div>
            </div>
          </div>
        </div> */}

        {/* Product listing */}
        {loading ? (
          <Loader />
        ) : (
          <div className="flex flex-col">
            <div className="-my-2 overflow-x-auto lg:-mx-6">
              <div className="py-2 align-middle inline-block min-w-full sm:px-6 lg:px-8">
                <div className=" overflow-hidden">
                  <table className="min-w-full divide-y divide-gray-200">
                    {/*Table Header */}
                    <thead className="bg-zinc-50 reuseable-table-header">
                      <tr>
                        <th
                          scope="col"
                          className="px-6 py-3 text-left text-xs font-semibold text-zinc-500 capitalize tracking-wider"
                        >
                          No
                        </th>

                        <th
                          scope="col"
                          className="px-6 py-3 text-left text-xs font-semibold text-zinc-500 capitalize tracking-wider"
                        >
                          article title
                        </th>

                        <th
                          scope="col"
                          className="px-6 py-3 text-left text-xs font-semibold text-zinc-500 capitalize tracking-wider"
                        >
                          post date
                        </th>

                        <th
                          scope="col"
                          className="px-6 py-3 text-left text-xs font-semibold text-zinc-500 capitalize tracking-wider"
                        >
                          category
                        </th>

                        <th
                          scope="col"
                          className="px-6 py-3 text-left text-xs font-semibold text-zinc-500 capitalize tracking-wider"
                        >
                          views
                        </th>

                        <th
                          scope="col"
                          className="px-6 py-3 text-left text-xs font-semibold text-zinc-500 capitalize tracking-wider"
                        >
                          Edit
                        </th>

                        <th
                          scope="col"
                          className="px-6 py-3 text-left text-xs font-semibold text-zinc-500 capitalize tracking-wider"
                        >
                          Delete
                        </th>
                      </tr>
                    </thead>

                    <tbody className="bg-white divide-y divide-gray-200 text-zinc-500">
                      {posts?.map((post, index) => (
                        <tr className="text-sm">
                          <td className="px-6 py-4 whitespace-nowrap w-10">{index + 1}</td>
                          <td className="px-6 py-4 whitespace-nowrap w-10">
                            <div className="flex items-center">
                              <div className="flex-shrink-0 h-10 w-10 ">
                                <img
                                  className="h-10 w-10 rounded-md"
                                  src={post?.featuredImage.url}
                                  alt=""
                                />
                              </div>
                              <div className="ml-4">
                                <div className="text-sm font-semibold capitalize text-zinc-500 mb-1">
                                  {post?.name.slice(0, 30) + "..."}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap w-10">
                            {moment(post?.createdAt).format("YYYY-MM-DD")}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap w-10">
                            <span className=" px-3 py-1 text-xs capitalize bg-red-300 rounded-lg text-white">
                              {post?.category?.split("-")?.join(" ")}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap w-10">{post?.views}</td>
                          <td className="px-6 py-4 whitespace-nowrap w-10">
                            <Link to={`/blog/postedit/${post._id}`}>
                              <FiEdit className="text-lg cursor-pointer" />
                            </Link>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap w-10">
                            <RiDeleteBin6Line
                              onClick={() => removeHandler(post._id)}
                              className="text-lg cursor-pointer"
                            />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
};

export default BlogListScreen;
