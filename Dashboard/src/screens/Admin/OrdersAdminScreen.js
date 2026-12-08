import OrderList from "../../components/admin/Listing/Orders/OrdersList/OrdersList";
import PermissionWrapper from "../../config/PermissionWrapper";
import { useParams } from "react-router-dom";
const OrdersList = () => {
  const params = useParams();
  const { mname, mid } = params;
  return (
    <PermissionWrapper allowance="R_ORDERS" showText>
      <main>
        <OrderList mname={mname} mid={mid} />
      </main>
    </PermissionWrapper>
  );
};

export default OrdersList;
