import OrdersRead from "../../components/admin/Listing/Orders/OrdersRead/OrdersRead";
import PermissionWrapper from "../../config/PermissionWrapper";
import { useParams } from "react-router-dom";

const OrderAdminViewScreen = () => {
  const params = useParams();
  const { oid } = params;
  return (
    <PermissionWrapper allowance="W_ORDERS" showText>
      <main>
        <OrdersRead oid={oid} />
      </main>
    </PermissionWrapper>
  );
};

export default OrderAdminViewScreen;
