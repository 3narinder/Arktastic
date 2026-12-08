import { useEffect, lazy, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import CollectionActions from "../CouponActions";
import Loader from "../../../../Layout/Loader";
import ReactPaginate from "react-paginate";
import { getAllCoupons, deleteCoupon } from "../../../../../redux/Coupon/couponActions";

const CouponTable = lazy(() => import("./CouponTable"));

const CollectionList = () => {
  // hooks
  const dispatch = useDispatch();
  const [pagenumber, setpagenumber] = useState(1);
  const [pagesize, setpagesize] = useState(30);
  const couponState = useSelector((state) => state.couponState);
  const { loading, allcoupons } = couponState;

  useEffect(() => {
    dispatch(getAllCoupons(pagenumber, pagesize));
  }, [pagenumber]);

  function handlePageClick({ selected: selectedPage }) {
    setpagenumber(selectedPage + 1);
  }

  const deleteHandler = (id) => {
    if (window.confirm("Are you sure ?")) {
      dispatch(deleteCoupon(id));
    }
  };

  return (
    <>
      <CollectionActions />
      <div className="bg-white">
        {loading ? (
          <Loader />
        ) : (
          <>
            <CouponTable couponsList={allcoupons?.couponList} deleteHandler={deleteHandler} />
            <ReactPaginate
              previousLabel={"previous"}
              nextLabel={"next"}
              breakLabel={"..."}
              breakClassName={"break-me"}
              pageCount={allcoupons?.totalCouponCount / 30}
              marginPagesDisplayed={2}
              pageRangeDisplayed={5}
              onPageChange={handlePageClick}
              containerClassName={"pagination"}
              subContainerClassName={"pages pagination"}
              activeClassName={"active"}
              forcePage={pagenumber - 1}
            />
          </>
        )}
      </div>
    </>
  );
};

export default CollectionList;
