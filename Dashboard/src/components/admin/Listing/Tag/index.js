import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { tagList, tagRemove } from "../../../../redux/tag/tagActions";
import { MdDelete } from "react-icons/md";
import { FiEdit2 } from "react-icons/fi";
import Loader from "../../../Layout/Loader";
import { MERCHANT_PRODUCT_LIST_RESET } from "../../../../redux/products/productTypes";
const Tag = () => {
  // Hooks
  const dispatch = useDispatch();

  const tagState = useSelector((state) => state.tagState);
  const { tags, loading } = tagState;

  useEffect(() => {
    dispatch(tagList());
    dispatch({ type: MERCHANT_PRODUCT_LIST_RESET });
  }, []);

  const handleTagDelete = (id) => {
    if (window.confirm("are you sure?")) {
      dispatch(tagRemove(id));
    }
  };
  return (
    <div className="py-4 m-2">
      <div className="flex justify-between items-center">
        <h2>Tags</h2>
        <Link to="/create/tag" className="btn--primary">
          create
        </Link>
      </div>
      <div className="flex lg:flex-row flex-wrap flex-col relative mt-4 bg-white">
        {loading ? (
          <Loader />
        ) : (
          tags?.map((tag) => (
            <div className="relative tag">
              <Link to={`/add/tag/${tag.name}/${tag._id}`}>
                <div
                  key={tag._id}
                  className="my-2 mx-2 py-2 px-8 bg-white border-solid border relative hover:border-blue-400 cursor-pointer "
                >
                  {tag.name}
                  <span
                    className="w-full absolute bottom-0 left-0 h-1"
                    style={{ background: tag.color }}
                  ></span>
                </div>
              </Link>

              <Link to={`/update/tag/${tag._id}`}>
                <span className="absolute -top-1 right-0 rounded-full shadow-lg p-1 bg-zinc-50 tag-icon">
                  <FiEdit2 size={12} />
                </span>
              </Link>
              <span
                onClick={() => handleTagDelete(tag._id)}
                className="absolute -bottom-1 right-0 rounded-full shadow-lg p-1 bg-red-100 tag-icon"
              >
                <MdDelete size={12} className="text-red-800" />
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Tag;
