import CustomerSupport from "../../components/admin/Listing/CustomerSupport/CustomerSupport";
import PermissionWrapper from "../../config/PermissionWrapper";

const CustomerSupportScreen = () => {
  return (
    <PermissionWrapper allowance="R_TICKETS" showText>
      <main>
        <CustomerSupport />
      </main>
    </PermissionWrapper>
  );
};

export default CustomerSupportScreen;
