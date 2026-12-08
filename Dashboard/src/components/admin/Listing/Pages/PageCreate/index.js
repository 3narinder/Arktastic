import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { listallbrands } from "../../../../../redux/brand/brandActions";
import { listAllCategories, singleCategory } from "../../../../../redux/category/categoryActions";
import { SimpleInputField } from "../../../../reusable/InputField/InputField";
import MyAutoComplete from "../../../../reusable/reuseableComponents/MyAutoComplete";
import Loader from "../../../../Layout/Loader";
import { createPages, getGeneratedPages } from "../../../../../redux/page/pageActions";
import { ADMIN_PAGE_GENERATE_RESET } from "../../../../../redux/page/pageTypes";
import { FiExternalLink } from "react-icons/fi";
import { ImSpinner2 } from "react-icons/im";
import { CLIENT_URL } from "../../../../../config/keys";

const RenderPagesUrl = ({ el, setSelect, select }) => {
  const selectHandler = (e) => {
    let index = select.findIndex((item) => item.url == e.url);
    if (index < 0) {
      setSelect([...select, el]);
    } else {
      select.splice(index, 1);
      setSelect([...select]);
    }
  };
  return (
    <div
      className={`text-xs py-2 lowercase pl-6 pr-4 rounded mr-2 mb-2 bg-zinc-100 flex items-center`}
    >
      <span
        className={`border border-solid border-gray-600 rounded-sm w-3 h-3 cursor-pointer ${
          select?.find((i) => i.url === el.url) ? "bg-zinc-600" : "bg-transparent"
        }`}
        onClick={() => selectHandler(el)}
      ></span>
      <span className="mx-2">{el.url}</span>
      <a href={`${CLIENT_URL.slice(0, -1)}${el.url}`} target="_blank">
        <FiExternalLink />
      </a>
    </div>
  );
};

const PageCreate = ({ type }) => {
  const dispatch = useDispatch();
  const [primaryField, setprimaryField] = useState("");
  const [selectedCategory, setselectedCategory] = useState("");

  const [creation, setcreation] = useState([]);
  const [removal, setremoval] = useState([]);

  useEffect(() => {
    if (type.length > 0 && type === "brand") {
      dispatch(listallbrands());
    } else if (type.length > 0 && type === "category") {
      dispatch(listAllCategories());
    } else if (type.length > 0 && type === "subcategory") {
      dispatch(listAllCategories());
    }
  }, [type]);

  const brandState = useSelector((state) => state.brandState);
  const { allBrands } = brandState;

  const pageState = useSelector((state) => state.pageState);
  const { pagesToGenerate, loading, error } = pageState;

  const categoryState = useSelector((state) => state.categoryState);
  const { categories, category } = categoryState;

  const submitHandler = async (e) => {
    e.preventDefault();
    dispatch(getGeneratedPages({ pageType: type, [type]: primaryField }));
  };
  const handleCategorySelect = (val) => {
    dispatch(singleCategory(val));
    setselectedCategory(val);
  };

  const addPageHandler = () => {
    let body = {
      type,
    };

    body["creation"] = creation;
    body["removal"] = removal;
    dispatch(createPages(body));
  };
  return (
    <div className="bg-white p-5 rounded">
      <div>
        <h5>Create Pages</h5>
        {error && <div className="text-red-500 text-xs">{error}</div>}
        <form className="mt-6">
          {type === "brand" ? (
            <div className="w-full">
              <div className="w-full mb-4">
                {!allBrands ? (
                  <div className="relative h-[68px]">
                    <Loader />
                  </div>
                ) : (
                  <MyAutoComplete
                    setvalue={(e) => setprimaryField(e.slug)}
                    displayField="name"
                    placeholder="select brand you want to add"
                    label="Select Brand"
                    data={allBrands}
                  />
                )}
              </div>
            </div>
          ) : type === "subcategory" ? (
            <div className="w-full mb-4">
              {!categories ? (
                <div className="relative h-[68px]">
                  <Loader />
                </div>
              ) : (
                <>
                  <MyAutoComplete
                    disabled={pagesToGenerate && true}
                    setvalue={(e) => handleCategorySelect(e.slug)}
                    displayField="name"
                    placeholder="select category you want to add"
                    label="Select category"
                    data={categories}
                  />
                  {category && category?.subcategories?.length > 0 && (
                    <>
                      <div className="mb-4 my-label">{category.name} Subcategories</div>
                      <div className="flex items-center flex-wrap">
                        {category?.subcategories?.map((sub) => (
                          <div
                            onClick={() => {
                              setprimaryField(sub);
                              dispatch({ type: ADMIN_PAGE_GENERATE_RESET });
                            }}
                            className={`text-xs py-1 uppercase px-3 rounded mr-2 mb-2 cursor-pointer ${
                              primaryField === sub ? "bg-teal-500 text-white" : "bg-zinc-100"
                            }`}
                          >
                            {sub}
                          </div>
                        ))}
                      </div>
                    </>
                  )}
                </>
              )}
            </div>
          ) : type === "category" ? (
            <MyAutoComplete
              disabled={pagesToGenerate && true}
              setvalue={(e) => setprimaryField(e.slug)}
              displayField="name"
              placeholder="select category you want to add"
              label="Select category"
              data={categories}
            />
          ) : (
            <div className="relative">
              <SimpleInputField
                name="primaryField"
                label="Add Store Name"
                value={primaryField}
                onChange={(e) => setprimaryField(e.target.value.toLowerCase().split(" ").join("-"))}
              />
              {/* <div className="absolute text-sm text-zinc-400 right-12 top-8">-store</div> */}
            </div>
          )}
          <div className="mt-6">
            {pagesToGenerate ? (
              <button
                onClick={addPageHandler}
                disabled={loading || !primaryField}
                className="btn--primary"
              >
                {loading ? <ImSpinner2 className="animate-spin" /> : "Create Pages"}
              </button>
            ) : (
              <button
                onClick={submitHandler}
                disabled={loading || !primaryField}
                className="btn--primary"
              >
                {loading ? <ImSpinner2 className="animate-spin" /> : "Generate Pages"}
              </button>
            )}
          </div>
        </form>

        {typeof pagesToGenerate !== "undefined" && (
          <div className="mt-12">
            {pagesToGenerate.toCreate && Object.keys(pagesToGenerate.toCreate).length > 0 && (
              <div className="my-3">
                <h4 className="my-label">To Create: (Select to Create)</h4>
                <div className="flex items-center flex-wrap">
                  {pagesToGenerate.toCreate.map((el) => (
                    <RenderPagesUrl
                      key={el.url}
                      el={el}
                      select={creation}
                      setSelect={setcreation}
                    />
                  ))}
                </div>
              </div>
            )}

            {pagesToGenerate.toRemove && Object.keys(pagesToGenerate.toRemove).length > 0 && (
              <div className="my-3">
                <h4 className="my-label">To Remove: (Select to Remove)</h4>
                <div className="flex items-center flex-wrap">
                  {pagesToGenerate.toRemove.map((el) => (
                    <RenderPagesUrl key={el.url} el={el} select={removal} setSelect={setremoval} />
                  ))}
                </div>
              </div>
            )}

            {pagesToGenerate.alreadyExists &&
              Object.keys(pagesToGenerate.alreadyExists).length > 0 && (
                <div className="my-3">
                  <h4 className="my-label">
                    Already Exists: (Select to Override){" "}
                    <span className="pl-1 text-xxs text-red-500">
                      Warning: will reset complete page
                    </span>
                  </h4>
                  <div className="flex items-center flex-wrap">
                    {pagesToGenerate.alreadyExists.map((el) => (
                      <RenderPagesUrl
                        select={creation}
                        setSelect={setcreation}
                        key={el.url}
                        el={el}
                      />
                    ))}
                  </div>
                </div>
              )}
          </div>
        )}
      </div>
    </div>
  );
};

export default PageCreate;
