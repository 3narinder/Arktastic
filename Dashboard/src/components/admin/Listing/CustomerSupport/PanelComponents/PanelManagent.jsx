import TicketHead from "../components/TicketHead";
import TicketInput from "../components/TicketInput";
import TicketSelect from "../components/TicketSelect";

const PanelManagent = ({
  singleTicket,
  raiseTicketHandler,
  closeTicketHandler,
  setsubject,
  subject,
  settype,
  type,
  setteam,
  team,
}) => {
  return (
    <>
      <TicketHead name="Management" />

      <div className="p-4 w-full">
        <div className="h-44 w-full">
          <div className="flex gap-1">
            <button
              onClick={closeTicketHandler}
              className="bg-primary text-sm font-semibold flex-1 px-5 py-2 text-white"
            >
              Close Ticket
            </button>
            <button
              enable={singleTicket?.status === "CLOSED" ? true : false}
              onClick={raiseTicketHandler}
              className="bg-secondary text-sm font-semibold flex-1 px-5 py-2 text-white"
            >
              Raise Ticket
            </button>
          </div>

          <div className="mt-4">
            <div className="text-sm text-zinc-700">Tickets Linked</div>
            <div className="mt-3">
              <div className="mb-5 cursor-pointer bg-zinc-50 p-2 rounded">
                <div className="flex items-center justify-between">
                  <div className="text-primary text-xs">#000002</div>
                  <div className="text-zinc-500 text-xxs">Today at 10:00am</div>
                </div>
                <div className="text-xs">Customer needs to change Address</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="min-h-[340px] border-t">
        <TicketHead name="Details" />

        <div className="p-4 h-full w-full">
          <TicketInput
            onChange={(e) => setsubject(e.target.value)}
            name="subject"
            value={subject}
            placeholder="Subject"
            label="Subject"
          />
          <TicketSelect
            onChange={(e) => settype(e.target.value)}
            value={type}
            name="type"
            label="Type"
          >
            <option value="MODIFICATION">MODIFICATION</option>
            <option value="ISSUE">ISSUE</option>
            <option value="FEATURE">FEATURE</option>
          </TicketSelect>

          <TicketSelect
            onChange={(e) => setteam(e.target.value)}
            value={team}
            name="team"
            label="Team"
          >
            <option value="IT">IT Department</option>
            <option value="OPERATIONS">OPERATIONS Dept.</option>
            <option value="MANAGEMENT">MANAGEMENT Dept.</option>
            <option value="DESIGN">DESIGN Dept.</option>
            <option value="MARKETING">MARKETING Dept.</option>
            <option value="SUPPORT">SUPPORT Dept.</option>
          </TicketSelect>
        </div>
      </div>
    </>
  );
};

export default PanelManagent;
