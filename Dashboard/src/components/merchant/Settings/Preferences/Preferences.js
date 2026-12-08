import React, { useState, lazy } from "react";
import MyTabs from "../../../reusable/reuseableComponents/MyTabs";

const GeneralSettings = lazy(() => import("./components/GeneralSettings"));
const SecuritySettings = lazy(() => import("./components/SecuritySettings"));
const PermissionsSettings = lazy(() => import("./components/PermissionsSettings"));
const LegalSettings = lazy(() => import("./components/LegalSettings"));

const Help = () => {
  return <h1>Help</h1>;
};
const Preferences = () => {
  let [selected, setSelected] = useState("Email");
  const [language, setlanguage] = useState("english");
  const [allow, setAllow] = useState(true);

  return (
    <div className="mt-2">
      <MyTabs
        headings={["General", "Security & Privacy", "Permissions", "Legal", "Help"]}
        data={{
          GeneralSettings: <GeneralSettings language={language} setlanguage={setlanguage} />,
          SecuritySettings: <SecuritySettings selected={selected} setSelected={setSelected} />,
          PermissionsSettings: <PermissionsSettings enabled={allow} setEnabled={setAllow} />,
          LegalSettings: <LegalSettings />,
          Help,
        }}
      />
    </div>
  );
};

export default Preferences;
