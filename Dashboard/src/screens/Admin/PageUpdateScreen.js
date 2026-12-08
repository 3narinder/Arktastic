import PageUpdate from "../../components/admin/Listing/Pages/PageUpdate";
import PermissionWrapper from "../../config/PermissionWrapper";
import { useParams } from "react-router-dom";

const PageUpdateScreen = () => {
  const params = useParams();
  const slug = params.slug;

  return (
    <PermissionWrapper allowance="R_PAGES" showText>
      <PageUpdate slug={slug} />
    </PermissionWrapper>
  );
};

export default PageUpdateScreen;
