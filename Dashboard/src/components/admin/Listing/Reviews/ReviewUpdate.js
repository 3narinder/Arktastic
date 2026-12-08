import { FiUser } from "react-icons/fi";
import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getSingleReview, updateSingleReview } from "../../../../redux/Reviews/reviewsActions";
import Loader from "../../../Layout/Loader";
import { Link } from "react-router-dom";

// import Loader from "../../../Layout/Loader";

const ReviewUpdate = ({ rid }) => {
  const dispatch = useDispatch();

  const reviewsState = useSelector((state) => state.reviewsState);
  const { loading, review, error } = reviewsState;
  const [comment, setcomment] = useState(null);
  const [title, settitle] = useState(null);
  const [isEnabled, setisEnabled] = useState(null);

  useEffect(() => {
    dispatch(getSingleReview(rid));
  }, []);

  const submitHandler = (e) => {
    e.preventDefault();
    let finalObj = {};
    comment && (finalObj.comment = comment);
    title && (finalObj.title = title);

    if (isEnabled) {
      if (isEnabled === "true") {
        finalObj.isEnabled = true;
      } else {
        finalObj.isEnabled = false;
      }
    }
    // console.log(isEnabled)
    if (!finalObj) {
      alert("please make change before updating");
      return;
    } else {
      dispatch(updateSingleReview(rid, finalObj));
    }
    console.log(finalObj);
  };
  return (
    <div>
      {loading ? (
        <div className="w-full h-full relative">
          <Loader />
        </div>
      ) : (
        <div className="bg-white p-3">
          <form onSubmit={submitHandler}>
            <div className="flex flex-col lg:flex-row">
              <div className="w-full lg:w-1/2 px-1">
                <div className="mb-3">
                  <label htmlFor="" className="my-label">
                    Title:
                  </label>
                  <input
                    type="text"
                    className="my-input"
                    placeholder="Enter collection name"
                    defaultValue={review?.title}
                    onChange={(e) => settitle(e.target.value)}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="" className="my-label">
                    Comment:
                  </label>
                  <textarea
                    type="text"
                    rows="5"
                    cols="50"
                    className="my-input"
                    placeholder="Enter collection name"
                    defaultValue={review?.comment}
                    onChange={(e) => setcomment(e.target.value)}
                  />
                </div>
                {/* <div className="mb-3">
              <label htmlFor="" className="my-label">
                Fake Review:
              </label>
              <select
                className="my-input"
                value={review?.}
                disabled
                // onChange={(e) => handleBrandUnactive(e.target.value)}
                name="brandactive"
                id=""
              >
                <option value="" selected disabled aria-readonly={true}>
                  Select Option
                </option>
                <option value="true">YES</option>
                <option value="false">NO</option>
              </select>
            </div> */}
                <div className="mb-3">
                  <label htmlFor="" className="my-label">
                    Approved Review:
                  </label>
                  <select
                    className="my-input"
                    defaultValue={review?.isEnabled}
                    onChange={(e) => setisEnabled(e.target.value)}
                    name="brandtype"
                    id=""
                    required
                  >
                    <option value="" aria-readonly={true} disabled>
                      Select Type
                    </option>
                    <option value="true">APPROVED</option>
                    {!review?.isEnabled && <option value="false">NOT APPROVED</option>}
                  </select>
                </div>
              </div>
              <div className="w-full lg:w-1/2 px-1">
                <div className="mt-3">
                  <label htmlFor="" className="my-label">
                    Product :
                  </label>
                  <div className="bg-zinc-50 py-3 px-2 flex items-center justify-between mb-4 ">
                    <div className="flex items-center justify-between w-full">
                      <div className="flex items-center">
                        <div className="w-12 h-auto mr-2">
                          <img
                            className="w-20 h-auto"
                            src={review?.product?.images[0]?.url}
                            alt=""
                          />
                        </div>
                        <Link
                          target="_blank"
                          to={`/edit/${review?.product?._id}?mid=${review?.product?.merchant}`}
                        >
                          <p className="underline text-zinc-600 text-sm">
                            {" "}
                            {review?.product?.name}
                          </p>
                        </Link>
                      </div>
                      <div>
                        <p className="font-normal text-zinc-600"> {review?.product?.price}</p>
                      </div>

                      <div>
                        <p className="text-sm ">{review?.product?.color || "N/A"}</p>
                      </div>
                    </div>
                  </div>
                </div>
                <label htmlFor="" className="my-label mt-6">
                  Customer :
                </label>
                <div className="flex bg-zinc-50 px-6 py-2">
                  <FiUser size={14} />
                  <h4 className="ml-2 text-zinc-600 text-xs">{review?.customerName}</h4>
                </div>
                <div className="mt-6 flex items-center">
                  <h2 className="text-zinc-600 text-sm mr-4">Ratings :</h2>
                  <h2 className="text-zinc-600 text-sm mr-1">{review?.rating} </h2>
                  <h3 className="text-sm">⭐</h3>
                </div>
                <button className="mt-3 btn--primary lh-2" type="submit">
                  update review
                </button>
              </div>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default ReviewUpdate;
