import CollectionCreate from "../../components/admin/Listing/Collection/CollectionCreate/CollectionCreate";
import PermissionWrapper from "../../config/PermissionWrapper";
import { useParams } from "react-router-dom";
import Back from "../../components/reusable/Back/Back";
const CollectionCreateScreen = () => {
  return (
    <PermissionWrapper allowance="W_COLLECTIONS" showText>
      <main className="p-5">
        <div className="flex justify-between items-center">
          <h1 className="text-xl">Create Collection</h1>
          <Back to="/collection/list" />
        </div>
        <CollectionCreate />
      </main>
    </PermissionWrapper>
  );
};

export default CollectionCreateScreen;
