import { AiOutlineLoading } from "react-icons/ai";

const MyInput = (props) => {
  let {
    icon,
    width,
    label,
    inputType,
    className: custom,
    showLoader,
    description,
    ...rest
  } = props;

  const classesHandler = () => {
    switch (inputType) {
      case "default":
        return "px-3 py-2 placeholder-gray-300 border border-solid border-gray-300 rounded-md focus:outline-none focus:ring focus:ring-indigo-300 focus:border-indigo-300 dark:bg-zinc-700 dark:text-white dark:placeholder-gray-500 dark:border-gray-600 dark:focus:ring-gray-900 dark:focus:border-gray-500";

      case "bordered":
        return "px-4 text-sm py-2.5 placeholder-gray-300 border border-solid border-slate-300 rounded-md focus:outline-none focus:border-indigo-300 dark:bg-zinc-700 dark:text-white dark:placeholder-gray-500 dark:border-gray-600 dark:focus:ring-gray-900 dark:focus:border-gray-500";

      default:
        return "bg-zinc-100 dark:bg-colorFont-800 md:h-11 h-10 focus:bg-zinc-100 transition-all border-none py-2 pl-10 pr-4 outline-none ring-0 rounded text-zinc-700 dark:text-zinc-600 dark:placeholder-gray-600 text-sm";
    }
  };

  return (
    <div className={` ${props?.width ? "w-full" : "md:w-auto w-full"} relative md:w-auto w-full`}>
      {icon && <div className="absolute top-3.5 left-3 text-zinc-400">{icon}</div>}
      {showLoader && (
        <div className="animate-spin absolute top-3.5 right-3 text-zinc-400">
          {<AiOutlineLoading />}
        </div>
      )}
      {label && (
        <label className="block mb-1 text-sm text-zinc-700 capitalize dark:text-zinc-400">
          {label}
        </label>
      )}
      <input
        {...rest}
        className={`${custom} ${
          props?.width ? "w-full" : "md:w-auto w-full"
        } placeholder:capitalize ${classesHandler()} `}
      />
      {description && <p className="text-zinc-400 text-sm font-light">{description}</p>}
    </div>
  );
};

export default MyInput;
