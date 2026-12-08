import CustomerSupportPanel from "../../components/admin/Listing/CustomerSupport/CustomerSupportPanel";
import PermissionWrapper from "../../config/PermissionWrapper";
import { useParams } from "react-router-dom";

const CustomerSupportPanelScreen = () => {
  const params = useParams();
  const { id } = params;

  return (
    <PermissionWrapper allowance="W_TICKETS" showText>
      <main className="">
        <CustomerSupportPanel id={id} />
      </main>
    </PermissionWrapper>
  );
};

export default CustomerSupportPanelScreen;
