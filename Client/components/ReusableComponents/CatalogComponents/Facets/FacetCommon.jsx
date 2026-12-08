import { AiOutlineMinus, AiOutlinePlus } from "react-icons/ai";
const sanitizeTitle = (key) => {
  return key.endsWith("Slug")
    ? key.replace("Slug", "")
    : key.startsWith("articleAttributes")
    ? key.replace("articleAttributes", "").replace(/([A-Z])/g, " $1")
    : key === "productTagname"
    ? "Tag"
    : key.replace(/([A-Z])/g, " $1");
};
const FacetCommon = ({
  manageMenu,
  menu,
  title,
  filter,
  catalogueUrlManager,
  setMinMaxPrice,
  setisOpen,
  queryList,
  element,
}) => {
  filter = filter.filter((aa) => aa._id !== null);

  return (
    filter?.length > 1 && (
      <div className="mb-3 ">
        <h3
          onClick={() => manageMenu(title)}
          className="flex border-b border-solid border-gray-100 pb-3 md:px-0 px-4 pt-1 items-center justify-between font-normal mb-1 cursor-pointer text-base font-serif leading-8  capitalize"
        >
          {sanitizeTitle(title)}
          {menu.includes(title) ? (
            <AiOutlineMinus size={12} className="text-zinc-700 font-thin cursor-pointer" />
          ) : (
            <AiOutlinePlus size={12} className="text-zinc-500 font-thin cursor-pointer" />
          )}
        </h3>

        {menu.includes(title) && (
          <div className="md:px-0 px-4">
            {filter
              .sort((a, b) => (a._id > b._id ? 1 : b._id > a._id ? -1 : 0))
              .map((f) =>
                typeof f._id === "object" && f._id["min"] ? (
                  <li
                    key={f._id["min"]}
                    className={` text-zinc-600 font-medium md:text-sm text-xs tracking-wide leading-7 list-none capitalize cursor-pointer whitespace-nowrap`}
                    onClick={() => {
                      setMinMaxPrice(f._id.min, f._id.max);
                      setisOpen(false);
                    }}
                  >
                    ${f._id.min.toFixed(2)} - ${f._id.max.toFixed(2)}
                  </li>
                ) : (
                  <li
                    className={`${
                      queryList[title] == f._id ||
                      element?.content?.query[title] == f._id ||
                      queryList[title.replace("articleAttributes", "filter_")] == f._id
                        ? "text-zinc-900 font-semibold"
                        : "text-zinc-600 font-medium"
                    } md:text-sm text-xs tracking-wide md:leading-7 leading-6 list-none capitalize cursor-pointer whitespace-nowrap`}
                    onClick={() => {
                      catalogueUrlManager({
                        [title.startsWith("articleAttributes")
                          ? title.replace("articleAttributes", "filter_")
                          : title]: f._id,
                      });
                      setisOpen(false);
                    }}
                    key={f._id}
                  >
                    {f._id?.toLowerCase().split("-").join(" ")} ({f.count})
                  </li>
                )
              )}
          </div>
        )}
      </div>
    )
  );
};

export default FacetCommon;
