const CatalogHead = ({ element, count }) => {
  const generateCatalogH1 = () => {
    let out = "";
    let { query } = element.content;
    if (query.brandSlug) {
      out += " " + query.brandSlug;
    }
    if (query.subcategory) {
      out += " " + query.subcategory.split("-").join(" ");
    }
    if (!query.subcategory && query.category) {
      out += " " + query.category.split("-").join(" ");
    }
    if (query.gender) {
      out += " for " + query.gender;
    }
    return out;
  };
  return (
    <div className="text-left">
      <h1 className="capitalize md:text-lg  text-sm">
        {element.content?.catalogH1?.length > 5 ? element.content?.catalogH1 : generateCatalogH1()}
      </h1>
      <div className="text-zinc-500 md:text-sm text-xs">{count} Products Found</div>
    </div>
  );
};

export default CatalogHead;
