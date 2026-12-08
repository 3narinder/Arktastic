import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { BiMenu, BiSave, BiX } from "react-icons/bi";
import { ElInput, ElOptions, ElSelect, ElTextArea } from "../../../../../sigma/engine/Blobs/inputs";
import FnImageUpload from "../../../../../sigma/engine/Functionality/FnImageUpload";
import reactImageSize from "react-image-size";
import { TbLayoutSidebarRightCollapse, TbLayoutSidebarRightExpand } from "react-icons/tb";
import { listAllBlogCategories } from "../../../../../redux/category/categoryActions";

const BlogMenu = ({ post, REFRESH }) => {
  const dispatch = useDispatch();

  const [isOpen, setisOpen] = useState(false);
  const [images, setimages] = useState(
    post.featuredImage?.url ? [{ url: post?.featuredImage?.url }] : []
  );

  const [files, setFiles] = useState([]);
  const [localState, setlocalState] = useState({});

  useEffect(() => {
    resetHandler();
  }, [post]);

  useEffect(() => {
    dispatch(listAllBlogCategories());
  }, []);

  const categoryState = useSelector((state) => state.categoryState);
  const { categories } = categoryState;

  const resetHandler = () => {
    setlocalState({
      ...localState,
      name: post?.name,
      description: post?.description,
      metaTitle: post?.metaTitle,
      redirection: post?.redirection,
      isActive: post?.isActive,
      sidebar: post?.sidebar,
      category: post?.category,
      postType: post?.postType,
      author: post?.author,
      metaData: post?.metaData,
    });
  };

  const sendImage = async () => {
    const { width, height } = await reactImageSize(images[0]?.url);
    return {
      url: images[0].url,
      public_id: images[0].public_id,
      imageSettings: { width, height },
    };
  };

  const submitHandler = async () => {
    post.name = localState.name;
    post.description = localState.description;
    post.metaTitle = localState.name;
    post.redirection = localState.redirection;
    post.isActive = localState.isActive;
    post.sidebar = localState.sidebar;
    post.featuredImage = await sendImage();
    post.category = localState.category;
    post.postType = localState.postType;
    post.author = localState.author;
    post.metaData = localState.metaData;

    saveToState();
    setisOpen((prev) => !isOpen);
  };

  const saveToState = () => {
    dispatch({ type: REFRESH, payload: post });
  };

  function getPropByString(obj, propString) {
    if (!propString) return obj;

    var prop,
      props = propString.split(".");

    for (var i = 0, iLen = props.length - 1; i < iLen; i++) {
      prop = props[i];

      var candidate = obj[prop];
      if (candidate !== undefined) {
        obj = candidate;
      } else {
        break;
      }
    }
    return obj[props[i]];
  }

  let compareField = (fieldName) => {
    if (typeof getPropByString(post, fieldName) == "undefined") return true;
    if (!post) return false;
    if (getPropByString(localState, fieldName) != getPropByString(post, fieldName)) return false;
    return true;
  };

  const openHandler = () => {
    let fields = [
      "name",
      "description",
      "metaTitle",
      "metaDescription",
      "redirection",
      "sidebar",
      "category",
      "postType",
      "author",
    ];
    let ask = false;
    for (let i = 0; i < fields.length; i++) {
      if (!compareField(fields[i])) {
        ask = true;
      }
    }

    if (post?.featuredImage?.url !== images[0]?.url) {
      ask = true;
    }

    if (ask && window.confirm("There are unsaved changes, do you wish to save them?")) {
      submitHandler();
      return;
    } else {
      setisOpen(() => !isOpen);
      resetHandler();
    }
  };

  const isActiveSetHandler = (val) => {
    if (val == "on") {
      setlocalState({ ...localState, isActive: true });
    } else {
      setlocalState({ ...localState, isActive: false });
    }
  };

  return (
    <>
      {/* MENU */}
      <div
        className={`px-4 py-8 bg-zinc-0 shadow-lg bg-white fixed top-0 z-40 w-96 ${
          isOpen ? "-left-1" : "-left-96"
        } transition-all h-screen `}
      >
        {/* TRIGGER */}
        <div
          onClick={openHandler}
          className={`absolute top-0 -right-7 z-50 bg-slate-100 text-zinc-800 rounded-r-md cursor-pointer hover:shadow-none transition-all p-1 `}
        >
          {isOpen ? <BiX size={20} /> : <BiMenu size={20} />}
        </div>

        {/* SAVE */}
        <div
          onClick={submitHandler}
          className={`absolute bottom-0 left-0 w-full bg-zinc-200 text-zinc-500 rounded-r-md cursor-pointer hover:shadow-none transition-all p-1 flex items-center justify-center`}
        >
          <div className="flex items-center justify-center">
            <BiSave size={16} className="mr-2" />
            <div>Save</div>
          </div>
        </div>

        {/* BODY */}

        <div className="m-5 overflow-y-auto max-h-[85vh]">
          <div className="">
            <FnImageUpload setFiles={setFiles} setimages={setimages} images={images} />
          </div>

          <div className="mt-4 ">
            <ElInput
              label="Name"
              name="name"
              value={localState.name}
              onChange={(e) => setlocalState({ ...localState, name: e.target.value })}
            />
            <ElTextArea
              label="Description"
              name="description"
              value={localState.description}
              onChange={(e) => setlocalState({ ...localState, description: e.target.value })}
            />
            <ElInput
              label="Meta Title"
              name="metaTitle"
              value={localState.metaTitle}
              onChange={(e) => setlocalState({ ...localState, metaTitle: e.target.value })}
            />
            <ElSelect
              label="Active"
              name="isActive"
              value={localState?.isActive ? "on" : "off"}
              onChange={(e) => isActiveSetHandler(e.target.value)}
            >
              <option value="off">Draft</option>
              <option value="on">Active</option>
            </ElSelect>

            <ElOptions
              onClick={(e) => setlocalState({ ...localState, sidebar: e === "on" })}
              label="Sidebar"
              value={localState?.sidebar ? "on" : "off"}
              data={[
                { text: "off", icon: <TbLayoutSidebarRightCollapse /> },
                { text: "on", icon: <TbLayoutSidebarRightExpand /> },
              ]}
            />
            <ElSelect
              label="Category"
              name="category"
              value={localState?.category}
              onChange={(e) => setlocalState({ ...localState, category: e.target.value })}
            >
              <option selected disabled value="">
                Select
              </option>
              {categories?.map((cat) => (
                <option value={cat.slug}>{cat.name}</option>
              ))}
            </ElSelect>
            <ElSelect
              label="Style"
              name="postType"
              value={localState?.postType}
              onChange={(e) =>
                setlocalState({
                  ...localState,
                  postType: e.target.value,
                })
              }
            >
              <option selected disabled value="">
                Select
              </option>
              <option value="TRADITIONAL">Traditional</option>
              <option value="WIDE">Wide</option>
              <option value="WIDE_MODERN">Wide Modern</option>
              <option value="VERTICAL">Vertical</option>
            </ElSelect>

            <ElInput
              label="Author"
              name="name"
              value={localState.author}
              onChange={(e) => setlocalState({ ...localState, author: e.target.value })}
            />
            <ElInput
              label="Keywords"
              name="keywords"
              value={localState?.metaData?.keywords}
              type="number"
              placeholder="(Optional) - number of keywords"
              onChange={(e) =>
                setlocalState((prev) => ({
                  ...prev,
                  metaData: { ...prev.metaData, keywords: e.target.value },
                }))
              }
            />
            <ElInput
              label="Read Time"
              name="readTime"
              value={localState?.metaData?.readTime}
              placeholder="(Optional) - Read time"
              onChange={(e) =>
                setlocalState((prev) => ({
                  ...prev,
                  metaData: { ...prev.metaData, readTime: e.target.value },
                }))
              }
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default BlogMenu;
