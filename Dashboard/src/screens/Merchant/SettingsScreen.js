import React from "react";
import Settings from "../../components/merchant/Settings";
import { withRouter } from "../../middleware/withRouter";
const SettingsScreen = ({ location }) => {
  let page = new URLSearchParams(location.search).get("page");

  return (
    <main>
      <Settings page={page} />
    </main>
  );
};

export default withRouter(SettingsScreen);
