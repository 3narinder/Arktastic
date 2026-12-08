import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { updatePage, updateVersion, viewPage } from "../../../../../redux/page/pageActions";

import Sigma from "../../../../../sigma";

const PageUpdate = ({ slug }) => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(viewPage(slug));
  }, [dispatch, slug]);

  const pageState = useSelector((state) => state.pageState);
  const { page, loading } = pageState;

  const saveHandler = () => {
    let body = {};
    if (page.metaTitle) {
      body = { slug: slug, data: page };
      dispatch(updatePage(body));
    } else {
      body = { id: page._id, data: page };
      dispatch(updateVersion(body));
    }
  };

  return (
    <div>
      <Sigma
        page={page}
        loading={loading}
        saveHandler={saveHandler}
        REFRESH={"ADMIN_PAGE_UPDATE_SUCCESS"}
        useNavigation
        useMetrics
      />
    </div>
  );
};

export default PageUpdate;
