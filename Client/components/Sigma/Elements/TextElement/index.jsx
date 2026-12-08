const TextElement = ({ element, cssCompiler }) => {
  const CustomElement = element.settings.tag;
  const { css, mq } = cssCompiler;

  return (
    <CustomElement className={css(mq(element.styling.main))}>{element.content.text}</CustomElement>
  );
};

export default TextElement;
