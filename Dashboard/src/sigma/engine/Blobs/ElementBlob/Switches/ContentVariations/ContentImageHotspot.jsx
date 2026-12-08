import { useEffect, useState } from "react";
import FnImageUpload from "../../../../Functionality/FnImageUpload";
import reactImageSize from "react-image-size";
import { ElInput, ElRange, ElSelect } from "../../../inputs";
import Accordion from "../resuables/Accordion";
import { BiLeftArrow, BiPen, BiPencil, BiPlus, BiX } from "react-icons/bi";
import axios from "axios";
import { BACK_URI } from "../../../../../../config/keys";
import PropertiesWrapper from "../../PropertiesWrapper";

const InnerPage = ({ back, active, content, setcontent }) => {
  const [permalink, setpermalink] = useState("");

  const addProductByPerma = async (val) => {
    if (permalink?.length > 5) {
      if (!permalink.includes("details")) _clear();
      let perma = permalink.split("details/")[1];

      let { data } = await axios.get(`${BACK_URI}/product/slug/${perma}`);

      if (!data) _clear();
      setcontent((prev) => ({
        ...prev,
        spots: {
          ...prev.spots,
          [active]: {
            ...prev.spots[active],
            heading: data?.name,
            text: data?.description
              ?.replace(/(<([^>]+)>)/gi, "")
              ?.split("&nbsp;")
              ?.join(""),
            image: data?.images[0]?.url,
            brand: data?.brand,
            slug: data?.slug,
            price: data?.price,
          },
        },
      }));
      _clear();
    }
  };

  let _clear = () => {
    setpermalink();
    return;
  };
  return (
    <div className="ui-child-full ui-child w-full h-full">
      {Object.keys(active).length > 0 && (
        <div className="absolute -top-4 left-0 w-full h-full bg-white ">
          <div className="py-2 bg-white flex w-full items-center justify-between">
            <div>{content?.spots[active].heading?.slice(0, 40)}</div>
            <BiX className="cursor-pointer" onClick={back} />
          </div>

          <div className="pt-4 border-t">
            <ElRange
              label="Top"
              min="25"
              max="75"
              step="0.1"
              onReset={() =>
                setcontent((prev) => ({
                  ...prev,
                  spots: {
                    ...prev.spots,
                    [active]: { ...prev.spots[active], top: "50%" },
                  },
                }))
              }
              onChange={(e) =>
                setcontent((prev) => ({
                  ...prev,
                  spots: {
                    ...prev.spots,
                    [active]: { ...prev.spots[active], top: e.target.value + "%" },
                  },
                }))
              }
              value={content?.spots[active].top?.replace("%", "")}
              name="Top"
            />

            <ElRange
              label="Left"
              min="25"
              max="75"
              step="0.1"
              onReset={() =>
                setcontent((prev) => ({
                  ...prev,
                  spots: {
                    ...prev.spots,
                    [active]: { ...prev.spots[active], left: "50%" },
                  },
                }))
              }
              onChange={(e) =>
                setcontent((prev) => ({
                  ...prev,
                  spots: {
                    ...prev.spots,
                    [active]: { ...prev.spots[active], left: e.target.value + "%" },
                  },
                }))
              }
              value={content?.spots[active].left?.replace("%", "")}
              name="Left"
            />
          </div>

          <div className="mt-2">
            <ElSelect
              onChange={(e) =>
                setcontent((prev) => ({
                  ...prev,
                  spots: {
                    ...prev.spots,
                    [active]: { ...prev.spots[active], type: e.target.value },
                  },
                }))
              }
              name="type"
              label="Type"
              value={content.spots[active].type}
            >
              <option value="Text">Text</option>
              <option value="Product">Product</option>
            </ElSelect>

            {content.spots[active].type === "Product" && (
              <PropertiesWrapper type="Product">
                <div className="my-4">
                  <ElInput
                    label="Permalink"
                    name="permalink"
                    value={permalink}
                    onChange={(e) => setpermalink(e.target.value)}
                  />
                  <button
                    onClick={addProductByPerma}
                    className="bg-sky-500 cursor-pointer w-full text-sm text-white py-2 px-5"
                  >
                    Add Via Permalink
                  </button>
                </div>
              </PropertiesWrapper>
            )}

            <div className="my-4">
              <ElInput
                label="Heading"
                name="heading"
                value={content.spots[active].heading}
                onChange={(e) =>
                  setcontent((prev) => ({
                    ...prev,
                    spots: {
                      ...prev.spots,
                      [active]: { ...prev.spots[active], heading: e.target.value },
                    },
                  }))
                }
              />
              <ElInput
                label="Text"
                name="text"
                value={content.spots[active].text}
                onChange={(e) =>
                  setcontent((prev) => ({
                    ...prev,
                    spots: {
                      ...prev.spots,
                      [active]: { ...prev.spots[active], text: e.target.value },
                    },
                  }))
                }
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const ContentImageHotspot = ({ setcontent, content, settings, setsettings }) => {
  // local state
  const [panel, setpanel] = useState("");
  const [innerPageState, setinnerPageState] = useState("");

  const [images, setimages] = useState(content.image?.url ? [{ url: content?.image?.url }] : []);

  const [files, setFiles] = useState([]);

  useEffect(() => {
    sendImage(images, "image");
  }, [images]);

  const sendImage = async (data, key) => {
    if (data.length === 0) {
      setcontent({
        ...content,
        [key]: null,
      });
    } else {
      const { width, height } = await reactImageSize(data[0]?.url);
      setcontent({
        ...content,
        [key]: {
          ...content[key],
          url: data[0].url,
          public_id: data[0].public_id,
          imageSettings: { width, height },
        },
      });
    }
  };

  const addHotspot = () => {
    // TODO: add hotspot
    // TODO: remove hotspot
    // TODO: hotspot styling
    let lastKey = Object.keys(content.spots).at(-1);
    let alpha = String(lastKey.split("0")[0]);
    lastKey = Number(lastKey.split("0")[1]);

    let key = String(lastKey + 1);
    if (key == 10) {
      alpha = "B";
      key = 1;
    } else if (key === 20) {
      alpha = "C";
      key = 1;
    }
    let top = Math.floor(Math.random() * (70 - 30 + 1)) + 30;
    let left = Math.floor(Math.random() * (70 - 30 + 1)) + 30;

    key = alpha + "0" + key;

    setcontent((prev) => ({
      ...prev,
      spots: {
        ...content.spots,
        [key]: {
          heading: `Item ${key}`,
          text: "This is sample text",
          top: `${top}%`,
          left: `${left}%`,
        },
      },
    }));
  };

  const removeKey = (key) => {
    // let tmpVal = ""

    const spots = { ...content.spots };
    delete spots[key];

    setcontent((prev) => ({
      ...prev,
      spots: spots,
    }));
  };
  return (
    <div className="relative h-full w-full">
      <Accordion panel="Image" active={panel} setpanel={setpanel}>
        <div className="mt-4">
          <>
            <h4 className="text-sm">Image</h4>
            <FnImageUpload setFiles={setFiles} setimages={setimages} images={images} />
          </>

          <ElInput
            label="ALT TAG"
            name="alt"
            value={content.alt}
            onChange={(e) => setcontent({ ...content, alt: e.target.value })}
          />
          <ElInput
            label="Link"
            name="link"
            value={settings.link}
            onChange={(e) => setsettings({ ...settings, link: e.target.value })}
          />
        </div>
      </Accordion>
      <Accordion panel="Spots" active={panel} setpanel={setpanel}>
        <div className="mb-2">
          <h4 className="font-semibold text-zinc-700 mb-2">Add / Edit Items</h4>
          <button
            onClick={addHotspot}
            className="bg-sky-500 py-2 text-white flex items-center justify-center font-semibold text-sm w-full "
          >
            <BiPlus /> Add Hotspot Point
          </button>
        </div>
        {Object.keys(content.spots).map((key) => (
          <div className="bg-white border px-2 py-2 my-1 text-sm font-medium text-zinc-700 flex items-center justify-between">
            <div>Item {key}</div>
            <div className="flex items-center">
              <BiPencil onClick={() => setinnerPageState(key)} className="cursor-pointer mr-2" />
              <BiX size={16} onClick={() => removeKey(key)} className="cursor-pointer" />
            </div>
          </div>
        ))}
      </Accordion>
      <Accordion panel="Text" active={panel} setpanel={setpanel}>
        <ElInput
          label="Text"
          name="text"
          value={content.text?.data}
          onChange={(e) =>
            setcontent({ ...content, text: { ...content.text, data: e.target.value } })
          }
        />

        <ElInput
          label="Link"
          name="text"
          value={content.text?.url}
          onChange={(e) =>
            setcontent({ ...content, text: { ...content.text, url: e.target.value } })
          }
        />
      </Accordion>

      <InnerPage
        back={() => setinnerPageState({})}
        removeKey={removeKey}
        content={content}
        setcontent={setcontent}
        // keyName={key}
        active={innerPageState}
      />
    </div>
  );
};

export default ContentImageHotspot;
