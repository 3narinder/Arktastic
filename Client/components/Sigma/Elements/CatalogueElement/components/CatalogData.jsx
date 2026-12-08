const parse = require("html-react-parser");

const CatalogData = ({ element }) => {
  return (
    <div className="unset-tailwind py-4">
      <>{element.content.data ? parse(element.content.data) : null}</>
    </div>
  );
};

export default CatalogData;
