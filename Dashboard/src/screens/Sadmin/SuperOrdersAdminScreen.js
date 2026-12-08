import Back from "../../components/reusable/Back/Back";
import OrderList from "../../components/admin/Listing/Orders/OrdersList/OrdersList";
import { useParams } from "react-router-dom";

const SuperOrdersAdminScreen = () => {
  const params = useParams();
  const { mname, mid } = params;

  return (
    <main>
      <Back to="/merchant/list" />
      <OrderList mname={mname} mid={mid} />
    </main>
  );
};

export default SuperOrdersAdminScreen;
