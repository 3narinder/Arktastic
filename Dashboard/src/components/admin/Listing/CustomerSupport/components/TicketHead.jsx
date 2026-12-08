const TicketHead = ({ name }) => {
  return (
    <div className="border-b bg-zinc-100">
      <div className="capitalize py-3 px-5 text-zinc-700 font-semibold">{name}</div>
    </div>
  );
};

export default TicketHead;
