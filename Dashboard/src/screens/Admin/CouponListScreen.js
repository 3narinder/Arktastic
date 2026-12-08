import React from "react";
import CouponList from "../../components/admin/Listing/Coupons/CouponList/CouponList";
import PermissionWrapper from "../../config/PermissionWrapper";
import { useParams } from "react-router-dom";

const CouponListScreen = () => {
  return (
    <PermissionWrapper allowance="R_COUPONS" showText>
      <main>
        <CouponList />
      </main>
    </PermissionWrapper>
  );
};

export default CouponListScreen;
