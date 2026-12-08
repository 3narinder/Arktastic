import { FiEdit } from "react-icons/fi";
import { RiDeleteBin6Line } from "react-icons/ri";

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  listBlogCategories,
  createCategory,
  removeCategory,
} from "../../redux/blogCategory/blogCategory.action";
import Loader from "../../components/Layout/Loader";

const BlogCategoryScreen = () => {
  const dispatch = useDispatch();

  const [category, setcategory] = useState("");

  useEffect(() => {
    dispatch(listBlogCategories());
  }, []);

  const submitHandler = (e) => {
    if (category?.length < 3) return;

    let body = { name: category };
    dispatch(createCategory(body));

    setcategory("");
  };

  const deleteCategory = (id) => {
    dispatch(removeCategory(id));
  };

  const blogCategoryState = useSelector((state) => state.blogCategoryState);

  const { categories, loading } = blogCategoryState;

  return (
    <main className="flex mt-16">
      <div className="m-4 w-full">
        <div className="">
          <input
            className="my-input"
            type="text"
            placeholder="Enter category name"
            value={category}
            onChange={(e) => setcategory(e.target.value.replace(/[^a-z]/gi, ""))}
            required
          />

          <button onSubmit={submitHandler} onClick={submitHandler} className="btn--green">
            add category
          </button>
        </div>

        {/* Product listing */}
        {loading ? (
          <Loader />
        ) : (
          <div className="flex ">
            <div className="mt-4 flex items-center lg:flex-row md:flex-row flex-col ">
              {categories?.map((category) => (
                <div className="flex items-center justify-between bg-white py-2 px-3 mt-2 mr-6 rounded-lg text-gray-500 text-sm">
                  <div className="mr-4 capitalize">{category?.name}</div>

                  <div className="cursor-pointer" onClick={() => deleteCategory(category?._id)}>
                    x
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
};

export default BlogCategoryScreen;
