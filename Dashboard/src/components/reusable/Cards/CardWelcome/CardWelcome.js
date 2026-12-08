const CardWelcome = ({ username }) => {
  return (
    <div className="bg-white rounded-md overflow-hidden h-auto shadow-lg mb-5 p-4 mx-2 card-top ">
      <div className="mt-3 text-center">
        <h5>Welcome back</h5>
        <div className="mt-2 mb-3">
          <h3 style={{ textTransform: "uppercase" }}>{username}</h3>
        </div>
      </div>
    </div>
  );
};

export default CardWelcome;
