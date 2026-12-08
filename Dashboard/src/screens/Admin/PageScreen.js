import Pages from "../../components/admin/Listing/Pages";
import PermissionWrapper from "../../config/PermissionWrapper";

const TagScreen = () => {
  return (
    <PermissionWrapper allowance="R_PAGES" showText>
      <main>
        <Pages />
      </main>
    </PermissionWrapper>
  );
};

export default TagScreen;
