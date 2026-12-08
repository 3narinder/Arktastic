import { useEffect, useState } from "react";
import Loader from "../../../Layout/Loader";
import { useDispatch, useSelector } from "react-redux";
import {
  listCategories,
  listDepartments,
  addCategories,
  singleCategory,
  updateCategory,
} from "../../../../redux/category/categoryActions";
import { CATEGORY_SINGLE_RESET } from "../../../../redux/category/categoryTypes";
import { BiChevronDown, BiMinus, BiPlus, BiX } from "react-icons/bi";
import ModalCategory from "./components/ModalCategory";
import CategoryObjectFields from "./render/CategoryObjectFields";
import { SimpleInputField } from "../../../reusable/InputField/InputField";

const Category = () => {
  const [department, setdepartment] = useState("");
  const [selectedField, setselectedField] = useState("");
  const [values, setvalues] = useState([]);

  const [newcat, setnewcat] = useState("");
  const [newsub, setnewsub] = useState("");
  const [newField, setnewField] = useState("");
  const [newValue, setnewValue] = useState("");

  const [isNewSubcatOpen, setisNewSubcatOpen] = useState(false);
  const [isNewFieldOpen, setisNewFieldOpen] = useState(false);
  const [isNewFieldValuesOpen, setisNewFieldValuesOpen] = useState(false);

  const [fieldType, setfieldType] = useState("primaryFields");

  const departmentState = useSelector((state) => state.departmentState);
  const { departments } = departmentState;

  const categoryState = useSelector((state) => state.categoryState);
  const { categories, category, loading: catLoading, singleLoading } = categoryState;

  const dispatch = useDispatch();

  useEffect(() => {
    console.log(categories);
  }, [categories]);

  useEffect(() => {
    if (departments?.length <= 0) {
      dispatch(listDepartments());
    }
  }, []);

  useEffect(() => {
    dispatch(listCategories(department));
    dispatch({ type: CATEGORY_SINGLE_RESET });
  }, [department]);

  const fetchSingleCat = (slug) => {
    console.log(slug);
    dispatch(singleCategory(slug));
  };

  const addcategoryHandler = () => {
    const body = {
      name: newcat,
      parent: department,
    };
    dispatch(addCategories(department, body));
    setisNewSubcatOpen(false);
    setnewcat("");
  };

  const reset = () => {
    setnewField("");
    setnewcat("");
    setnewValue("");
    setselectedField("");

    setisNewFieldValuesOpen(false);
    setisNewSubcatOpen(false);
    setisNewFieldOpen(false);
  };

  const addFieldHandler = () => {
    if (newField.length < 1) {
      return;
    }
    let obj = { ...category[fieldType], [newField]: { values: [], value: "" } };
    category[fieldType] = obj;
    const body = {
      ...category,
    };
    dispatch(updateCategory(body));
    reset();
  };

  const addFieldValuesHandler = () => {
    category[fieldType][selectedField].values = values;

    const body = {
      ...category,
    };
    dispatch(updateCategory(body));
    reset();
  };

  const addToValuesFn = () => {
    setnewValue("");
    if (newValue.length < 1) {
      return;
    }
    if (values.includes(newValue)) return;
    setvalues([...values, newValue.trim().toLowerCase().split(" ").join("-")]);
  };
  const removeFromValuesFn = (val) => {
    setvalues(values.filter((item) => item !== val));
  };

  // const deleteHandler = (id, department) => {
  //   if (window.confirm("Are you sure ?")) {
  //     dispatch(deleteCategories(id, department));
  //   }
  // };

  const urlAllowanceHandler = (val) => {
    if (window.confirm("Are you sure ?")) {
      if (window.confirm(`This may break your url structure if urls are already created ?`)) {
        if (category.urlAllowance) {
          let index = category.urlAllowance.indexOf(val);
          if (index < 0) {
            category.urlAllowance.push(val);
          } else {
            category.urlAllowance.splice(index, 1);
          }
          const body = {
            ...category,
          };
          dispatch(updateCategory(body));
          reset();
        }
      }
    }
  };

  const addSubCatHandler = () => {
    setnewsub("");
    if (newsub.length < 3) return;

    let index = category.subcategories.indexOf(newsub);
    if (index < 0) {
      category.subcategories.push(newsub.trim());
    } else {
      return;
    }
    const body = {
      ...category,
    };
    dispatch(updateCategory(body));
    reset();
  };
  const removeSubCatHandler = (val) => {
    setnewsub("");
    let index = category.subcategories.indexOf(val);
    if (index > 0) {
      category.subcategories.splice(index, 1);
    } else {
      return;
    }
    const body = {
      ...category,
    };
    dispatch(updateCategory(body));
    reset();
  };
  return (
    <div className="p-4">
      {/* New category Modal */}
      <ModalCategory
        isOpen={isNewSubcatOpen}
        setIsOpen={setisNewSubcatOpen}
        handler={addcategoryHandler}
        input={{ setvalue: setnewcat, value: newcat, name: "newcat", label: "New category" }}
      />
      {/* New PrimaryField Modal */}
      <ModalCategory
        isOpen={isNewFieldOpen}
        setIsOpen={setisNewFieldOpen}
        handler={addFieldHandler}
        input={{
          setvalue: setnewField,
          value: newField,
          name: "newcat",
          label: "New Primary Field (use Camel Case)",
        }}
      />
      <ModalCategory
        splitter="-"
        isOpen={isNewFieldValuesOpen}
        setIsOpen={setisNewFieldValuesOpen}
        handler={addFieldValuesHandler}
        input={{
          setvalue: setnewValue,
          value: newValue,
          name: "newValue",
          label: `${selectedField} Values`,
        }}
      >
        <div className="mb-1 flex justify-end">
          <button onClick={addToValuesFn} className="btn--simple">
            Add Value
          </button>
        </div>
        <div className="md:w-96 flex flex-wrap w-auto max-h-56 overflow-y-scroll">
          {values?.map((v) => (
            <div className="bg-zinc-100 mr-2 py-1 px-2 mb-2 rounded flex items-center justify-between">
              <div className="text-sm text-zinc-800">{v}</div>
              <div onClick={() => removeFromValuesFn(v)} className="cursor-pointer">
                <BiX className="cursor-pointer" />
              </div>
            </div>
          ))}
        </div>
      </ModalCategory>

      <div className="py-4">
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-zinc-800 text-lg">Categories</h4>
          <div>
            <button
              onClick={() => setisNewSubcatOpen(true)}
              disabled={!department}
              className="btn--primary"
            >
              {department ? `Add to ${department}` : "Select Category"}
            </button>
          </div>
        </div>
        <div className="flex items-center flex-wrap pt-4 border-t border-solid border-gray-300">
          {departments?.map((dep) => (
            <div
              className={`${
                department == dep.slug ? "bg-zinc-700 text-white" : "bg-white text-cyan-600"
              } capitalize hover:bg-zinc-700 hover:text-white transition-all text-sm mb-2 font-semibold py-2 px-4 mr-2 rounded cursor-pointer`}
              key={dep._id}
              value={dep.name}
              onClick={() => setdepartment(dep.slug)}
            >
              {dep.name}
            </div>
          ))}
        </div>
      </div>

      {/* categories */}
      {!categories ? (
        <div className="relative py-4 my-4">
          <Loader />
        </div>
      ) : (
        categories?.length > 0 && (
          <div className="py-4 border-t border-b mb-4 border-solid border-gray-300">
            <div className="w-full">
              <select
                onChange={(e) => fetchSingleCat(e.target.value)}
                className="bg-white appearance-none w-full rounded capitalize text-zinc-600 text-xs font-semibold py-2 px-4"
              >
                <option key="1" value="" selected>
                  Select category
                </option>
                {categories?.map((item) => (
                  <option key={item._id} value={item.slug}>
                    {item.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )
      )}

      {/* Filters */}
      {singleLoading ? (
        <div className="relative">
          <Loader />
        </div>
      ) : (
        category &&
        Object.keys(category).length > 0 && (
          <div className=" bg-white py-6 px-4 rounded">
            {/* Primary Fields */}

            <div className="text-center capitalize text-lg font-semibold">{category?.name}</div>

            <div className="mt-4 border-b border-solid border-gray-100 pb-4">
              <div className="flex items-center">
                <div className="text-sm font-semibold mr-8">Subcategories</div>
              </div>
              <div className=" mt-2">
                {category?.subcategories?.length > 0 ? (
                  <div className="flex items-center flex-wrap">
                    {category.subcategories.map((sub) => (
                      <div className="bg-zinc-100 relative mr-2 mb-2 w-auto rounded text-zinc-600 text-xs font-semibold py-2 px-4">
                        {sub}
                        <div
                          className="absolute -top-1 -right-1 bg-zinc-200 rounded-full p-0.5"
                          onClick={() => removeSubCatHandler(sub)}
                        >
                          <BiX size={14} />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div>
                    <div className="text-xs">No subcategories found!</div>
                  </div>
                )}
              </div>
              <div className="flex mt-6">
                <SimpleInputField
                  placeholder="Add New Subcategory"
                  value={newsub}
                  onChange={(e) => setnewsub(e.target.value.split(" ").join("-").toLowerCase())}
                />
                <div
                  onClick={addSubCatHandler}
                  className="bg-zinc-800 mt-1 ml-2 p-2 text-xs text-white  shadow  rounded-full w-8 h-8 flex items-center cursor-pointer justify-center overflow-hidden"
                >
                  <BiPlus />
                </div>
              </div>
            </div>

            {/* Primary Fields */}
            <CategoryObjectFields
              heading="Primary Fields (Filterable)"
              category={category}
              field="primaryFields"
              setStates={{
                setisNewFieldOpen,
                setfieldType,
                setvalues,
                setselectedField,
                setisNewFieldValuesOpen,
              }}
            />

            {/* Additional FIelds */}
            <CategoryObjectFields
              heading="Additional Fields (non - Filterable)"
              category={category}
              field="additionalFields"
              setStates={{
                setisNewFieldOpen,
                setfieldType,
                setvalues,
                setselectedField,
                setisNewFieldValuesOpen,
              }}
            />
            <div className="mt-8 border-t border-solid border-gray-100 pt-6">
              <div className="flex items-center">
                <div className="text-sm font-semibold mr-8">
                  <span className=" text-red-500 mr-1">(Advanced)</span> Url Allowance:
                </div>
                <div className="flex items-center">
                  {category?.urlAllowance &&
                    category?.urlAllowance?.map((url) => (
                      <div
                        key={url}
                        onClick={() => urlAllowanceHandler(url)}
                        className="bg-violet-500  shadow-violet-500  text-white flex items-center justify-center cursor-pointer mr-1 rounded pl-2 pr-4 py-1 text-xs font-semibold"
                      >
                        <BiMinus /> <span>{url}</span>
                      </div>
                    ))}
                </div>
              </div>
              <div className="flex items-center mt-2">
                {!category?.urlAllowance?.includes("men") && (
                  <div
                    onClick={() => urlAllowanceHandler("men")}
                    className="bg-red-500 mr-2 py-2 text-xs pl-2 pr-4 shadow shadow-red-500 rounded-full w-auto h-5 text-white flex items-center cursor-pointer justify-center overflow-hidden"
                  >
                    <BiPlus /> <span>Men</span>
                  </div>
                )}
                {!category?.urlAllowance?.includes("women") && (
                  <div
                    onClick={() => urlAllowanceHandler("women")}
                    className="bg-red-500 py-2 text-xs pl-2 pr-4 shadow shadow-red-500 rounded-full w-auto h-5 text-white flex items-center cursor-pointer justify-center overflow-hidden"
                  >
                    <BiPlus /> <span>Women</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        )
      )}
    </div>
  );
};

export default Category;
