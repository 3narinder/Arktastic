import MproductList from "../../components/admin/Listing/Products/MProductsList/MProductList";
import PermissionWrapper from "../../config/PermissionWrapper";
import { useParams } from "react-router-dom";
const MProductsScreen = () => {
  return (
    <PermissionWrapper allowance="R_PRODUCTS" showText={true}>
      <main>
        <MproductList />
      </main>
    </PermissionWrapper>
  );
};

export default MProductsScreen;
