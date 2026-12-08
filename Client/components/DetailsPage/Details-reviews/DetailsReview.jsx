import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { useDispatch, useSelector } from "react-redux";
import {
  addRating,
  checkRatingValidation,
  getRatingsList,
} from "../../../redux/reviews/reviews.actions";
const UserRating = dynamic(() => import("../Details-rating/UserRating.component"));

import dayjs from "dayjs";
import { isEmpty } from "../../../helpers/lodash";
const StarPicker = dynamic(() => import("react-star-picker"), {
  ssr: false,
});

const DetailsReview = ({ profile, product }) => {
  const dispatch = useDispatch();

  const reviewsState = useSelector((state) => state.reviewsState);
  const { reviews, messagecheck, reviewsCount, error, loading, success, reviewaddsuccess } =
    reviewsState;

  const auth = useSelector((state) => state.auth);
  const { customerInfo } = auth;

  const [pagenumber, setpagenumber] = useState(1);
  const [rating, setRating] = useState(5);
  const [title, settitle] = useState();
  const [comment, setcomment] = useState();
  const [openModal, setopenModal] = useState(false);

  const onChange = (value) => {
    setRating(value);
  };

  useEffect(() => {
    if (!isEmpty(customerInfo)) {
      dispatch(checkRatingValidation(product?._id));
    }
    dispatch(getRatingsList(product?._id, pagenumber));
  }, [dispatch, pagenumber]);
  console.log(messagecheck);

  const submitReviewHandler = (e) => {
    e.preventDefault();
    if (messagecheck?.length > 0) {
      if (!title || !rating) {
        console.log("null");
      } else {
        dispatch(addRating({ productId: product._id, title, rating, comment }));
      }
    }
    setTimeout(() => {
      setopenModal(false);
    }, 600);
  };

  return (
    <div className="product-reviews pl-2 pr-2">
      <div
        className={`${
          openModal ? "block" : "hidden"
        } fixed md:w-5/6 w-full py-12 md:px-12 px-6  md:h-auto h-5/6 top-1/2 left-1/2 transform -translate-y-1/2 -translate-x-1/2 shadow-lg rounded-lg z-30 bg-white border border-solid border-gray-50`}
      >
        <div
          onClick={() => setopenModal(false)}
          className="cursor-pointer absolute top-4 right-4 font-bold text-xl"
        >
          x
        </div>
        <div className="w-full">
          <div className="text-xl mb-2">Review {product?.name}</div>

          <form onSubmit={submitReviewHandler}>
            <div className="child-mb-8 my-5">
              <div className="form-group">
                <label htmlFor="" className="form-label">
                  Select Rating
                </label>

                <StarPicker name="rating" onChange={onChange} value={rating} />
              </div>
              <div>
                <label htmlFor="" className="form-label">
                  Title
                </label>

                <input
                  type="text"
                  placeholder="Enter title for your review"
                  className="form-input"
                  required
                  name="title"
                  onChange={(e) => settitle(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label htmlFor="" className="form-label">
                  Comment (Optional)
                </label>
                <textarea
                  onChange={(e) => setcomment(e.target.value)}
                  rows="6"
                  cols="4"
                  name="comment"
                  placeholder="Tell us more about your experience"
                  className="form-input"
                ></textarea>
              </div>
            </div>
            <button type="submit" className="btn--outline">
              Submit a review
            </button>
          </form>
        </div>
      </div>
      <div className="grid grid-cols-1">
        <div>
          {/* Header */}
          <div className="py-12 border-b border-solid border-gray-100">
            <h4 className="font-semibold">Customer Reviews</h4>
            <div className="flex items-center justify-between pt-4">
              <div className="flex items-center flex-col md:flex-row">
                <UserRating value={product.rating} size={24} />
                <div className="text-base text-zinc-800 md:ml-8 ml-4">
                  Based on {product.numReviews} reviews
                </div>
              </div>
              <div>
                {/* {messagecheck == "ok." && !reviewaddsuccess && ( */}

                {isEmpty(customerInfo) ? (
                  <button
                    onClick={() =>
                      window.location.assign(`/login?redirecturl=/details/${product.slug}`)
                    }
                    className="btn btn--black"
                  >
                    Login to review
                  </button>
                ) : error == "Thanks For Writing Us Your Review" ? (
                  <div>Already Reviewed</div>
                ) : (
                  <button onClick={() => setopenModal(true)} className="btn btn--black">
                    Write a Review
                  </button>
                )}
                {/* )} */}
              </div>
            </div>
          </div>

          {/* <div className="flex items-center my-2">
            {isEmpty(customerInfo) ? (
              <div className="product-reviews__form--status"></div>
            ) : (
              messagecheck == "ok." &&
              !reviewaddsuccess && (
                <div className="w-9/12 mb-3">
                  <div className="text-xl mb-2">Write Us A Review</div>

                  <form onSubmit={submitReviewHandler}>
                    <div className="child-mb-8 my-5">
                      <div className="form-group">
                        <label htmlFor="" className="form-label">
                          Select Rating
                        </label>

                        <StarPicker name="rating" onChange={onChange} value={rating} />
                      </div>
                      <div>
                        <label htmlFor="" className="form-label">
                          Title
                        </label>

                        <input
                          type="text"
                          placeholder="Enter title for your review"
                          className="form-input"
                          required
                          name="title"
                          onChange={(e) => settitle(e.target.value)}
                        />
                      </div>

                      <div className="form-group">
                        <label htmlFor="" className="form-label">
                          Comment (Optional)
                        </label>
                        <textarea
                          onChange={(e) => setcomment(e.target.value)}
                          rows="6"
                          cols="4"
                          name="comment"
                          placeholder="Tell us more about your experience"
                          className="form-input"
                        ></textarea>
                      </div>
                    </div>
                    <button type="submit" className="btn--outline">
                      Submit a review
                    </button>
                  </form>
                </div>
              )
            )}
          </div> */}
        </div>
      </div>
      <div className="flex flex-col items-start my-8">
        {reviews.length > 0 ? (
          reviews?.map((review) => (
            <div key={review._id}>
              <span className="flex ">
                <UserRating value={review.rating} colorClass="text-red-400" />
              </span>
              <div className="mt-4 mb-10">
                <div className="flex items-center">
                  <div className="text-zinc-900 font-semibold flex items-center">
                    <span>{review.customerName}</span>{" "}
                    {review?.isVerified && (
                      <span className="ml-3 flex items-center md:text-sm text-xs text-white bg-blue-600 px-1 rounded">
                        <span>Purchase Verified</span>
                      </span>
                    )}
                  </div>
                  <span className="ml-4  text-zinc-700 md:text-sm text-xs">
                    on {dayjs(review?.createdAt).format("MMM D, YYYY	")}
                  </span>
                </div>

                <div className="mt-3">
                  <h4 className="font-semibold text-base tracking-wide">{review.title}</h4>
                  <h3 className="text-base mt-1 max-w-4xl text-zinc-600">{review.comment}</h3>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="w-full">
            <div className="text-center text-zinc-700">
              No Reviews Found{" "}
              <a
                onClick={() => setopenModal(true)}
                className="underline ml-2 text-zinc-800 cursor-pointer"
              >
                Be first to review
              </a>
            </div>
          </div>
        )}
        {reviewsCount > 5 && (
          <div className="product-reviews--footer">
            <button
              disabled={pagenumber >= Math.round(reviewsCount / 5)}
              className="btn btn--font"
              onClick={() => setpagenumber(pagenumber + 1)}
            >
              load more
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default DetailsReview;
