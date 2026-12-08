import TagAddProducts from "../../components/admin/Listing/Tag/TagAddProducts/TagAddProducts";
import PermissionWrapper from "../../config/PermissionWrapper";
import { useParams } from "react-router-dom";

const TagUpdateScreen = () => {
  const params = useParams();
  const { name, id } = params;

  return (
    <PermissionWrapper allowance="W_TAGS" showText>
      <main>
        <TagAddProducts name={name} id={id} />
      </main>
    </PermissionWrapper>
  );
};

export default TagUpdateScreen;
