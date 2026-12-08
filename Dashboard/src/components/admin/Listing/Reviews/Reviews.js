import ReviewActions from "./ReviewActions";
import ReviewTable from "./ReviewTable";
import Loader from "../../../Layout/Loader";
import ReactPaginate from "react-paginate";
import { useState, useEffect } from "react";
import { getAllReviews } from "../../../../redux/Reviews/reviewsActions";
import { useDispatch, useSelector } from "react-redux";

const Reviews = () => {
  const dispatch = useDispatch();
  const [currentPage, setCurrentPage] = useState(1);
  const [approved, setapproved] = useState("");

  function handlePageClick({ selected: selectedPage }) {
    setCurrentPage(selectedPage + 1);
  }

  const reviewsState = useSelector((state) => state.reviewsState);
  const { loading, reviews, error } = reviewsState;

  useEffect(() => {
    dispatch(getAllReviews(approved, null, currentPage, 30));
  }, [approved, currentPage]);
  return (
    <>
      <ReviewActions setapproved={setapproved} />
      {loading ? (
        <div className="w-full h-full relative">
          <Loader />
        </div>
      ) : (
        <>
          <ReviewTable reviews={reviews?.reviews} />
          <ReactPaginate
            previousLabel={"previous"}
            nextLabel={"next"}
            breakLabel={"..."}
            breakClassName={"break-me"}
            pageCount={reviews?.totalReviewCount / 30}
            marginPagesDisplayed={2}
            pageRangeDisplayed={5}
            onPageChange={handlePageClick}
            containerClassName={"pagination"}
            subContainerClassName={"pages pagination"}
            activeClassName={"active"}
            forcePage={currentPage - 1}
          />
        </>
      )}
    </>
  );
};

export default Reviews;
