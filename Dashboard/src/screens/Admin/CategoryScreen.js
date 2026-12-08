import Category from "../../components/admin/Listing/Category/Category";
import PermissionWrapper from "../../config/PermissionWrapper";
import { useParams } from "react-router-dom";

const CategoryScreen = () => {
  return (
    <PermissionWrapper allowance="W_CATEGORIES" showText>
      <main>
        <Category />
      </main>
    </PermissionWrapper>
  );
};

export default CategoryScreen;
