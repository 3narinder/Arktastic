import UnApprovedList from "../../components/admin/Listing/UnApproved/UnApprovedList/UnApprovedList";
import Back from "../../components/reusable/Back/Back";

const UnApprovedScreen = () => {
  return (
    <main>
      <Back to="/" />
      <UnApprovedList />
    </main>
  );
};

export default UnApprovedScreen;
