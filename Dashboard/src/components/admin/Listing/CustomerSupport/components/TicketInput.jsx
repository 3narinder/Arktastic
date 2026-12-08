// import { AiFillDelete, AiFillDownCircle, AiFillUpCircle, AiOutlineDelete } from "react-icons/ai";

const TicketInput = ({ enabled, label, button, onClick, onChange, ...rest }) => {
  return (
    <div className="mb-4 relative">
      {label && (
        <div className="flex items-center justify-between pb-1 text-sm px-0.5">
          <label htmlFor={rest.name} className="text-zinc-500 font-semibold">
            {label}
          </label>
          <div onClick={onClick} className="text-primary font-semibold cursor-pointer">
            {button}
          </div>
        </div>
      )}
      <div className="bg-white border border-zinc-200 border-solid px-2 w-full flex justify-between items-center h-11">
        <input
          className="cursor-default text-zinc-700 text-sm mr-2 my-2 rounded px-3 py-1 focus:outline-none outline-none w-full h-full"
          onChange={onChange}
          {...rest}
        />
        {/* {enabled && (
          <div onClick={() => setpanel(!panel)} className="cursor-pointer text-zinc-500">
            <AiFillDownCircle className="text-inherit" />
          </div>
        )} */}
      </div>
      {/* {panel && (
        <div className="py-1 bg-white border rounded-b px-2 absolute top-full -mt-0.5 left-0 w-full">
          <div className="overflow-y-auto" style={{ maxHeight: 150 }}>
            {data?.map((el) => (
              <div
                key={el}
                onClick={() => clickHandler(el)}
                className="bg-zinc-100 hover:bg-blue-500 hover:text-white cursor-pointer text-sm mr-2 my-2 rounded px-3 py-1"
              >
                {el}
              </div>
            ))}
          </div>
        </div>
      )} */}
    </div>
  );
};

export default TicketInput;
