import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getSysSettings,
  updateSysSettings,
} from "../../../../../redux/SysSettings/sysSettingsActions";
const EmailSystemConfig = () => {
  const dispatch = useDispatch();

  const sysSettingsState = useSelector((state) => state.sysSettingsState);
  const { settingData } = sysSettingsState;
  const [newSettings, setnewSettings] = useState({});

  useEffect(() => {
    if (!settingData || Object.keys(settingData).length === 0) {
      fetchData();
    }
    setnewSettings({ ...settingData });
  }, [settingData]);

  const fetchData = () => {
    dispatch(getSysSettings("EMAIL"));
  };
  const submitHandler = () => {
    dispatch(updateSysSettings("EMAIL", newSettings));
    fetchData();
  };
  return (
    <div>
      <h5>EmailSystem Configurations</h5>
      <div className="my-2">
        <label htmlFor="reviewMailsRefresh" className="my-label">
          Review Mails Refresh Period
        </label>
        <select
          className="my-input"
          name="reviewMailsRefresh"
          value={newSettings?.settings?.reviewMailsRefresh}
          onChange={(e) =>
            setnewSettings((prev) => ({
              ...prev,
              settings: { ...prev.settings, reviewMailsRefresh: e.target.value },
            }))
          }
        >
          {[...Array(61).keys()].map((n) => (
            <option value={n}>{n} Hours</option>
          ))}
        </select>
      </div>
      <div className="flex justify-end">
        <button onClick={submitHandler} className="btn--primary">
          Save Settings
        </button>
      </div>
    </div>
  );
};

export default EmailSystemConfig;
