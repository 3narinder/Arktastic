import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import Loader from "../../../Layout/Loader";
import { filterPages, listPages } from "../../../../redux/page/pageActions";
import PagesActions from "./PagesActions";
import ReactPaginate from "react-paginate";
import { ADMIN_PAGE_GENERATE_RESET } from "../../../../redux/page/pageTypes";
import { CATEGORY_SINGLE_RESET } from "../../../../redux/category/categoryTypes";
import { BiLink } from "react-icons/bi";

const Pages = () => {
  // Hooks
  const dispatch = useDispatch();

  const pageState = useSelector((state) => state.pageState);
  const { pages, total, loading } = pageState;

  const [body, setbody] = useState({});

  const [pagesize, setpagesize] = useState(150);
  const [pagenumber, setpagenumber] = useState(1);

  const pageCount = Math.ceil(total / pagesize);

  function handlePageClick({ selected: selectedPage }) {
    setpagenumber(selectedPage + 1);
    setbody({ ...body, pagenumber });
  }

  useEffect(() => {
    dispatch(filterPages(body));
    dispatch({ type: ADMIN_PAGE_GENERATE_RESET });
    dispatch({ type: CATEGORY_SINGLE_RESET });
  }, [body]);

  return (
    <div className="py-4 m-2">
      <PagesActions setbody={setbody} body={body} />

      {loading ? (
        <Loader />
      ) : pages?.length > 0 ? (
        <div className="relative mt-4 bg-white p-4">
          <div className="flex items-center justify-between">
            <h5 className="text-xs ml-2 font-semibold">PAGE: {pagenumber}</h5>
            <h5 className="text-xs ml-2 font-semibold">TOTAL: {total}</h5>
          </div>
          <div className="flex lg:flex-row flex-wrap flex-col">
            {pages?.map((page) => (
              <div className="relative">
                <a href={`/pageview/${page.slug}`}>
                  <div
                    key={page._id}
                    className="my-2 mx-2 py-3 px-9 rounded text-zinc-800 text-sm bg-zinc-100 hover:bg-zinc-200 transition-all relative cursor-pointer"
                  >
                    {page.name}
                  </div>
                </a>

                <a target="_blank" href={`https://arktastic.com/${page.url}`}>
                  <BiLink className="text-blue-500 absolute transform -translate-y-1/2 top-1/2 padd right-4" />
                </a>
              </div>
            ))}
          </div>
          <ReactPaginate
            previousLabel={"previous"}
            nextLabel={"next"}
            breakLabel={"..."}
            breakClassName={"break-me"}
            pageCount={pageCount}
            marginPagesDisplayed={2}
            pageRangeDisplayed={5}
            onPageChange={handlePageClick}
            containerClassName={"pagination"}
            subContainerClassName={"pages pagination"}
            activeClassName={"active"}
            forcePage={pagenumber - 1}
          />
        </div>
      ) : (
        <div className="py-8 text-center">No pages found</div>
      )}
    </div>
  );
};

export default Pages;
