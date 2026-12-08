import InvoicesList from "../../components/admin/Listing/Invoices/InvoicesList/InvoicesList";
import PermissionWrapper from "../../config/PermissionWrapper";
import { useParams } from "react-router-dom";

const InvoicesScreen = () => {
  return (
    <PermissionWrapper allowance="R_ORDERS" showText>
      <main>
        <InvoicesList />
      </main>
    </PermissionWrapper>
  );
};

export default InvoicesScreen;
