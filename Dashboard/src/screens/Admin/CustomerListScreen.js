import CustomerList from "../../components/admin/Listing/Customer/CustomerList/CustomerList";
import PermissionWrapper from "../../config/PermissionWrapper";

const CustomerListScreen = () => {
  return (
    <PermissionWrapper allowance="R_CUSTOMERS" showText>
      <main>
        <CustomerList />
      </main>
    </PermissionWrapper>
  );
};

export default CustomerListScreen;
