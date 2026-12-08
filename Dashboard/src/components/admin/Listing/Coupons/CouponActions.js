import React from "react";
import { Link } from "react-router-dom";

const CouponActions = () => {
  return (
    <div className="my-3 pt-3 ml-2">
      <Link to={`/coupon/create`} as="coupon/create">
        <button className="btn--primary" style={{ lineHeight: 2 }}>
          Create Coupon
        </button>
      </Link>
    </div>
  );
};

export default CouponActions;
