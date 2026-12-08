const parse = require("html-react-parser");
const WysiwygElement = ({ element, cssCompiler }) => {
  const { css } = cssCompiler;
  return (
    <div className={`unset-tailwind blog-text-fix ${css(element.styling.main)}`}>
      <>
        {element.content.data ? (
          parse(element.content.data)
        ) : (
          <div className="text-center">ADD CONTENT TO WYSIWYG</div>
        )}
      </>
    </div>
  );
};

export default WysiwygElement;
