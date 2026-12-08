import MerchantListBrands from "../../components/admin/Listing/Merchant/MerchantListBrands/MechantListBrands";
import PermissionWrapper from "../../config/PermissionWrapper";
import { useParams } from "react-router-dom";

const MerchantBrandAdd = () => {
  const params = useParams();
  const mid = params.mid;
  return (
    <PermissionWrapper allowance="R_MERCHANTS" showText>
      <main>
        <MerchantListBrands mid={mid} />
      </main>
    </PermissionWrapper>
  );
};

export default MerchantBrandAdd;
