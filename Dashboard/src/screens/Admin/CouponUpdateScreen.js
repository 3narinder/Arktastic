import CouponUpdate from "../../components/admin/Listing/Coupons/CouponUpdate/CouponUpdate";
import Back from "../../components/reusable/Back/Back";
import PermissionWrapper from "../../config/PermissionWrapper";
import { useParams } from "react-router-dom";

const CouponUpdateScreen = () => {
  const params = useParams();
  const { cid } = params;
  return (
    <PermissionWrapper allowance="W_COUPONS" showText>
      <main>
        <Back to="/coupon/list" />
        <CouponUpdate cid={cid} />
      </main>
    </PermissionWrapper>
  );
};

export default CouponUpdateScreen;
