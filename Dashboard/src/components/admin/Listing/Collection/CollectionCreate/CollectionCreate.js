import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import reactImageSize from "react-image-size";

import { addCollection } from "../../../../../redux/collection/collectionActions";
import { SimpleInputField } from "../../../../reusable/InputField/InputField";

import Dropzone from "../../../../reusable/Dropzone/Dropzone";

const CollectionCreate = () => {
  // hooks
  const dispatch = useDispatch();

  // states
  const [name, setname] = useState("");
  const [permalink, setpermalink] = useState("");
  const [isActive, setisActive] = useState(false);

  const [images, setimages] = useState([]);
  const [files, setFiles] = useState([]);

  const [collectionType, setcollectionType] = useState("GROUP");
  const [targetLocation, settargetLocation] = useState("products");

  // GROUP TYPE
  const [posterTitle, setposterTitle] = useState("");
  const [posterDescription, setposterDescription] = useState("");

  const [settings, setsettings] = useState({ imageDimentions: "auto" });

  // PRODUCTS TYPE
  const [useSlider, setuseSlider] = useState("NO");
  const [useGrid, setuseGrid] = useState(1);

  // filters -sub
  const [productFilters, setproductFilters] = useState([]);

  const [customUrl, setcustomUrl] = useState("");

  const submitHandler = async (e) => {
    e.preventDefault();
    let Obj = {
      name,
      poster: images && images[0]?.url,
      collectionType,
      permalink: permalink?.trim().split(" ").join("-"),
      productSettings: {
        useSlider,
        useGrid,
      },
      posterSettings: {
        posterTitle,
        posterDescription,
        targetLocation,
      },
      productFilters: {
        ...productFilters,
      },
    };
    if (collectionType !== "GROUP") {
      let url = customUrl.replace(/^.*\/\/[^\/]+/, "").split("?")[0];
      if (/products|shop|tops|bottom|accessories|beauty|footwear/.test(customUrl)) {
        let search = customUrl.substring(customUrl.indexOf("?") + 1);
        let newFilters = JSON.parse(
          '{"' +
            decodeURI(search).replace(/"/g, '\\"').replace(/&/g, '","').replace(/=/g, '":"') +
            '"}'
        );
        delete newFilters["page"];
        Obj["productFilters"] = newFilters;
        Obj["posterSettings"].targetLocation = url;
      } else {
        Obj["productFilters"] = {};
        Obj["posterSettings"].targetLocation = url;
      }
    }
    if (collectionType !== "PRODUCTS") {
      if (settings.imageDimentions === "auto") {
        const { width, height } = await reactImageSize(Obj?.poster);
        Obj.posterSettings["posterDim"] = { width, height };
      }
    }
    dispatch(addCollection(Obj));
  };

  return (
    <div className="bg-white p-5 rounded">
      <form onSubmit={submitHandler} className="w-full">
        <div className="flex lg:flex-row flex-col">
          <div className="w-full lg:w-1/2 mr-1.5 mt-6">
            <SimpleInputField
              label="Name"
              placeholder="For refrence purposes only"
              value={name}
              required
              onChange={(e) => setname(e.target.value)}
            />
          </div>
          <div className="w-full lg:w-1/2 mr-1.5 mt-6">
            <div className="mb-4">
              <label htmlFor="" className="my-label">
                Collection Type:
              </label>
              <select
                className="bg-zinc-100 w-full text-xs"
                value={collectionType}
                onChange={(e) => setcollectionType(e.target.value)}
                name="collectiontype"
                required
              >
                <option value="" aria-readonly={true}>
                  Select Type
                </option>
                <option value="GROUP">Group (poster)</option>
                <option value="PRODUCTS">Products (show products)</option>
                <option value="TARGET">Target (Poster to filters)</option>
              </select>
            </div>
          </div>
        </div>

        <div className="flex lg:flex-row flex-col">
          <div className="w-full lg:w-1/2 mr-1.5 mt-6">
            <SimpleInputField
              label="Permalink (Must be unique)"
              placeholder="Ex- biggest-shoes-collection"
              value={permalink}
              required
              onChange={(e) => setpermalink(e.target.value)}
            />
          </div>
          <div className="w-full lg:w-1/2 mr-1.5 mt-6">
            <label htmlFor="" className="my-label">
              Active status
            </label>
            <select
              className="bg-zinc-100 w-full text-xs"
              value={isActive}
              onChange={(e) => setisActive(e.target.value)}
              name="isActive"
              required
            >
              <option value="" aria-readonly={true}>
                Select Status
              </option>
              <option value={true}>ACTIVE</option>
              <option value={false}>DRAFT</option>
            </select>
          </div>
        </div>
        {collectionType === "GROUP" && (
          <div className="bg-zinc-50 p-4 rounded">
            <h4 className="text-lg mb-4 mt-4">Group Settings</h4>
            <div className="flex lg:flex-row flex-col">
              <div className="w-full mr-1.5 mt-6">
                <Dropzone setFiles={setFiles} setimages={setimages} images={images} single={true} />
              </div>
            </div>

            <div className="flex lg:flex-row flex-col">
              <div className="w-full lg:w-1/2 mr-1.5 mt-6">
                <SimpleInputField
                  label="Poster Title (optional)"
                  value={posterTitle}
                  onChange={(e) => setposterTitle(e.target.value)}
                />
              </div>
              <div className="w-full lg:w-1/2 mr-1.5 mt-6">
                <SimpleInputField
                  label="Poster Description (optional)"
                  value={posterDescription}
                  onChange={(e) => setposterDescription(e.target.value)}
                />
              </div>
            </div>
          </div>
        )}
        {collectionType === "PRODUCTS" && (
          <div className="bg-zinc-50 p-4 rounded">
            <h4 className="text-lg mb-4 mt-4">Products Settings</h4>

            <div className="flex lg:flex-row flex-col">
              <div className="w-full md:w-1/2 mr-1.5 mt-6">
                <div className="mt-3">
                  <div className="shadow mb-5 rounded-lg p-2 bg-white">
                    <h4 className="text-base text-zinc-600 mb-4 mt-4">Product Filters</h4>

                    <div className="flex justify-between items-center mb-1">
                      <div className="flex-1 mr-2">
                        <SimpleInputField
                          label="url"
                          value={customUrl}
                          onChange={(e) => setcustomUrl(e.target.value)}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="w-full md:w-1/2 mr-1.5 mt-6">
                <SimpleInputField
                  label="Title (optional)"
                  value={posterTitle}
                  onChange={(e) => setposterTitle(e.target.value)}
                />
                <div className="mb-6">
                  <label htmlFor="" className="my-label">
                    Use Slider (If not selected 1 row grid will be used)
                  </label>
                  <select
                    className="bg-zinc-100 w-full text-xs"
                    value={useSlider}
                    onChange={(e) => setuseSlider(e.target.value)}
                    name="useSlider"
                    required
                  >
                    <option value="YES">YES</option>
                    <option value="NO">NO</option>
                  </select>
                </div>
                <div className="mb-6">
                  <label htmlFor="" className="my-label">
                    Use Grid
                  </label>
                  <select
                    className="bg-zinc-100 w-full text-xs"
                    value={useGrid}
                    onChange={(e) => setuseGrid(e.target.value)}
                    name="useGrid"
                    required
                  >
                    <option value="1">1</option>
                    <option value="2">2</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="flex lg:flex-row flex-col"></div>
          </div>
        )}
        {collectionType === "TARGET" && (
          <div className="bg-zinc-50 p-4 rounded">
            <h4 className="text-lg mb-4 mt-4">Target Settings</h4>
            <div className="flex lg:flex-row flex-col">
              <div className="w-full mr-1.5 mt-6">
                <Dropzone setFiles={setFiles} setimages={setimages} images={images} single={true} />
              </div>
            </div>
            <div className="flex lg:flex-row flex-col">
              <div className="w-full md:w-1/2 mr-1.5 mt-6">
                <div className="shadow mb-5 rounded-lg p-2 bg-white">
                  <h4 className="text-base text-zinc-600 mb-4 mt-4">Location or Catalogue</h4>
                  <SimpleInputField
                    onChange={(e) => setcustomUrl(e.target.value)}
                    value={customUrl}
                  />
                </div>
              </div>
              <div className="w-full md:w-1/2 mr-1.5 mt-6">
                <div className="mb-6">
                  <SimpleInputField
                    label="Poster Title (optional)"
                    value={posterTitle}
                    onChange={(e) => setposterTitle(e.target.value)}
                  />
                </div>
                <div className="mb-6">
                  <SimpleInputField
                    label="Poster Description (optional)"
                    value={posterDescription}
                    onChange={(e) => setposterDescription(e.target.value)}
                  />
                </div>
              </div>
            </div>
          </div>
        )}
        <div className="mt-6 flex justify-end items-center py-4">
          <button className="btn--primary" type="submit">
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
};

export default CollectionCreate;
