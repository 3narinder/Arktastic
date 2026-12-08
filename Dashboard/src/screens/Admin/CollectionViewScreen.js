import CollectionView from "../../components/admin/Listing/Collection/CollectionView/CollectionView";
import PermissionWrapper from "../../config/PermissionWrapper";
import { useParams } from "react-router-dom";
import Back from "../../components/reusable/Back/Back";
const CollectionViewScreen = () => {
  const params = useParams();
  const { cid } = params;
  return (
    <PermissionWrapper allowance="R_COLLECTIONS" showText>
      <main>
        <Back to="/collection/list" />
        <CollectionView cid={cid} />
      </main>
    </PermissionWrapper>
  );
};

export default CollectionViewScreen;
