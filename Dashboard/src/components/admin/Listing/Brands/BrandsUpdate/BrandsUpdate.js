import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { updateBrand, viewBrand } from "../../../../../redux/brand/brandActions";

import { removeImage } from "../../../../../redux/image/imageActions";
import Loader from "../../../../Layout/Loader";

// tagsinput
import { WithContext as ReactTags } from "react-tag-input";

const KeyCodes = {
  comma: 188,
  enter: 13,
};
const delimiters = [KeyCodes.comma, KeyCodes.enter];
const BrandsUpdate = ({ bid, location }) => {
  // hooks
  const dispatch = useDispatch();
  const [uploadImageTrigger, setuploadImageTrigger] = useState(false);

  // global states
  const brandState = useSelector((state) => state.brandState);
  const { singleBrand, updatedBrand, loading } = brandState;

  const imageState = useSelector((state) => state.imageState);
  const { imageResponse, successResponse } = imageState;
  // states
  const [updateBody, setupdateBody] = useState({});
  const [name, setname] = useState("");
  const [poster, setposter] = useState("");
  const [description, setdescription] = useState("");
  const [brandType, setbrandType] = useState("");
  const [brandActive, setbrandActive] = useState(null);
  let [brandCategories, setbrandCategories] = useState([]);
  const [suggestions, setsuggestions] = useState([
    {
      id: "jumpers",
      text: "jumpers",
    },
    {
      id: "pants-chinos",
      text: "pants-chinos",
    },
    {
      id: "formal-shoes",
      text: "formal-shoes",
    },
    {
      id: "wallets",
      text: "wallets",
    },
    {
      id: "sweatshirts",
      text: "sweatshirts",
    },
    {
      id: "dresses",
      text: "dresses",
    },
    {
      id: "polos",
      text: "polos",
    },
    {
      id: "cardigans",
      text: "cardigans",
    },
    {
      id: "shirts",
      text: "shirts",
    },
    {
      id: "t-shirts",
      text: "t-shirts",
    },
    {
      id: "underwear-lingerie",
      text: "underwear-lingerie",
    },
    {
      id: "knitwares",
      text: "knitwares",
    },
    {
      id: "hoodies",
      text: "hoodies",
    },
    {
      id: "sunglasses",
      text: "sunglasses",
    },
    {
      id: "boots",
      text: "boots",
    },
    {
      id: "sandals",
      text: "sandals",
    },
    {
      id: "skirts",
      text: "skirts",
    },
    {
      id: "sneakers",
      text: "sneakers",
    },
    {
      id: "blazers",
      text: "blazers",
    },
    {
      id: "hair-styling",
      text: "hair-styling",
    },
    {
      id: "cosmetics",
      text: "cosmetics",
    },
    {
      id: "trackpants",
      text: "trackpants",
    },
    {
      id: "watches",
      text: "watches",
    },
    {
      id: "k-beauty",
      text: "k-beauty",
    },
    {
      id: "fragrances",
      text: "fragrances",
    },
    {
      id: "jackets",
      text: "jackets",
    },
    {
      id: "shorts",
      text: "shorts",
    },
    {
      id: "leggings",
      text: "leggings",
    },
    {
      id: "training-shoes",
      text: "training-shoes",
    },
    {
      id: "denims",
      text: "denims",
    },
    {
      id: "jeans",
      text: "jeans",
    },
    {
      id: "bags",
      text: "bags",
    },
  ]);

  const submitHandler = () => {
    setupdateBody({
      name,
      poster: poster,
      description,
      brandType,
      brandActive,
      brandCategories: brandCategories.map((brand) => brand.text),
    });
    setuploadImageTrigger(true);
  };
  function toObject(arr) {
    var aa = [];
    for (var i = 0; i < arr.length; i++) {
      aa.push({ id: arr[i], text: arr[i] });
    }
    return aa;
  }
  useEffect(() => {
    if (singleBrand?._id !== bid) {
      dispatch(viewBrand(bid));
    } else {
      console.log(singleBrand);
      setname(singleBrand.name);
      setposter(singleBrand.poster);
      setdescription(singleBrand.description);
      setbrandType(singleBrand.brandType);
      setbrandCategories(toObject(singleBrand.brandCategories));
      setbrandActive(singleBrand.isActive);
    }
    if (successResponse) {
      if (imageResponse[0]?.url.length > 0) {
        updateBody.poster = imageResponse[0].url;
      } else {
        updateBody.poster = poster;
      }
      dispatch(updateBrand(bid, updateBody));
      setTimeout(() => {
        window.location.reload();
      }, 500);
    }
  }, [singleBrand, successResponse]);

  const fileRemoveHandler = (url) => {
    var n = url.lastIndexOf("/");
    var public_id = url.substring(n + 1);
    dispatch(removeImage(public_id));
    setposter("");
  };
  const handleDelete = (i) => {
    setbrandCategories(brandCategories.filter((brand, index) => index !== i));
  };

  const handleAddition = (cat) => {
    setbrandCategories([...brandCategories, cat]);
  };

  const handleDrag = (cat, currPos, newPos) => {
    const cats = [...brandCategories];

    const newTags = cats.slice();
    newTags.splice(currPos, 1);
    newTags.splice(newPos, 0, cat);
    setbrandCategories(brandCategories);
  };

  const handleBrandUnactive = (e) => {
    if (window.confirm("are you sure ?")) {
      if (window.confirm(`All associated products with ${singleBrand.name} will be removed ?`))
        alert("feature is in progress....");
    }
  };
  return (
    <div className="bg-white p-4">
      {loading ? (
        <div className="w-full h-full relative">
          <Loader />
        </div>
      ) : (
        <form className="flex" onSubmit={(e) => submitHandler(e)}>
          <div className="w-full px-2">
            <div className="mb-2">
              <label htmlFor="" className="my-label">
                Brand Type:
              </label>
              <select
                className="btn--simple"
                value={brandType}
                onChange={(e) => setbrandType(e.target.value)}
                name="brandtype"
                id=""
              >
                <option value="" aria-readonly={true}>
                  Select Type
                </option>
                <option value="LIFESTYLE">lifestyle</option>
                <option value="LUXURY">Luxury</option>
              </select>
            </div>

            <div className="mb-2">
              <label htmlFor="" className="my-label">
                Brand Active:
              </label>
              <select
                className="btn--simple"
                value={brandActive}
                disabled
                onChange={(e) => handleBrandUnactive(e.target.value)}
                name="brandactive"
                id=""
              >
                <option value="" selected disabled aria-readonly={true}>
                  Select Option
                </option>
                <option value="true">YES</option>
                <option value="false">NO</option>
              </select>
            </div>

            <div className="mb-3">
              <label htmlFor="" className="my-label">
                Categories:
              </label>

              <ReactTags
                tags={brandCategories}
                suggestions={suggestions}
                handleDelete={handleDelete}
                handleAddition={handleAddition}
                handleDrag={handleDrag}
                delimiters={delimiters}
              />
            </div>
            <button className="btn--simple">Update</button>
          </div>
        </form>
      )}
    </div>
  );
};

export default BrandsUpdate;
