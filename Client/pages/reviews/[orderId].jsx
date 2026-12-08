import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/router";
import Link from "next/link";
import { addRating, getRatingProducts } from "../../redux/reviews/reviews.actions";
import Spinner from "../../components/Layout/Spinner/Spinner";
import { isEmpty } from "../../helpers/lodash";
import Image from "next/image";
const StarPicker = dynamic(() => import("react-star-picker"), {
  ssr: false,
  loading: () => <Spinner />,
});

const DetailsReviewAdd = () => {
  const [rating, setRating] = useState(5);
  const [title, settitle] = useState();
  const [comment, setcomment] = useState();
  const [review, setReview] = useState([]);
  const [reviewedIndex, setreviewedIndex] = useState([]);
  const router = useRouter();
  const { orderId } = router.query;

  const dispatch = useDispatch();

  const reviewsState = useSelector((state) => state.reviewsState);
  const { reviewProducts } = reviewsState;

  const auth = useSelector((state) => state.auth);
  const { customerInfo } = auth;

  const onChange = (value) => {
    setRating(value);
  };

  const submitReviewHandler = (e, productId, index, i) => {
    e.preventDefault();
    // if (messagecheck?.length > 0) {
    //   if (!title || !rating) {
    //     console.log("null");
    //   } else {
    //     dispatch(addRating(productId, title, rating, comment));
    //   }
    // }
    // console.log(productId, title, rating, comment);
    // console.log();
    setreviewedIndex([...reviewedIndex, i]);
    dispatch(addRating({ productId, ...review[index] }));
  };

  useEffect(() => {
    if (!isEmpty(customerInfo) && orderId && !reviewProducts) {
      dispatch(getRatingProducts(orderId));
    } else if (reviewProducts) {
      let arr = [];
      for (let i = 0; i < reviewProducts.length; i++) {
        arr.push({ title: "", rating: 5, comment: "" });
      }
      setReview(arr);
    }
  }, [dispatch, orderId, reviewProducts]);

  const handleChange = (e) => {
    let reviewUpdated;
    const { id, name, value } = e.target;
    reviewUpdated = review;
    reviewUpdated[id][name] = value;
    setReview(reviewUpdated);
  };

  const handleStarChange = (value, index) => {
    let reviewUpdated = review;
    reviewUpdated[index].rating = value;
    setReview({ ...review, reviewUpdated });
  };

  return (
    <main style={{ minHeight: "50vh" }} className="mt-24">
      {isEmpty(customerInfo) ? (
        <div className="child-mb-8">
          <div className="mx-auto">
            <img src="/assets/svg/review.svg" alt="review-poster" height={300} width={300} />
          </div>
          <h5 className="uppercase md:text-base text-sm text-zinc-500 text-center">
            thanks you,you are one step away to review
          </h5>
          <Link href={{ pathname: "/login", query: { redirecturl: `/reviews/${orderId}` } }}>
            <button className="btn--outline mx-auto">login to review</button>
          </Link>
        </div>
      ) : (
        <div className="container w-full">
          <h1 className="text-center my-2 text-lg uppercase">
            Reviewing these products will help us alot
          </h1>
          {reviewProducts?.map((reviewproduct, index) =>
            reviewedIndex.length !== reviewproduct.products.length ? (
              reviewproduct.products.map(
                (prod, i) =>
                  !reviewedIndex.includes(i) && (
                    <form
                      key={i}
                      onSubmit={(e) => submitReviewHandler(e, prod.product._id, index, i)}
                      className="mt-12 md:px-32 lg:px-48 px-2 mx-auto w-full"
                    >
                      <div className="flex flex-col mb-8">
                        <div className="flex">
                          <Image
                            src={prod.product.images[0].url}
                            height={100}
                            width={100}
                            priority
                            objectFit="contain"
                            alt="product-img"
                          />
                          <div className="ml-12">
                            <div className="text-lg">{prod.product.name}</div>
                            <p className="md:text-sm text-xs my-2">From {prod.product.brand}</p>
                            <div className="form-group">
                              <StarPicker
                                size={22}
                                name="rating"
                                value={review[index]?.rating}
                                onChange={(value) => handleStarChange(value, index)}
                              />
                            </div>
                          </div>
                        </div>
                        <div className="w-full mt-5">
                          <div>
                            <label htmlFor="" className="form-label">
                              Review Title
                            </label>

                            <input
                              type="text"
                              placeholder="Enter title for your review"
                              className="form-input mb-2"
                              required
                              name="title"
                              id={index}
                              onChange={handleChange}
                            />
                          </div>

                          <div className="form-group mb-2">
                            <label htmlFor="" className="form-label">
                              Comment (Optional)
                            </label>
                            <textarea
                              onChange={handleChange}
                              rows="3"
                              cols="4"
                              name="comment"
                              id={index}
                              placeholder="Tell us more about your experience"
                              className="form-input"
                            ></textarea>
                          </div>
                          <button type="submit" className="btn--outline">
                            Submit a review
                          </button>
                        </div>
                      </div>
                    </form>
                  )
              )
            ) : (
              <div className="grid place-content-center text-center">
                <h4 className="text-2xl">Thanks for your reviews</h4>
                <p className="text-zinc-6000 md:text-base text-sm">
                  We appreciate your review, thank you very much
                </p>
                <div className="mt-2 mx-auto text-center ">
                  <Link href="/">
                    <a className="btn--outline">Go to shopping</a>
                  </Link>
                </div>
              </div>
            )
          )}
        </div>
      )}
    </main>
  );
};

export default DetailsReviewAdd;
