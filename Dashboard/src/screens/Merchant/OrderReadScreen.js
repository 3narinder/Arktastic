import { useParams } from "react-router-dom";
import OrdersRead from "../../components/merchant/Listing/Orders/OrdersRead/OrdersRead";

const OrdersReadScreen = () => {
  const params = useParams();
  const orderId = params.id;
  return (
    <main>
      <OrdersRead oId={orderId} />
    </main>
  );
};

export default OrdersReadScreen;
