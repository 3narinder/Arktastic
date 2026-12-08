import MerchantList from "../../components/sadmin/Listing/Merchant/MerchantList/MerchantList";
import Back from "../../components/reusable/Back/Back";

const SuperMerchantListScreen = () => {
  return (
    <main>
      <Back to="/" />
      <MerchantList />
    </main>
  );
};

export default SuperMerchantListScreen;
