import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

const Unauthorized = () => {
  const userState = useSelector((state) => state.userState);
  const { userInfo } = userState;
  return (
    <div className="bg-zinc-50 flex justify-center items-center z-999 flex-col h-screen w-screen top-0 left-0 relative fixed">
      <h1 className="text-5xl font-extralight">Unauthorized</h1>
      <p className="text-center text-zinc-500">
        You are not authorized to see this content, please go back or <br />
        contact administrator
      </p>
      <div className="mt-3">
        <Link
          className="btn--primary"
          to={`${
            userInfo?.role === "ROLE_ADMIN"
              ? "/admin"
              : userInfo?.role === "ROLE_SUPER_ADMIN"
              ? "/dashboard"
              : "/"
          }`}
        >
          Go Back
        </Link>
      </div>
    </div>
  );
};

export default Unauthorized;
