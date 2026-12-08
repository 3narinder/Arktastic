import MerchantUpdate from "../../components/admin/Listing/Merchant/MerchantUpdate/MerchantUpdate";
import Back from "../../components/reusable/Back/Back";
import PermissionWrapper from "../../config/PermissionWrapper";
import { useParams } from "react-router-dom";

const MerchantUpdateScreen = () => {
  const params = useParams();
  const mid = params.mid;
  return (
    <PermissionWrapper allowance="W_MERCHANTS" showText>
      <main>
        <Back to={`/merchant/view/${mid}`} />
        <MerchantUpdate mid={mid} />
      </main>
    </PermissionWrapper>
  );
};

export default MerchantUpdateScreen;
