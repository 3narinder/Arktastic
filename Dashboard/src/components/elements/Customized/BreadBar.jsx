import { Link } from "react-router-dom";
import { HiChevronRight } from "react-icons/hi";
const BreadBar = ({ title, links }) => {
  return (
    <div className="h-auto border-b border-solid border-slate-100 top-16 relative bg-white">
      <div className="flex items-center justify-between py-2 md:px-4">
        <div className="font-bold text-base uppercase text-zinc-700 ">{title}</div>
        <div className="flex items-center">
          {links?.length > 0 &&
            links.map((link, i) => (
              <Link key={i} to={link?.url ? link.url : "/dashboard"}>
                <div
                  className={`flex items-center ${
                    link?.url ? "cursor-pointer text-zinc-700" : "cursor-default text-zinc-500"
                  } font-medium text-sm pl-1`}
                >
                  {link?.name}{" "}
                  {links.length - 1 === i ? (
                    ""
                  ) : (
                    <span className="mx-1">
                      <HiChevronRight className="text-zinc-600" />
                    </span>
                  )}
                </div>
              </Link>
            ))}
        </div>
      </div>
    </div>
  );
};

export default BreadBar;
