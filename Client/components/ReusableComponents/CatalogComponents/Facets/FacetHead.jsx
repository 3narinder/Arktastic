import Link from "next/link";
import { CgChevronDown, CgChevronRight } from "react-icons/cg";

const FacetHead = ({ filters, catalogue, page, queryList, element }) => {
  const content = element?.content;
  filters["gender"] = filters?.gender?.filter((aa) => aa._id !== null && aa._id !== "");

  return (
    <div className="border-b pb-10 mb-2 border-solid border-gray-100">
      {/* CASE OF SEARCH */}
      {!content ? (
        <div></div>
      ) : (
        <>
          {/* CASE OF DEPARTMENT */}
          {content.query["department"] ? (
            <>
              <div className="text-base capitalize  font-semibold text-zinc-800 flex items-center">
                <CgChevronDown /> {page.department}
              </div>
              <div className="mt-0.5 ml-4">
                {((filters && filters?.category?.length > 1) ||
                  (queryList && queryList["category"]?.length > 0)) &&
                  filters &&
                  filters["category"]?.map((el) => (
                    <Link
                      href={{
                        pathname: `/${el._id.toLowerCase()}`,
                        query: { page: 1 },
                      }}
                    >
                      <div className="md:text-base text-sm text-zinc-500 capitalize cursor-pointer font-medium flex items-center">
                        {el._id.toLowerCase()}
                      </div>
                    </Link>
                  ))}
              </div>
            </>
          ) : (
            <>
              {page.department && (
                <Link href={`/${page.department}`}>
                  <div className="text-base capitalize cursor-pointer font-semibold text-zinc-800 flex items-center">
                    <CgChevronRight /> {page.department}
                  </div>
                </Link>
              )}
              <div className="ml-2">
                {/* CASE WHERE MEN // WOMEN PRESENT IN BASE URL */}

                {content.query["brandSlug"] && content.query?.subcategory?.split("-")?.join(" ") ? (
                  // CASE OF BRAND & SUBCAT IN BASE URL  */analog/gucci
                  <>
                    <Link
                      href={`${
                        content.query["gender"]
                          ? `${content.query["gender"]}-${content.query["category"]}`
                          : content.query["category"]
                      }`}
                      prefetch={false}
                      passHref
                    >
                      <a className="md:text-base text-sm mt-1 capitalize cursor-pointer font-medium flex items-center">
                        <CgChevronDown />{" "}
                        <span>
                          all {content.query["gender"]} {content.query["category"]}
                        </span>
                      </a>
                    </Link>
                    <Link
                      href={`${
                        content.query["gender"]
                          ? `${content.query["gender"]}-${content.query["category"]}`
                          : content.query["category"]
                      }/${content.query["brandSlug"]}`}
                      prefetch={false}
                      passHref
                    >
                      <a className="md:text-base text-sm mt-1 ml-1.5 capitalize cursor-pointer font-medium flex items-center">
                        <CgChevronDown />{" "}
                        <span>
                          {content.query["brandSlug"]} {content.query["category"]}
                          {content.query["gender"] ? ` for ${content.query["gender"]}` : ""}
                        </span>
                      </a>
                    </Link>
                    <div className="md:text-base text-sm mt-1 ml-5 text-zinc-500 capitalize font-medium flex items-center">
                      <span>
                        {content.query?.subcategory?.split("-")?.join(" ")}{" "}
                        {content.query["category"]}
                        {content.query["gender"] ? ` for ${content.query["gender"]}` : ""}
                      </span>
                    </div>
                  </>
                ) : content.query["subcategory"] ? (
                  // CASE OF SUBCATEGORY IN BASE URL */analog
                  <>
                    <Link
                      href={`${
                        content.query["gender"]
                          ? `${content.query["gender"]}-${content.query["category"]}`
                          : content.query["category"]
                      }`}
                      prefetch={false}
                      passHref
                    >
                      <a className="md:text-base text-sm mt-1 capitalize cursor-pointer font-medium flex items-center">
                        <CgChevronDown />{" "}
                        <span>
                          {content.query["gender"]} {content.query?.category?.split("-")?.join(" ")}
                        </span>
                      </a>
                    </Link>

                    <div className="md:text-base text-sm mt-1 ml-5 text-zinc-500 capitalize font-medium flex items-center">
                      <span>
                        {content.query["subcategory"]}{" "}
                        {page.department === "beauty"
                          ? "products"
                          : content.query?.category?.split("-")?.join(" ")}
                        {content.query["gender"] ? ` for ${content.query["gender"]}` : ""}
                      </span>
                    </div>
                  </>
                ) : content.query["brandSlug"] ? (
                  // CASE OF BRAND IN BASE URL */gucci
                  <>
                    <Link
                      href={`${
                        content.query["gender"]
                          ? `${content.query["gender"]}-${content.query["category"]}`
                          : content.query["category"]
                      }`}
                      prefetch={false}
                      passHref
                    >
                      <a className="md:text-base text-sm mt-1 capitalize cursor-pointer font-medium flex items-center">
                        <CgChevronDown />{" "}
                        <span>
                          {content.query["gender"]} {content.query?.category?.split("-")?.join(" ")}
                        </span>
                      </a>
                    </Link>
                    <div className="md:text-base text-sm mt-1 ml-3.5 capitalize text-zinc-500 font-medium flex items-center">
                      <span>
                        {content.query["brandSlug"].split("-").join(" ")}{" "}
                        {content.query?.category?.split("-")?.join(" ")}
                        {content.query["gender"] ? ` for ${content.query["gender"]}` : ""}
                      </span>
                    </div>
                  </>
                ) : content.query["gender"] ? (
                  // CASE OF BRAND IN BASE URL men-*/
                  <>
                    <Link href={`/${content.query["category"]}`} prefetch={false}>
                      <div className="md:text-base text-sm mt-1 capitalize cursor-pointer font-medium flex items-center">
                        <CgChevronDown /> <span>All {content.query["category"]}</span>
                      </div>
                    </Link>
                    <div className="md:text-base text-sm mt-1 ml-3.5 capitalize cursor-pointer text-zinc-500 font-medium flex items-center">
                      <span>
                        {content.query["gender"]} {content.query?.category?.split("-")?.join(" ")}
                      </span>
                    </div>
                  </>
                ) : (
                  <>
                    <Link href={`/${content.query["category"]}`} prefetch={false}>
                      <div className="md:text-base text-sm mt-1 capitalize cursor-pointer font-medium flex items-center">
                        <CgChevronDown /> <span>{content.query["category"]}</span>
                      </div>
                    </Link>
                    <div className="mt-0.5 ml-2">
                      {((filters && filters?.gender?.length > 1) ||
                        (queryList && queryList["gender"]?.length > 0)) &&
                        filters &&
                        filters["gender"]?.map((el) => (
                          <Link
                            href={{
                              pathname: page.url,
                              query: { page: 1, gender: el._id },
                            }}
                          >
                            <div className="md:text-base text-sm text-zinc-500  capitalize cursor-pointer font-medium flex items-center">
                              {queryList && queryList["gender"]?.length > 0 ? (
                                <div className="ml-1.5"></div>
                              ) : (
                                <CgChevronRight />
                              )}{" "}
                              {el._id.toLowerCase()} {catalogue.toLowerCase().split("/").join("")}
                            </div>
                          </Link>
                        ))}
                    </div>
                  </>
                )}
              </div>
            </>
          )}
        </>
      )}
    </div>
  );
};

export default FacetHead;
