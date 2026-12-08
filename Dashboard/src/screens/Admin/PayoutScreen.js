import Payouts from "../../components/admin/Listing/Payouts/Payouts";
import Back from "../../components/reusable/Back/Back";
import PermissionWrapper from "../../config/PermissionWrapper";
import { useParams } from "react-router-dom";
const OrdersList = () => {
  return (
    <>
      <PermissionWrapper allowance="R_PAYOUTS" showText>
        <main>
          <Payouts />
        </main>
      </PermissionWrapper>
    </>
  );
};

export default OrdersList;
