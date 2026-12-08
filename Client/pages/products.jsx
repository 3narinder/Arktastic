import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import dynamic from "next/dynamic";
const Card = dynamic(() => import("../components/ReusableComponents/single-card/card.components"), {
  ssr: false,
});
// import ProductSidebar from "../components/ProductsPage/products-sidebar/ProductsSidebar.components";
const ProductSidebar = dynamic(
  () => import("../components/ProductsPage/products-sidebar/ProductsSidebar.components"),
  {
    ssr: false,
  }
);
// redux
import { productList } from "../redux/products/products.actions";
import { useDispatch, useSelector } from "react-redux";
import { AiOutlineFileSearch } from "react-icons/ai";
import { isEmpty } from "../helpers/lodash";

// Animations

// const ProductsFilters = dynamic(
//   () => import("../../../../components/ProductsPage/products-filters/ProductsFilters.component"),
//   {
//     ssr: false,
//   }
// );

const SkeletonCard = dynamic(() => import("../components/Layout/SkeletonLoadings/SkeletonCard"), {
  ssr: false,
});

const products = ({ element, page }) => {
  const dispatch = useDispatch();
  const router = useRouter();

  // getting the list of products from the store
  const productsState = useSelector((state) => state.productsState);
  const { products, count, loading } = productsState;
  let [multiItems, setmultiItems] = useState({});
  let [pagesize, setpagesize] = useState(30);

  useEffect(() => {
    if (!router.isReady) {
      return;
    }
    loadMultiQueryFromRouter("brandSlug");
    if (router.isReady && router.query) {
      dispatch(productList({}, router.query));
    }
  }, [router.query, router.isReady]);

  const loadMultiQueryFromRouter = (field) => {
    if (!isEmpty(router.query[field])) {
      setmultiItems((prev) => ({
        ...prev,
        brandSlug: {
          ...prev[field],
          items:
            typeof router.query[field] === "string" ? [router.query[field]] : router.query[field],
        },
      }));
    }
  };

  const handleQuery = (newQuery, type, dir) => {
    // window.scrollTo({ top: 0, behavior: "smooth" });
    if (type === "sortby") {
      if (newQuery === "price") {
        dir = "1";
      } else if (newQuery === "high") {
        dir = "-1";
        newQuery = "price";
      } else if (newQuery === "createdAt") {
        dir = "1";
      } else {
        dir = "-1";
      }
      router.push({
        pathname: `/${"products"}`,
        query: { ...router.query, sortby: newQuery, sortdirection: dir },
      });
    } else if (type === "nextpage") {
      router.push({
        pathname: `/${"products"}`,
        query: { ...router.query, page: !router.query.page ? 2 : parseInt(router.query.page) + 1 },
      });
    } else if (type === "prevpage") {
      router.push({
        pathname: `/${"products"}`,
        query: { ...router.query, page: parseInt(router.query.page) - 1 },
      });
    } else if (type === "noproductsreset") {
      router.push({
        pathname: `/${"products"}`,
        query: { page: 1 },
      });
    }
  };
  return (
    <main>
      <section className="md:px-14 px-2">
        <div className="flex justify-between regular">
          <div className="w-full col-custom">
            <div className="flex w-full items-center justify-between border-b border-solid border-gray-100 py-3 mt-3">
              {/* <div className="ml-1 text-zinc-500 text-xxs md:md:text-sm text-xs">{breadCrumGenerator()}</div> */}
              <div className="text-center">
                <h1 className="capitalize text-lg">Search Results</h1>
                <div className="text-zinc-500 md:text-sm text-xs">{count} Products Found</div>
              </div>
              <div>
                <select
                  onChange={(e) => {
                    handleQuery(e.target.value, "sortby");
                  }}
                  className="border border-solid border-gray-200 md:py-2 py-1 outline-none px-3 md:text-sm text-xs"
                >
                  <option defaultValue="" disabled>
                    Sort By
                  </option>
                  <option value="counter">Popularity</option>
                  <option value="createdAt">Newest</option>
                  <option value="price">Low to High</option>
                  <option value="high">High to Low</option>
                  <option value="numReviews">Reviews</option>
                </select>
              </div>
            </div>

            <div className="relative w-full flex flex-col md:flex-row my-6">
              <ProductSidebar
                queryList={router.query}
                element={element}
                page={page}
                catalogue={"products"}
                setmultiItems={setmultiItems}
                multiItems={multiItems}
              />
              <div className="w-full py-5 lg:pl-10 lg:pr-4 md:pl-4 md:pr-2 px-0 relative mb-2">
                <div className="w-full">
                  <div
                    className={`flex flex-row flex-wrap md:p-2 p-1 ${
                      !loading && products?.length === 0 ? "" : "flex-wrap"
                    }`}
                    style={{ minHeight: "800px" }}
                  >
                    {loading ? (
                      <SkeletonCard cols={12} col={3} />
                    ) : products?.length > 0 ? (
                      products.map((product) => {
                        return (
                          <div key={product._id} className="w-1/2 lg:w-3/12 md:w-4/12 px-2">
                            <Card
                              singleProduct={product}
                              key={product._id}
                              catalogue={"products"}
                            />
                          </div>
                        );
                      })
                    ) : (
                      <div className=" items-center w-full mt text-center">
                        <div className="child-mb-8 mt-36">
                          <AiOutlineFileSearch size={45} className="mx-auto text-zinc-300" />
                          <h2 className="font-medium uppercase">
                            No products found for your query
                          </h2>
                          <h5 className="letter-spacing-1 text-upper mt-2">
                            Remove your active filters or select one of men or women to start
                            shopping
                          </h5>
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="my-auto block mt-4 mb-4 pt-4 pb-4 w-100">
                    {products.length > 0 && router.query?.page >= 2 && (
                      <button
                        style={{ display: "inline-block" }}
                        onClick={(e) => {
                          handleQuery(e.target.value, "prevpage");
                        }}
                        className="btn btn--font ml-2"
                      >
                        Back
                      </button>
                    )}

                    {!loading && products.length >= 32 && (
                      <button
                        style={{ display: "inline-block" }}
                        onClick={(e) => {
                          handleQuery(e.target.value, "nextpage");
                        }}
                        className={`btn btn--font ml-3 `}
                      >
                        Next Page
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default products;
