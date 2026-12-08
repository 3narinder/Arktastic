import { useParams } from "react-router-dom";
import PageCreate from "../../components/admin/Listing/Pages/PageCreate";
import PermissionWrapper from "../../config/PermissionWrapper";

const PageCreateScreen = () => {
  const params = useParams();
  const type = params.type;

  return (
    <PermissionWrapper allowance="W_PAGES" showText>
      <main>
        <PageCreate type={type} />
      </main>
    </PermissionWrapper>
  );
};

export default PageCreateScreen;
