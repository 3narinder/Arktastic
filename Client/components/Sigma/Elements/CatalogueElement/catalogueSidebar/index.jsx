import { useState } from "react";
import { useSelector } from "react-redux";
import { useRouter } from "next/router";
import { ActiveFilters } from "../../../../ReusableComponents/CatalogComponents/ActiveFilters";
// import { brandsList } from "../../../helpers/constants";
import FacetHead from "../../../../ReusableComponents/CatalogComponents/Facets/FacetHead";
import FacetCommon from "../../../../ReusableComponents/CatalogComponents/Facets/FacetCommon";
import FacetMultiSelect from "../../../../ReusableComponents/CatalogComponents/Facets/FacetMultiSelect";
import FacetHeadBrand from "../../../../ReusableComponents/CatalogComponents/Facets/FacetHeadBrand";
// import { productsUrlParser } from "../../../helpers/productsUrlParser";

const CatalogueSidebar = ({ catalogue, page, element, queryList, multiItems, setmultiItems }) => {
  const router = useRouter();
  let [menu, setMenu] = useState([]);
  let [isOpen, setisOpen] = useState(false);

  const productsState = useSelector((state) => state.productsState);
  const { filters, baseFilters } = productsState;

  const catalogueMultiSelecthandler = (item, type) => {
    if (!multiItems[type]) {
      multiItems[type] = { items: [] };
    }
    if (multiItems && multiItems[type].items.includes(item)) {
      let indexRemove = multiItems[type].items.indexOf(item);
      if (indexRemove > -1) {
        multiItems[type].items.splice(indexRemove, 1);
      }
    } else {
      multiItems[type].items.push(item);
    }
    router.push(
      {
        pathname: `${catalogue}`,
        query: {
          ...removeSlug(router.query),
          [type]: multiItems[type].items,
          page: 1,
        },
      },
      undefined,
      { scroll: false }
    );
  };
  const removeSlug = () => {
    const { slug, ...newQuery } = router.query;
    return newQuery;
  };

  const setMinMaxPrice = (min, max) => {
    router.push(
      {
        pathname: `${catalogue}`,
        query: {
          ...removeSlug(router.query),
          pricemin: min,
          pricemax: max,
          page: 1,
        },
      },
      undefined,
      { scroll: false }
    );
  };

  const manageMenu = (newMenu) => {
    if (!menu.includes(newMenu)) {
      setMenu([...menu, newMenu]);
    } else {
      setMenu(menu.filter((m) => m !== newMenu));
    }
  };

  const catalogueUrlManager = (filter, type) => {
    if (page.department === "brand" && filter["category"]) {
      router.push(
        {
          pathname: `/${filter["category"].toLowerCase()}/${element.content.query["brandSlug"]}`,
          query: {
            ...removeSlug(router.query),
          },
        },
        undefined,
        { scroll: false }
      );
    } else if (filter["category"]) {
      router.push(
        {
          pathname: `/${filter["category"].toLowerCase()}`,
          query: {
            ...removeSlug(router.query),
          },
        },
        undefined,
        { scroll: false }
      );
    } else {
      router.push(
        {
          pathname: `${catalogue}`,
          query: {
            ...removeSlug(router.query),
            ...filter,
          },
        },
        undefined,
        { scroll: false }
      );
    }
  };

  const removeMultiSelect = (type) => {
    const { [type]: dora, ...newQuery } = router.query;
    router.push(
      {
        pathname: `${catalogue}`,
        query: newQuery,
      },
      undefined,
      { scroll: false }
    );
    let empty = (multiItems[type].items = []);
    setmultiItems({ ...multiItems, empty });
  };

  return (
    <>
      <div
        className={`z-20 flex bg-zinc-50 border-t border-solid border-gray-200 md:hidden px-2 h-16 items-center bottom-0 fixed w-full justify-between -ml-1`}
      >
        <div className="mt-0.5 flex md:flex-wrap md:max-w-none max-w-sm overflow-x-auto">
          <ActiveFilters
            queryList={router.query}
            router={router}
            catalogue={catalogue}
            brandItems={multiItems?.brandSlug?.items || []}
          />
        </div>
        <div onClick={() => setisOpen((prev) => !prev)}>
          <button className="bg-zinc-200 md:text-sm text-xs px-5 py-1.5 mr-1 rounded">
            {isOpen ? "Close" : "Filters"}
          </button>
        </div>
      </div>

      <div
        onClick={() => setisOpen((prev) => !prev)}
        className={`md:hidden ${
          isOpen ? "block" : "hidden"
        } fixed bg-zinc-500 opacity-50 h-1/3 z-20 w-full left-0 top-0`}
      ></div>

      <div
        className={`md:w-4/12 w-full md:static fixed ${
          isOpen ? "top-1/3" : "filters-bar"
        } transition-all md:pt-0 pt-4 md:pb-0 pb-20 md:bg-white bg-zinc-50 max-h-filters md:h-auto h-full md:max-h-full md:overflow-y-hidden overflow-y-auto z-10 border-r border-solid border-gray-50 pr-4`}
      >
        <div className="md:block hidden">
          <ActiveFilters
            queryList={router.query}
            router={router}
            catalogue={catalogue}
            brandItems={
              multiItems && multiItems["brandSlug"]?.items
                ? multiItems && multiItems["brandSlug"]?.items
                : []
            }
          />
        </div>

        {element?.content?.query["brandSlug"] && !element?.content?.query["subcategory"] ? (
          <FacetHeadBrand
            setisOpen={setisOpen}
            queryList={router.query}
            filters={{ ...baseFilters, category: filters?.category }}
            element={element}
          />
        ) : (
          <FacetHead
            setisOpen={setisOpen}
            page={page}
            queryList={router.query}
            catalogue={catalogue}
            filters={{ ...baseFilters, category: filters?.category }}
            element={element}
          />
        )}

        {filters &&
          Object.keys(filters).map(
            (key, i) =>
              (element.content.query[key]?.length == 0 ||
                typeof element.content.query[key] == "undefined") &&
              key !== "category" && (
                <>
                  {key === "brandSlug" || key === "sizesname" ? (
                    <FacetMultiSelect
                      element={element}
                      manageMenu={manageMenu}
                      removeMultiSelect={removeMultiSelect}
                      menu={menu}
                      key={i}
                      title={key}
                      name={key === "brandSlug" ? "brands" : "sizes"}
                      catalogueMultiSelecthandler={catalogueMultiSelecthandler}
                      filter={filters[key]}
                      multiItems={multiItems}
                      setisOpen={setisOpen}
                    />
                  ) : (
                    <FacetCommon
                      setisOpen={setisOpen}
                      catalogueUrlManager={catalogueUrlManager}
                      setMinMaxPrice={setMinMaxPrice}
                      manageMenu={manageMenu}
                      menu={menu}
                      key={i}
                      title={key}
                      filter={filters[key]}
                      queryList={router.query}
                    />
                  )}
                </>
              )
          )}
      </div>
    </>
  );
};

export default CatalogueSidebar;
