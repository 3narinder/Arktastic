import Tag from "../../components/admin/Listing/Tag";
import PermissionWrapper from "../../config/PermissionWrapper";
import { useParams } from "react-router-dom";

const TagScreen = () => {
  return (
    <PermissionWrapper allowance="W_TAGS" showText>
      <main>
        <Tag />
      </main>
    </PermissionWrapper>
  );
};

export default TagScreen;
