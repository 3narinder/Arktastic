import PermissionEdit from "../../components/sadmin/Listing/Permissions/PermissionEdit";
import Back from "../../components/reusable/Back/Back";
import { useParams } from "react-router-dom";

const PermissionEditScreen = () => {
  const params = useParams();
  const pid = params.pid;
  return (
    <main>
      <Back to="/super/admins" />
      <PermissionEdit pid={pid} />
    </main>
  );
};

export default PermissionEditScreen;
