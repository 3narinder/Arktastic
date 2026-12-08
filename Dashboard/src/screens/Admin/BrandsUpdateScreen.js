import BrandsUpdate from "../../components/admin/Listing/Brands/BrandsUpdate/BrandsUpdate";
import Back from "../../components/reusable/Back/Back";
import PermissionWrapper from "../../config/PermissionWrapper";
import { useParams } from "react-router-dom";
const BrandsUpdateScreen = () => {
  const params = useParams();
  const { bid } = params;

  return (
    <PermissionWrapper allowance="W_BRANDS" showText>
      <main>
        <Back to="/back" />
        <BrandsUpdate bid={bid} />
      </main>
    </PermissionWrapper>
  );
};

export default BrandsUpdateScreen;
