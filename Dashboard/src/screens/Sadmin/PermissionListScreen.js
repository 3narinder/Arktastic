import PermissionList from "../../components/sadmin/Listing/Permissions/PermissionList";
import Back from "../../components/reusable/Back/Back";

const PermissionListScreen = () => {
  return (
    <main>
      <Back to="/" />
      <PermissionList />
    </main>
  );
};

export default PermissionListScreen;
