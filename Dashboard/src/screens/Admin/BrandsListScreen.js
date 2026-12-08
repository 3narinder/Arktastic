import BrandsList from "../../components/admin/Listing/Brands/BrandsList/BrandsList";
import PermissionWrapper from "../../config/PermissionWrapper";
import { useParams } from "react-router-dom";

const BrandsListScreen = () => {
  return (
    <PermissionWrapper allowance="R_BRANDS" showText>
      <main>
        <BrandsList />
      </main>
    </PermissionWrapper>
  );
};

export default BrandsListScreen;
