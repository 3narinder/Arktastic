import Tickets from "../../components/admin/Listing/Tickets/Tickets.js";
import Back from "../../components/reusable/Back/Back";
import PermissionWrapper from "../../config/PermissionWrapper";

const TicketsScreen = () => {
  return (
    <PermissionWrapper allowance="R_TICKETS" showText>
      <main>
        <Back to="/" />
        <Tickets />
      </main>
    </PermissionWrapper>
  );
};

export default TicketsScreen;
