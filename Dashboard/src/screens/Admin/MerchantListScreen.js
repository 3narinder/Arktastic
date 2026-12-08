import { useEffect } from "react";
import { useDispatch } from "react-redux";
import MerchantList from "../../components/admin/Listing/Merchant/MerchantList/MerchantList";
import Back from "../../components/reusable/Back/Back";
import PermissionWrapper from "../../config/PermissionWrapper";
import { useParams } from "react-router-dom";

const MerchantListScreen = () => {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch({ type: "ADMIN_MERCHANT_CREATE_RESET" });
  }, []);
  return (
    <PermissionWrapper allowance="R_MERCHANTS" showText>
      <main>
        <Back to="/" />
        <MerchantList />
      </main>
    </PermissionWrapper>
  );
};

export default MerchantListScreen;
