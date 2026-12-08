import Back from "../../components/reusable/Back/Back";
import AdminCreate from "../../components/sadmin/Listing/Admins/AdminCreate/AdminCreate";

const SuperAdminAdd = () => {
  return (
    <main>
      <Back to="/" />
      <AdminCreate />
    </main>
  );
};

export default SuperAdminAdd;
