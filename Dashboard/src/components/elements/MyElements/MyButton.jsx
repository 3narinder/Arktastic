import { Link } from "react-router-dom";

const MyButton = ({
  tag = "button",
  passHref,
  text,
  type = "default",
  size = "large",
  width,
  onClick,
}) => {
  const classesHandler = () => {
    switch (type) {
      case "default":
        return "text-zinc-500 bg-zinc-100 hover:bg-primary hover:text-white transition-all";

      case "primary":
        return "text-white bg-primary hover:bg-primary/40 transition-all";

      case "primary-light":
        return "bg-primary/20 text-primary hover:bg-primary hover:text-white transition-all";

      case "danger-light":
        return "text-white bg-red-100 text-danger hover:bg-blue-200 transition-all";

      default:
        break;
    }
  };
  return (
    <>
      {passHref?.length > 0 ? (
        <Link href={passHref} passHref>
          <a
            className={`${
              size === "large" ? "md:h-11 h-9" : "md:h-9 h-8"
            } py-2 md:px-7 px-6 md:text-xs text-xxs whitespace-nowrap font-medium ${classesHandler()} rounded-lg transition-all cursor-pointer`}
          >
            {text}
          </a>
        </Link>
      ) : (
        <button
          onClick={onClick}
          className={`${
            size === "large" ? "md:h-11 h-9" : "md:h-9 h-8"
          } ${width} py-2 md:px-7 px-6 md:text-sm text-xxs whitespace-nowrap font-semibold ${classesHandler()} rounded-lg transition-all cursor-pointer`}
        >
          {text}
        </button>
      )}
    </>
  );
};

export default MyButton;
