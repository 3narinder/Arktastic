import CouponCreate from "../../components/admin/Listing/Coupons/CouponCreate/CouponCreate";
import Back from "../../components/reusable/Back/Back";
import PermissionWrapper from "../../config/PermissionWrapper";
import { useParams } from "react-router-dom";

const CouponCreateScreen = () => {
  return (
    <PermissionWrapper allowance="W_COUPONS" showText>
      <main>
        <Back to="/coupon/list" />
        <CouponCreate />
      </main>
    </PermissionWrapper>
  );
};

export default CouponCreateScreen;
