import MySwitch from "../../../../reusable/reuseableComponents/MySwitch";

const PermissionSettings = ({ enabled, setEnabled }) => {
  return (
    <div className="pt-4 pb-6 flex items-center">
      <div className="w-1/2">
        <h4>Permissions to manage</h4>
        <p className="text-zinc-500">
          This will allow <span className="text-green-500">Administration</span> to improve / edit
          your products.
        </p>
      </div>
      <div className="w-1/2">
        <MySwitch enabled={enabled} setEnabled={setEnabled} />
      </div>
    </div>
  );
};

export default PermissionSettings;
