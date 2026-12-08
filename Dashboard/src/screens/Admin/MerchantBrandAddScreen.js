import MerchantAddBrands from "../../components/admin/Listing/Merchant/MerchantAddBrands/MerchantAddBrands";
import Back from "../../components/reusable/Back/Back";
import PermissionWrapper from "../../config/PermissionWrapper";
import { useParams } from "react-router-dom";

const MerchantBrandAdd = () => {
  const params = useParams();
  const mid = params.mid;
  return (
    <PermissionWrapper allowance="W_MERCHANTS" showText>
      <main>
        <Back to={`/merchant/listbrands/${mid}`} />
        <MerchantAddBrands mid={mid} />
      </main>
    </PermissionWrapper>
  );
};

export default MerchantBrandAdd;
