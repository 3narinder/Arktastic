import { Link } from "react-router-dom";

const PermissionActions = () => {
  return (
    <div className="mt-2 mb-4">
      <div className="mt-2 mb-4__left">
        <Link to={`/super/admin/create`} as="collection/create">
          <button className="btn--primary ml-8">Create Admin</button>
        </Link>
      </div>
    </div>
  );
};

export default PermissionActions;
