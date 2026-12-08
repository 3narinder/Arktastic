import { useParams } from "react-router-dom";
import MPayoutView from "../../components/merchant/Listing/Payouts/MPayoutView";
import Back from "../../components/reusable/Back/Back";

const PayoutViewScreen = () => {
  const params = useParams();
  const { mid } = params;
  return (
    <main>
      <Back to="/payout" />
      <MPayoutView mid={mid} />
    </main>
  );
};

export default PayoutViewScreen;
