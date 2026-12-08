import { useState } from "react";
import { AiOutlineClose, AiOutlineMinus, AiOutlinePlus } from "react-icons/ai";

const FacetMultiSelect = ({
  manageMenu,
  menu,
  title,
  name,
  filter,
  catalogueMultiSelecthandler,
  multiItems,
  setisOpen,
  removeMultiSelect,
}) => {
  filter = filter.filter((aa) => aa._id !== null);
  const [search, setsearch] = useState("");
  const [items, setitems] = useState([...filter]);

  const searchHandler = (val) => {
    setsearch(val);
    if (search.length > 1 || val.length > 0) {
      let res = filter.filter((el) => {
        return el._id.toLowerCase().split("-").join(" ").startsWith(search.toLowerCase());
      });
      setitems(res);
    } else {
      setitems([...filter]);
    }
  };

  const itemsReset = (e) => {
    if (e.keyCode === 13 && e.ctrlKey) {
      alert("clickex");
      setitems([...filter]);
    }
  };
  return (
    // items?.length > 0 && (
    <div className="mb-3 ">
      <h3
        onClick={() => manageMenu(title)}
        className="flex border-b border-solid border-gray-100 md:px-0 px-4 pb-3 pt-1 items-center justify-between font-normal mb-1 cursor-pointer text-base font-serif leading-8  capitalize"
      >
        {name}
        {menu.includes(title) ? (
          <AiOutlineMinus size={12} className="text-zinc-700 font-thin cursor-pointer" />
        ) : (
          <AiOutlinePlus size={12} className="text-zinc-500 font-thin cursor-pointer" />
        )}
      </h3>

      {menu.includes(title) && (
        <>
          <div className="pb-2 md:px-0 px-4">
            {multiItems && multiItems[title]?.items?.length > 0 && (
              <>
                <div className="flex items-center justify-between pb-4">
                  <div className="md:text-base text-sm">Filtered {name}:</div>
                  <div
                    className="underline md:text-sm text-xs cursor-pointer"
                    onClick={() => removeMultiSelect(title)}
                  >
                    Clear all
                  </div>
                </div>
                <div className="flex items-center flex-wrap ">
                  {multiItems &&
                    multiItems[title]?.items.map((item) => (
                      <div className="bg-zinc-100 flex items-center px-3 py-1 rounded mr-2 mb-2 whitespace-nowrap md:text-sm text-xs">
                        {item}{" "}
                        <AiOutlineClose
                          onClick={() => catalogueMultiSelecthandler(item, title)}
                          className="cursor-pointer  ml-1"
                          size={10}
                        />
                      </div>
                    ))}
                </div>
              </>
            )}

            <div>
              <input
                placeholder={`Search for ${name}`}
                onChange={(e) => searchHandler(e.target.value)}
                onKeyPress={(e) => itemsReset(e)}
                className="bg-zinc-100 md:text-sm text-xs font-semibold h-10 w-full rounded p-4 outline-none focus:outline-none focus:border-transparent"
              />
            </div>
          </div>
          <div className="md:max-h-80 max-h-40 overflow-y-auto md:px-0 px-4">
            {items
              .sort((a, b) => (a._id > b._id ? 1 : b._id > a._id ? -1 : 0))
              .map((f) => (
                <li
                  className={` ${
                    multiItems && multiItems[title]?.items.includes(f._id)
                      ? "text-zinc-900 font-semibold"
                      : "text-zinc-600"
                  } font-medium md:text-sm text-xs tracking-wide leading-7 flex items-center list-none capitalize cursor-pointer whitespace-nowrap`}
                  onClick={() => {
                    catalogueMultiSelecthandler(f._id, title);
                    setisOpen(false);
                  }}
                >
                  <span
                    className={`w-3 h-3 rounded-sm border-2 border-gray-300 border-solid inline-block mr-1.5 ${
                      multiItems &&
                      multiItems[title]?.items.includes(f._id) &&
                      "bg-zinc-800 border-gray-800"
                    } `}
                  ></span>{" "}
                  {f._id?.toLowerCase().split("-").join(" ")} ({f.count})
                </li>
              ))}
          </div>
        </>
      )}
    </div>
    // )
  );
};

export default FacetMultiSelect;
