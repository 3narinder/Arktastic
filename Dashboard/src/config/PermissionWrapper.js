const PermissionWrapper = ({ children, allowance, showText, loading }) => {
  let userData = typeof window !== "undefined" && JSON.parse(localStorage.getItem("userdata"));

  return (
    <>
      {allowance.length < 1 ? (
        <>{children}</>
      ) : userData && userData.permissions?.includes(allowance) ? (
        <>{children}</>
      ) : loading ? null : showText ? (
        <div className="flex justify-center items-center pt-20 pb-4">
          <div className="text-center">
            <h2>No Permission</h2>
            <p>You do not have permission to access this page, please contact Administrator.</p>
          </div>
        </div>
      ) : null}
    </>
  );
};

export default PermissionWrapper;
