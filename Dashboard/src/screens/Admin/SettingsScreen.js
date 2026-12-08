import React from "react";
import Settings from "../../components/admin/Settings";
import { withRouter } from "../../middleware/withRouter";
import { useLocation } from "react-router-dom";
const SettingsScreen = () => {
  const location = useLocation();
  let page = new URLSearchParams(location.search).get("page");

  return (
    <main>
      <Settings page={page} />
    </main>
  );
};

export default withRouter(SettingsScreen);
