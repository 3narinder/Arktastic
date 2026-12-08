const ProfileDashboard = ({ settings, urlHandler, customerInfo, handleLogoutBtn }) => {
  return (
    <>
      {!settings && (
        <div className="profile-general">
          <div className="mt">
            <h3 className="profile--message">
              Hello <span>{customerInfo.firstName}</span> (not <span>{customerInfo.firstName}</span>
              ?
              <span onClick={handleLogoutBtn} className="link cursor-pointer text-red-400">
                {" "}
                logout
              </span>{" "}
              )
            </h3>
          </div>
          <div className="mt-2 mb-4">
            <h3 className="profile--message">
              From your account dashboard you can view your{" "}
              <span onClick={() => urlHandler("orders", 3)} className="link">
                recent orders
              </span>
              , manage your{" "}
              <span onClick={() => urlHandler("address", 1)} className="link">
                shipping address
              </span>
              , and change your{" "}
              <span onClick={() => urlHandler("account details", 5)} className="link">
                credentials and account details
              </span>
            </h3>
          </div>
        </div>
      )}
    </>
  );
};

export default ProfileDashboard;
