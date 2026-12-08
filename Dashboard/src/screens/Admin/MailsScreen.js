import Mails from "../../components/admin/Listing/Mails";
import Back from "../../components/reusable/Back/Back";
import PermissionWrapper from "../../config/PermissionWrapper";
const MailsScreen = () => {
  return (
    <>
      <PermissionWrapper allowance="W_MAILS" showText>
        <main>
          <Mails />
        </main>
      </PermissionWrapper>
    </>
  );
};

export default MailsScreen;
