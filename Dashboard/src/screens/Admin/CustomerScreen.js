import CustomerRead from "../../components/admin/Listing/Customer/CustomerRead/CustomerRead";
import PermissionWrapper from "../../config/PermissionWrapper";
import { useParams } from "react-router-dom";

const CustomerScreen = () => {
  const params = useParams();
  const { custid } = params;
  return (
    <PermissionWrapper allowance="W_CUSTOMERS" showText>
      <main>
        <CustomerRead cid={custid} />
      </main>
    </PermissionWrapper>
  );
};

export default CustomerScreen;
