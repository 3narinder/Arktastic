const parse = require("html-react-parser");
const WysiwygElement = ({ element }) => {
  return (
    <div className="unset-tailwind">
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
