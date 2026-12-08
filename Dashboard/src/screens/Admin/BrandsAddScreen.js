import BrandsAdd from "../../components/admin/Listing/Brands/BrandsAdd/BrandsAdd";
import Back from "../../components/reusable/Back/Back";
import PermissionWrapper from "../../config/PermissionWrapper";
import { useParams } from "react-router-dom";

const BrandsAddScreen = () => {
  return (
    <PermissionWrapper allowance="W_BRANDS" showText>
      <main>
        <Back to="/brands" />
        <BrandsAdd />
      </main>
    </PermissionWrapper>
  );
};

export default BrandsAddScreen;
