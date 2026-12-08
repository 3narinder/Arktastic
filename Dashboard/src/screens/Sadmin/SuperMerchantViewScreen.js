import MerchantView from "../../components/sadmin/Listing/Merchant/MerchantView/MerchantView";
import Back from "../../components/reusable/Back/Back";
import { useParams } from "react-router-dom";

const SuperMerchantViewScreen = () => {
  const params = useParams();
  const mid = params.id;
  return (
    <main>
      <Back to="/" />
      <MerchantView mid={mid} />
    </main>
  );
};

export default SuperMerchantViewScreen;
