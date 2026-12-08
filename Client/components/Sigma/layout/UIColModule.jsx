const UIColModule = ({ children, data, page }) => {
  let { col } = data;

  return (
    <div
      className={`relative col-custom ${page.department !== "store" && "w-full"} ${
        col.settings.type
      }`}
    >
      {children}
    </div>
  );
};

export default UIColModule;
