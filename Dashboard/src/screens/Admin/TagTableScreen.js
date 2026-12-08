import TagTable from "../../components/admin/Listing/Tag/TagTable";
import PermissionWrapper from "../../config/PermissionWrapper";
import { useParams } from "react-router-dom";

const TagScreen = () => {
  return (
    <PermissionWrapper allowance="W_TAGS" showText>
      <main>
        <TagTable />
      </main>
    </PermissionWrapper>
  );
};

export default TagScreen;
