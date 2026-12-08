export const handleQuery = (catalogue, queryList, router, newQuery, type, brandItems) => {
  if (type === "remove_prices") {
    const { pricemin, pricemax, ...newQuery } = queryList;
    router.push(
      {
        pathname: `${catalogue}`,
        query: newQuery,
      },
      undefined,
      { scroll: false }
    );
  } else if (type === "remove_sort") {
    const { sortby, sortdirection, sorting, ...newQuery } = queryList;
    router.push(
      {
        pathname: `${catalogue}`,
        query: newQuery,
      },
      undefined,
      { scroll: false }
    );
  } else if (type === "remove_brandSlug") {
    var index = queryList.brandSlug.indexOf(newQuery);
    var indexLocal = brandItems.indexOf(newQuery);
    if (brandItems.length > 1) {
      queryList.brandSlug.splice(index, 1);
      brandItems.splice(indexLocal, 1);
    } else {
      queryList.brandSlug = "";
      brandItems.splice(indexLocal, 1);
    }

    router.push(
      {
        pathname: `${catalogue}`,
        query: queryList,
      },
      undefined,
      { scroll: false }
    );
  } else if (type === "remove_all") {
    setbrandItems([]);
    const {
      subcategory,
      brand,
      sizes,
      category,
      department,
      pricemin,
      pricemax,
      itemType,
      skin,
      style,
      ingredient,
      productcategory,
      producttype,
      strap,
      frametype,
      frameshape,
      lenseffect,
      tag,
      ...newQuery
    } = queryList;
    router.push({
      pathname: `/${catalogue}`,
      query: newQuery,
    });
  } else {
    let { [type]: remove, ...rest } = queryList;
    router.push({
      pathname: `${catalogue}`,
      query: rest,
    });
  }
};

export const ActiveFilters = ({ catalogue, router, queryList, mobile, brandItems }) => {
  return (
    <div className="w-full flex flex-wrap">
      {Object.keys(queryList)
        .filter((el) => el !== "page" && el !== "pricemin" && el !== "pricemax")
        .map(
          (key, i) =>
            key !== "slug" && (
              <>
                {key === "brandSlug" ? (
                  <div key={i}>
                    {key &&
                      typeof brandItems === "object" &&
                      brandItems?.map((brand) => (
                        <h4
                          className={`rounded uppercase  bg-zinc-100 inline-block py-0.5 px-2 mb-2 mr-1 font-normal tracking-wider text-xxs cursor-pointer `}
                          onClick={(e) => {
                            handleQuery(
                              catalogue,
                              queryList,
                              router,
                              brand,
                              "remove_brandSlug",
                              brandItems
                            );
                          }}
                          key={brand}
                        >
                          {brand} <span className="mx-0.5 font-normal">x</span>
                        </h4>
                      ))}
                  </div>
                ) : (
                  key &&
                  key !== "sortby" &&
                  key !== "sortdirection" &&
                  key !== "sorting" && (
                    <h4
                      key={i}
                      className={`rounded uppercase  bg-zinc-100 inline-block py-0.5 px-2 mb-2 mr-1 font-normal tracking-wider text-xxs cursor-pointer `}
                      onClick={(e) => {
                        handleQuery(catalogue, queryList, router, e.target.value, key);
                      }}
                    >
                      {queryList[key].toUpperCase()} <span className="ml-1">x</span>
                    </h4>
                  )
                )}
              </>
            )
        )}
      {queryList?.pricemin && (
        <h4
          className={`rounded uppercase  bg-zinc-100 inline-block py-0.5 px-2 mb-2 mr-1 font-normal tracking-wider text-xxs cursor-pointer ${
            mobile &&
            "h-7 flex items-center justify-center bg-blue-500 text-white whitespace-nowrap"
          }`}
          onClick={(e) => {
            handleQuery(catalogue, queryList, router, e.target.value, "remove_prices");
          }}
        >
          ${queryList?.pricemin} - ${queryList?.pricemax} <span className="ml-1">x</span>
        </h4>
      )}
      {queryList?.sortby && (
        <h4
          className={`rounded uppercase  bg-zinc-100 inline-block py-0.5 px-2 mb-2 mr-1 font-normal tracking-wider text-xxs cursor-pointer ${
            mobile &&
            "h-7 flex items-center justify-center bg-blue-500 text-white whitespace-nowrap"
          }`}
          onClick={(e) => {
            handleQuery(catalogue, queryList, router, e.target.value, "remove_sort");
          }}
        >
          {queryList?.sorting} <span className="ml-1">x</span>
        </h4>
      )}
    </div>
  );
};
