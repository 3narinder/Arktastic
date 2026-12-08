import Allorderslist from "../../components/admin/Listing/AllOrders/Allorderslist";
import Back from "../../components/reusable/Back/Back";
import PermissionWrapper from "../../config/PermissionWrapper";
import { useParams } from "react-router-dom";

const BrandsAddScreen = () => {
  return (
    <PermissionWrapper allowance="R_ORDERS" showText>
      <main>
        <Allorderslist />
      </main>
    </PermissionWrapper>
  );
};

export default BrandsAddScreen;
