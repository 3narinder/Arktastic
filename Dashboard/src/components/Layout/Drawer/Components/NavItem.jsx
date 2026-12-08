import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const NavItem = ({ permission, link, text, setIsOpen }) => {
  const userState = useSelector((state) => state.userState);
  const { userData } = userState;
  return (
    <li
      className={`my-2.5 px-2.5 text-sm bg-transparent cursor-pointer pointer-all ${
        permission
          ? userData && userData.permissions?.includes(permission)
            ? "cursor-pointer text-zinc-600 pointer-all"
            : "pointer-events-none cursor-not-allowed text-zinc-400"
          : "cursor-pointer text-zinc-600 pointer-all"
      }`}
    >
      <Link
        className={`${
          permission
            ? userData && userData.permissions?.includes(permission)
              ? "cursor-pointer  pointer-all"
              : "pointer-events-none cursor-not-allowed "
            : "cursor-pointer  pointer-all"
        }`}
        to={`${link ? link : "/"}`}
        onClick={() => setIsOpen(false)}
      >
        <span>{text}</span>
      </Link>
    </li>
  );
};

export default NavItem;
