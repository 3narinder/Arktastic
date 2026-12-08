import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import TagUpdate from "../../components/admin/Listing/Tag/TagUpdate/TagUpdate";
import PermissionWrapper from "../../config/PermissionWrapper";
import { useParams } from "react-router-dom";
import { tagReadAction } from "../../redux/tag/tagActions";
import { ADMIN_TAG_UPDATE_RESET } from "../../redux/tag/tagTypes";

const TagUpdateScreen = ({ match, location, history }) => {
  const params = useParams();
  const id = params.id;

  const dispatch = useDispatch();

  const tagState = useSelector((state) => state.tagState);
  const { success, loading } = tagState;

  const redirect = "/tags";

  useEffect(() => {
    if (success) {
      // history && navigate(redirect);
      dispatch({ type: ADMIN_TAG_UPDATE_RESET });
    }
  }, [success, history, redirect]);
  return (
    <PermissionWrapper allowance="W_TAGS" showText>
      <main>
        <TagUpdate id={id} dispatch={dispatch} useSelector={useSelector} />
      </main>
    </PermissionWrapper>
  );
};

export default TagUpdateScreen;
