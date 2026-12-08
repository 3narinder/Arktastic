import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import TagCreate from "../../components/admin/Listing/Tag/TagCreate/TagCreate";
import PermissionWrapper from "../../config/PermissionWrapper";
import { useNavigate } from "react-router-dom";
import { ADMIN_TAG_UPDATE_RESET } from "../../redux/tag/tagTypes";

const TagCreateScreen = ({ location }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const tagState = useSelector((state) => state.tagState);
  const { success, loading } = tagState;

  useEffect(() => {
    if (success) {
      navigate("/tags");
      dispatch({ type: ADMIN_TAG_UPDATE_RESET });
    }
  }, [success]);
  return (
    <PermissionWrapper allowance="W_TAGS" showText>
      <main>
        <TagCreate dispatch={dispatch} />
      </main>
    </PermissionWrapper>
  );
};

export default TagCreateScreen;
