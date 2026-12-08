import React from "react";
import Coupons from "../../components/admin/Listing/Coupons/Coupons";
import PermissionWrapper from "../../config/PermissionWrapper";
import { useParams } from "react-router-dom";

const CouponsScreen = () => {
  return (
    <PermissionWrapper allowance="W_COUPONS" showText>
      <main>
        <Coupons />
      </main>
    </PermissionWrapper>
  );
};

export default CouponsScreen;
