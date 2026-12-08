const MyCheckbox = ({ label, inline, ...props }) => {
  return (
    <div className={`${inline ? "inline-flex items-center" : ""}`}>
      <label className="inline-flex items-center">
        <input type="checkbox" {...props} className="form-checkbox" />
        <span className="ml-2">{label}</span>
      </label>
    </div>
  );
};

export default MyCheckbox;
