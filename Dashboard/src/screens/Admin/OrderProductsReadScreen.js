import OrderProductsRead from "../../components/admin/Listing/AllOrders/OrderProductsRead";
import PermissionWrapper from "../../config/PermissionWrapper";
import { useParams } from "react-router-dom";

const OrderProductsReadScreen = () => {
  const params = useParams();
  const { orderid } = params;
  return (
    <PermissionWrapper allowance="R_ORDERS" showText>
      <main>
        <OrderProductsRead orderid={orderid} />
      </main>
    </PermissionWrapper>
  );
};

export default OrderProductsReadScreen;
