import CollectionUpdate from "../../components/admin/Listing/Collection/CollectionUpdate/CollectionUpdate";
import Back from "../../components/reusable/Back/Back";
import PermissionWrapper from "../../config/PermissionWrapper";
import { useParams } from "react-router-dom";

const CollectionUpdateScreen = () => {
  const params = useParams();
  const { cid } = params;
  return (
    <PermissionWrapper allowance="W_COLLECTIONS" showText>
      <main>
        <Back to="/collection/list" />
        <CollectionUpdate cid={cid} />
      </main>
    </PermissionWrapper>
  );
};

export default CollectionUpdateScreen;
