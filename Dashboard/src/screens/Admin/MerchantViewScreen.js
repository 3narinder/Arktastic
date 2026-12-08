import MerchantView from "../../components/admin/Listing/Merchant/MerchantView/MerchantView";
import Back from "../../components/reusable/Back/Back";
import PermissionWrapper from "../../config/PermissionWrapper";
import { useParams } from "react-router-dom";

const MerchantViewScreen = () => {
  const params = useParams();
  const mid = params.id;

  return (
    <PermissionWrapper allowance="R_MERCHANTS" showText>
      <main>
        <MerchantView mid={mid} />
      </main>
    </PermissionWrapper>
  );
};

export default MerchantViewScreen;
