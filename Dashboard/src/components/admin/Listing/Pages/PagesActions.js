import { useState } from "react";
import { Link } from "react-router-dom";
import { SimpleInputField } from "../../../reusable/InputField/InputField";

const PagesActions = ({ setbody, body }) => {
  const [isOpen, setisOpen] = useState(false);

  // useEffect(() => {
  //   if (query.length > 1) {
  //     debounceSearch(query);
  //   } else {
  //     dispatch(listCollections());
  //   }
  // }, [query]);

  // const debounceSearch = useCallback(
  //   debounce((query) => {
  //     dispatch(searchCollections(query));
  //   }, debounceDelay)
  // );

  return (
    <div className="h-16 flex items-center justify-between pr-3 pl-2">
      <div className="mt-4 mr-2 w-full">
        <SimpleInputField
          placeholder="Search by Name or Type"
          onChange={(e) => setbody({ ...body, search: e.target.value })}
          vale={body.search}
        />
      </div>
      <div className="w-28 mt-3">
        <select
          onChange={(e) => setbody({ ...body, department: e.target.value })}
          vale={body.department}
          className="my-input bg-white"
        >
          <option value="">All Pages</option>
          <option value="store">Stores</option>
          <option value="accessories">Accessories</option>
          <option value="beauty">Beauty</option>
        </select>
      </div>

      <div className="relative ml-3">
        <button onClick={() => setisOpen((op) => !op)} className="btn--primary">
          Create +
        </button>
        {isOpen && (
          <div className="absolute w-48 bg-white rounded-sm p-5 shadow z-10 top-full right-0">
            <Link to={`/page/create/store`} as="/page/create/store">
              <li className="cursor-pointer hover:text-blue-600 font-semibold text-sm mb-2 list-none">
                New Store
              </li>
            </Link>
            <Link to={`/page/create/brand`} as="/page/create/brand">
              <li className="cursor-pointer hover:text-blue-600 font-semibold text-sm list-none mb-2">
                New Brand
              </li>
            </Link>
            <Link to={`/page/create/subcategory`} as="/page/create/subcategory">
              <li className="cursor-pointer hover:text-blue-600 font-semibold text-sm list-none mb-2">
                New Subcategory
              </li>
            </Link>
            <Link to={`/page/create/category`} as="/page/create/category">
              <li className="cursor-pointer hover:text-blue-600 font-semibold text-sm list-none mb-2">
                New Category
              </li>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default PagesActions;
