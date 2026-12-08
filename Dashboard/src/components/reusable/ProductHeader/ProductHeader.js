import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const ProductHeader = ({ status }) => {
  const userState = useSelector((state) => state.userState);
  const { userData } = userState;
  return (
    <nav className="flex items-center justify-between">
      <div className="flex items-center">
        <Link to={`/products?mid=${userData._id}&status=all`}>
          <li
            className={`${
              (status === "all" || !status) && "border-b-2 "
            }text-zinc-600 text-xs border-green-500 py-4 px-6 block hover:text-green-500 focus:outline-none font-medium 
  `}
          >
            All
          </li>
        </Link>
        <Link to={`/products?mid=${userData._id}&status=active`}>
          <li
            className={`${
              status === "active" && "border-b-2 "
            }border-green-500  text-zinc-600 text-xs py-4 px-6 block hover:text-green-500 focus:outline-none font-medium `}
          >
            Active
          </li>
        </Link>
        <Link to={`/products?mid=${userData._id}&status=draft`}>
          {" "}
          <li
            className={`${
              status === "draft" && "border-b-2 "
            }border-green-500  text-zinc-600 text-xs py-4 px-6 block hover:text-green-500 focus:outline-none font-medium `}
          >
            Draft
          </li>
        </Link>
      </div>
      <div>
        <Link className="btn--primary ml-auto h-9 mr-5" to="/create">
          Create
        </Link>
      </div>
    </nav>
  );
};

export default ProductHeader;
