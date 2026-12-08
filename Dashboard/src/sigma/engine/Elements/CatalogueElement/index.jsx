const parse = require("html-react-parser");

const CatalogueElement = ({ element }) => {
  return (
    <div className="w-full bg-white p-12">
      <h2 className="text-center text-lg">Catalogue</h2>
      <div className="py-8">
        {element.content.data ? (
          parse(element.content.data)
        ) : (
          <div className="text-center">NO CONTENT</div>
        )}
      </div>
      <div className="py-5 text-blue-500 text-center uppercase">
        {element?.settings?.dataLocation}
      </div>
      <div className="mt-4 mx-auto border-t border-solid border-gray-400">
        {Object.keys(element.content.query).map(
          (key) =>
            element.content.query[key].length > 0 && (
              <div className="flex">
                <div className="text-sm font-light">{key}: </div>
                <div className="text-sm font-semibold">{element.content.query[key]}</div>
              </div>
            )
        )}
      </div>
    </div>
  );
};

export default CatalogueElement;
