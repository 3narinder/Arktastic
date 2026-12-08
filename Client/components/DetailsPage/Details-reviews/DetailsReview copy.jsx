import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { useDispatch, useSelector } from "react-redux";
import Link from "next/link";
import {
  addRating,
  checkRatingValidation,
  getRatingsList,
} from "../../../redux/reviews/reviews.actions";
import UserRating from "../Details-rating/UserRating.component";
import Spinner from "../../Layout/Spinner/Spinner";

import dayjs from "dayjs";
import { isEmpty } from "../../../helpers/lodash";
const StarPicker = dynamic(() => import("react-star-picker"), {
  ssr: false,
  loading: () => <Spinner />,
});

const DetailsReview = ({ profile, product }) => {
  const dispatch = useDispatch();

  const reviewsState = useSelector((state) => state.reviewsState);
  const { reviews, messagecheck, reviewsCount, error, loading, success, reviewaddsuccess } =
    reviewsState;

  const auth = useSelector((state) => state.auth);
  const { customerInfo } = auth;

  const color = [
    "bg-purple-50 text-purple-700",
    "bg-blue-50 text-blue-700",
    "bg-yellow-50 text-yellow-700",
    "bg-red-50 text-red-700",
  ];

  const [pagenumber, setpagenumber] = useState(1);
  const [rating, setRating] = useState(5);
  const [title, settitle] = useState();
  const [comment, setcomment] = useState();
  const [openModel, setopenModel] = useState(false);

  const onChange = (value) => {
    setRating(value);
  };

  useEffect(() => {
    if (!isEmpty(customerInfo)) {
      dispatch(checkRatingValidation(product?._id));
    }
    dispatch(getRatingsList(product?._id, pagenumber));
  }, [dispatch, pagenumber]);

  const randomColor = (char) => {
    if ((char >= 65 && char <= 69) || (char >= 97 && char <= 101)) return color[0];
    else if ((char >= 70 && char <= 75) || (char >= 105 && char <= 114)) return color[1];
    else if ((char >= 76 && char <= 80) || (char >= 102 && char <= 107)) return color[2];
    else if ((char >= 76 && char <= 82) || (char >= 108 && char <= 112)) return color[3];
    else if ((char >= 83 && char <= 90) || (char >= 115 && char <= 122)) return color[4];
  };

  const submitReviewHandler = (e) => {
    e.preventDefault();
    if (messagecheck?.length > 0) {
      if (!title || !rating) {
        console.log("null");
      } else {
        // console.log({ productId: product._id, title, rating, comment });
        dispatch(addRating({ productId: product._id, title, rating, comment }));
      }
    }
  };

  return (
    <div className="product-reviews pl-2 pr-2">
      <div className="grid grid-cols-1">
        <div>
          <h4 className="capitalize font-serif text-lg md:text-2xl mb-7 flex  flex-col ">
            {product?.numReviews} review for {product.name}
            <span className="font-sans md:text-base text-sm mt-2">
              {product?.rating.toFixed(1)} out of 5.0 stars
            </span>
            {/* Overall Ratings
                <UserRating color="star" value={product?.rating} /> */}
          </h4>
          {/* //TODO: check check */}
          {/* {!isEmpty(customerInfo) &&
              messagecheck != "ok." &&
              !reviewaddsuccess && <DetailsRelated />} */}
          <div className="flex items-center my-2">
            {/* {isEmpty(customerInfo) ? (
              <>
                <br />
                <Link
                  href={{
                    pathname: `/review/${product._id}`,
                  }}
                >
                  <div className="btn--font btn">Login to review</div>
                </Link>
              </>
            ) : (
              <h2 className="font-serif italic text-zinc-700 md:text-base text-sm md:text-base tracking-wide">
                {error}
              </h2>
            )} */}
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
          </div>
        </div>
      </div>
      <div className="flex flex-col items-start my-3">
        <div>
          {reviews?.map((review) => (
            <div key={review._id}>
              <div className="flex flex-col md:flex-row mb-6">
                <div
                  id="avatar"
                  className={`hidden md:flex ${randomColor(review.customerName[0].charCodeAt())}
}  font-medium items-center justify-center rounded-full p-5 mb-2 md:m-0 md:text-base text-sm md:p-6 h-2 w-2  `}
                >
                  <span className="flex items-center">{review.customerName[0]}</span>
                </div>

                <div className="flex flex-col md:ml-10 child-mb-1">
                  <h4>
                    {review.customerName}
                    <span className="ml-3 font-light md:text-sm text-xs">
                      {dayjs(review?.createdAt).format("MMM D, YYYY	")}
                    </span>
                  </h4>
                  <span className="flex ">
                    <UserRating value={review.rating} />
                  </span>

                  <div>
                    <h4 className="font-medium md:text-base text-sm">{review.title}</h4>
                    <h3 className="md:text-base text-sm mt-1 max-w-4xl capitalize">
                      {review.comment}
                    </h3>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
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
