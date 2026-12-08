const ReviewActions = ({ setapproved }) => {
  return (
    <div className="ml-0.5 mt-2 mb-4">
      <select className="btn--simple" onChange={(e) => setapproved(e.target.value)}>
        <option value="" selected>
          ALL
        </option>
        <option value="true">APPROVED</option>
        {/* <option value="false">UNAPPROVED</option> */}
      </select>
    </div>
  );
};

export default ReviewActions;
