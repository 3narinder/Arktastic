import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  updateCollection,
  viewCollection,
} from "../../../../../redux/collection/collectionActions";
import reactImageSize from "react-image-size";

import { removeImage } from "../../../../../redux/image/imageActions";
import { SimpleInputField } from "../../../../reusable/InputField/InputField";
import Loader from "../../../../Layout/Loader";

import Dropzone from "../../../../reusable/Dropzone/Dropzone";

const CollectionUpdate = ({ cid }) => {
  // hooks
  const dispatch = useDispatch();

  const collectionState = useSelector((state) => state.collectionState);
  const { updated, collection, loading } = collectionState;

  // states
  const [name, setname] = useState("");
  const [poster, setposter] = useState("");
  const [permalink, setpermalink] = useState("");
  const [isActive, setisActive] = useState(false);

  const [images, setimages] = useState([]);
  const [files, setFiles] = useState([]);

  const [collectionType, setcollectionType] = useState("GROUP");

  // GROUP TYPE
  const [posterTitle, setposterTitle] = useState("");
  const [posterDescription, setposterDescription] = useState("");

  const [settings, setsettings] = useState({ imageDimentions: "auto" });
  // PRODUCTS TYPE
  const [useSlider, setuseSlider] = useState("");
  const [useGrid, setuseGrid] = useState();

  const [productFilters, setproductFilters] = useState([]);

  // HERE
  const [attrKey, setattrKey] = useState("");
  const [attrValue, setattrValue] = useState("");

  const [customUrl, setcustomUrl] = useState("");

  const submitHandler = async (e) => {
    e.preventDefault();
    if (collectionType === "GROUP") {
      setproductFilters([]);
    } else {
      setposterTitle("");
      setposterDescription("");
    }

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
      },
      productFilters: {
        ...productFilters,
      },
    };

    if (collectionType !== "GROUP") {
      let url = customUrl.replace(/^.*\/\/[^\/]+/, "").split("?")[0];
      if (
        /products|shop|tops|bottoms|accessories|beauty|footwear|ethnic-wear|suiting/.test(customUrl)
      ) {
        let search = customUrl.substring(customUrl.indexOf("?") + 1);

        let newFilters;
        if (customUrl.includes("?")) {
          newFilters = JSON.parse(
            '{"' +
              decodeURI(search).replace(/"/g, '\\"').replace(/&/g, '","').replace(/=/g, '":"') +
              '"}'
          );
          delete newFilters["page"];
          Obj["productFilters"] = newFilters;
        }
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
    dispatch(updateCollection(cid, Obj));
  };

  useEffect(() => {
    if (collection?._id !== cid) {
      dispatch(viewCollection(cid));
    } else {
      setname(collection?.name);
      setimages([{ url: collection?.poster }]);
      setpermalink(collection?.permalink);
      setcollectionType(collection?.collectionType);
      setuseSlider(collection.productSettings?.useSlider);
      setuseGrid(collection.productSettings?.useGrid);
      setposterTitle(collection.posterSettings?.posterTitle);
      setposterDescription(collection.posterSettings?.posterDescription);
      setproductFilters(collection?.productFilters || []);
      setcustomUrl(collection.posterSettings?.targetLocation);
    }
  }, [cid, collection]);

  const fileRemoveHandler = (url) => {
    var n = url.lastIndexOf("/");
    var public_id = url.substring(n + 1);
    dispatch(removeImage(public_id));
    setposter("");
  };

  return (
    <div className="bg-white p-4">
      {loading ? (
        <div className="w-full h-full relative">
          <Loader />
        </div>
      ) : (
        <form onSubmit={submitHandler}>
          <div className="flex lg:flex-row flex-col">
            <div className="w-full lg:w-1/2 mr-1.5 mt-6">
              <SimpleInputField
                label="Name"
                placeholder="For refrence purposes only"
                value={name}
                required
                onChange={(e) => setname(e.target.value)}
              />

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

              <SimpleInputField
                label="Permalink"
                placeholder="Ex- biggest-shoes-collection"
                value={permalink}
                required
                onChange={(e) => setpermalink(e.target.value)}
              />

              <div className="mb-4">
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
              <button className="btn--primary" type="submit">
                Update
              </button>
            </div>
            <div className="w-full lg:w-1/2 ml-1.5">
              <h5 className="text-center text-zinc-900 text-xs">Collection options</h5>
              {collectionType === "GROUP" ? (
                <div className="mt-2 mb-4">
                  {poster && (
                    <div className="h-24 text-center w-auto mx-auto">
                      <img className="h-24 mx-auto w-auto" src={poster} />
                    </div>
                  )}
                  <Dropzone
                    setFiles={setFiles}
                    setimages={setimages}
                    images={images}
                    single={true}
                  />

                  <SimpleInputField
                    label="Poster Title (optional)"
                    value={posterTitle}
                    onChange={(e) => setposterTitle(e.target.value)}
                  />
                  <SimpleInputField
                    label="Poster Description (optional)"
                    value={posterDescription}
                    onChange={(e) => setposterDescription(e.target.value)}
                  />
                </div>
              ) : collectionType === "PRODUCTS" ? (
                <div className="mt-2 mb-4">
                  <div className="mt-3">
                    <div className="shadow mb-5 rounded-lg p-2 bg-white">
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
                  <div className="mb-6 mt-2">
                    <SimpleInputField
                      label="Title (optional)"
                      value={posterTitle}
                      onChange={(e) => setposterTitle(e.target.value)}
                    />
                  </div>
                  <hr />
                  <div className="mb-4 pt-4">
                    <h4 className="text-zinc-500 text-xs uppercase mb-2">Settings</h4>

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
                  <div className="mb-4">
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
              ) : (
                <div className="mt-2 mb-4">
                  <Dropzone
                    setFiles={setFiles}
                    setimages={setimages}
                    images={images}
                    single={true}
                  />

                  <SimpleInputField
                    label="Poster Title (optional)"
                    value={posterTitle}
                    onChange={(e) => setposterTitle(e.target.value)}
                  />
                  <SimpleInputField
                    label="Poster Description (optional)"
                    value={posterDescription}
                    onChange={(e) => setposterDescription(e.target.value)}
                  />
                  <hr />
                  <div className="mt-3">
                    <div className="shadow mb-5 rounded-lg p-2 bg-white">
                      <SimpleInputField
                        label="Target Locaton"
                        onChange={(e) => setcustomUrl(e.target.value)}
                        value={customUrl}
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </form>
      )}
    </div>
  );
};

export default CollectionUpdate;
