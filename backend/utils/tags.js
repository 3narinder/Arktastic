exports.generateGenericTags = async (product) => {
  try {
    let tag = [];

    product.madein && tag.push(product.madein);
    product.year && tag.push(product.year);
    product.subcategory && tag.push(product.subcategory.trim());

    if (product.brandSlug == "aqua-and-rock") {
      tag.push("sustainable");
    }

    if (product.price && product.price > 0) {
      if (product.price <= 100) {
        tag.push("under 100");
      } else if (product.price <= 200 && product.price > 100) {
        tag.push("under 200");
      } else if (product.price <= 300 && product.price > 200) {
        tag.push("under 300");
      }
    }

    if (product.price && product.price > 0 && product.price < 100) {
      tag.push("Cheap");
      tag.push("Budget");
    }

    if (product.department == "TOPS" || product.department == "BOTTOMS") {
      tag.push("Fashion");
      tag.push("100%");
    }

    if (product.productType == "LUXURY") {
      tag.push("Premium");
      tag.push("Luxury");
    } else {
      tag.push("Affordable");
    }

    if (product.department.toLowerCase() == "tops") {
      tag.push("Clothing");
      tag.push("Uppers");
      tag.push("Clothes");
      tag.push("Designer");
    }

    if (product.department.toLowerCase() == "bottoms") {
      tag.push("Clothing");
      tag.push("Bottom");
      tag.push("Clothes");
    }

    if (product.department.toLowerCase() == "accessories") {
      if (product.category.toLowerCase() == "sunglasses") {
        tag.push("Glasses");
        tag.push("Goggles");
        tag.push("Specs");
      } else if (product.category.toLowerCase() == "wallets") {
        tag.push("Purse");
        tag.push("Pouch");
      }
    }

    if (product.department.toLowerCase() == "health-and-beauty") {
      tag.push("Beautiful");
      tag.push("Healthy");
      if (product.category.toLowerCase() == "k-beauty") {
        tag.push("k beauty");
        tag.push("korean");
      } else if (product.category.toLowerCase() == "fragrances") {
        tag.push("Perfumes");
        tag.push("Aromas");
        tag.push("Scent");
      }
    }

    if (product.articleAttributes) {
      if (product.articleAttributes instanceof Map) {
        if (product.articleAttributes.has("productcategory")) {
          tag.push(product.articleAttributes.get("productcategory").trim());
          tag.push(product.articleAttributes.get("productcategory").trim() + "s");
        }
        if (product.articleAttributes.has("producttype")) {
          tag.push(product.articleAttributes.get("producttype").trim());
          tag.push(product.articleAttributes.get("producttype").trim() + "s");
        }
        if (product.articleAttributes.has("strap")) {
          tag.push(product.articleAttributes.get("strap").trim());
          tag.push(product.articleAttributes.get("strap").trim() + "s");
        }
      } else {
        if ("productcategory" in product.articleAttributes) {
          tag.push(product.articleAttributes.productcategory.trim());
          tag.push(product.articleAttributes.productcategory.trim() + "s");
        }

        if ("producttype" in product.articleAttributes) {
          tag.push(product.articleAttributes.producttype.trim());
          tag.push(product.articleAttributes.producttype.trim() + "s");
        }

        if ("strap" in product.articleAttributes) {
          tag.push(product.articleAttributes.strap.trim());
          tag.push(product.articleAttributes.strap.trim() + "s");
        }
      }
    }

    if (product.department.toLowerCase() == "footwear") {
      if (
        product.category.toLowerCase() == "boots" ||
        product.category.toLowerCase() == "sneakers"
      ) {
        tag.push("Shoes");
        tag.push("Foot");
      }
    }

    product.tags = tag;
  } catch (error) {
    console.error(error);
  }
};
