const UIContainerModule = ({ children, container, cssCompiler }) => {
  const { styling, settings } = container;

  return (
    <section
      className={`container-${settings.type} ${cssCompiler`
      ${{ ...styling.main }}
    `}`}
    >
      {children}
    </section>
  );
};

export default UIContainerModule;
