import PayoutUpdate from "../../components/admin/Listing/Payouts/PayoutUpdate/PayoutUpdate";
import Back from "../../components/reusable/Back/Back";
import PermissionWrapper from "../../config/PermissionWrapper";
import { useParams } from "react-router-dom";

const PayoutUpdateScreen = () => {
  const params = useParams();
  const { id } = params;
  return (
    <PermissionWrapper allowance="W_PAYOUTS" showText>
      <main>
        <Back to="/payouts" />
        <PayoutUpdate id={id} />
      </main>
    </PermissionWrapper>
  );
};

export default PayoutUpdateScreen;
