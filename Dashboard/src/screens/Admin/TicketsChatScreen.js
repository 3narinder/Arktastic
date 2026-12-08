import TicketChat from "../../components/admin/Listing/Tickets/TicketChat/TicketChat";
import { useParams } from "react-router-dom";

const TicketsChatScreen = () => {
  const params = useParams();
  const { tid } = params;
  return (
    // <PermissionWrapper allowance="W_TICKETS" showText>
    <main>
      <TicketChat tid={tid} />
    </main>
    // </PermissionWrapper>
  );
};

export default TicketsChatScreen;
