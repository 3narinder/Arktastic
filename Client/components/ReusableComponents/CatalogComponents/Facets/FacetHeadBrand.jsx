import Link from "next/link";
import { CgChevronDown, CgChevronRight } from "react-icons/cg";

const FacetHeadBrand = ({ filters, queryList, element }) => {
  const content = element?.content;
  filters["gender"] = filters?.gender?.filter((aa) => aa._id !== null && aa._id !== "");

  return (
    <div className="border-b pb-10 mb-2 border-solid border-gray-100">
      {/* CASE OF SEARCH */}
      {!content ? (
        <div></div>
      ) : (
        <>
          {content.query["category"] ? (
            <>
              <Link href={`/${content.query["brandSlug"]}`}>
                <div className="text-base capitalize underline cursor-pointer font-semibold text-zinc-800 flex items-center">
                  <CgChevronRight /> {content.query["brandSlug"]}
                </div>
              </Link>
              <div className="mt-0.5 ml-4">
                <div className="md:text-base text-sm text-zinc-500 capitalize  font-medium flex items-center">
                  {content.query["brandSlug"]} {content.query["category"]}
                </div>
              </div>
            </>
          ) : (
            <>
              <Link href={`/${content.query["brandSlug"]}`}>
                <div className="text-base capitalize underline cursor-pointer font-semibold text-zinc-800 flex items-center">
                  <CgChevronDown /> {content.query["brandSlug"]}
                </div>
              </Link>
              <div className="mt-0.5 ml-4">
                {filters?.category?.length > 1 &&
                  filters["category"]?.map((el) => (
                    <Link
                      href={{
                        pathname: `/${el._id.toLowerCase()}/${content.query["brandSlug"]}`,
                        query: { page: 1 },
                      }}
                      passHref
                    >
                      <a className="md:text-base text-sm hover:text-zinc-800 hover:underline text-zinc-500 capitalize cursor-pointer font-medium flex items-center">
                        {content.query["brandSlug"]} {el._id.toLowerCase()}
                      </a>
                    </Link>
                  ))}
              </div>
            </>
          )}
        </>
      )}
    </div>
  );
};

export default FacetHeadBrand;
