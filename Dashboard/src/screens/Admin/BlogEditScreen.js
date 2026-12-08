import { useParams } from "react-router-dom";
import BlogEdit from "../../components/admin/Listing/Blog/BlogEdit";

const BlogEditScreen = () => {
  const params = useParams();
  const { bid } = params;
  return (
    // <PermissionWrapper allowance="R_BRANDS" showText>
    <BlogEdit bid={bid} />
    // </PermissionWrapper>
  );
};

export default BlogEditScreen;
