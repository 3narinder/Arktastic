import { AiOutlineDown } from "react-icons/ai";

const TicketSelect = ({ label, name, children, ...rest }) => {
  return (
    <div className="mb-2 relative">
      {label && (
        <div className="flex items-center justify-between pb-1 text-sm px-0.5">
          <label htmlFor={name} className="text-zinc-500 font-semibold">
            {label}
          </label>
        </div>
      )}
      <AiOutlineDown
        size={10}
        className="text-zinc-500 absolute top-[46px] pointer-events-none right-3"
      />
      <select
        {...rest}
        className="cursor-default text-zinc-700 bg-white text-sm mr-2 my-1 rounded p-3 focus:outline-none outline-none w-full h-full"
      >
        {children}
      </select>
    </div>
  );
};

export default TicketSelect;
