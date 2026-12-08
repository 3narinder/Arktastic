const UIRowModule = ({ children, data, cssCompiler }) => {
  let { row } = data;
  const { css, mq } = cssCompiler;

  return (
    <div key={row.id} className={`${css(row.styling.main)}`}>
      <div className={`flex justify-between ${row.settings.type}`}>{children}</div>
    </div>
  );
};

export default UIRowModule;
