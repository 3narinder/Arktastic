import { useEffect, useState } from "react";
import Accordion from "../../ElementBlob/Switches/resuables/Accordion";
import { ElInput, ElRange, ElSelect } from "../../inputs";
import FnImageUpload from "../../../Functionality/FnImageUpload";

const Design = ({ setstyling, styling, setsettings, settings }) => {
  const [panel, setpanel] = useState("");
  const [images, setimages] = useState(
    styling?.main?.background
      ? [
          {
            url: styling?.main?.background.substring(
              styling.main.background.indexOf("url(") + 4,
              styling.main.background.lastIndexOf(")")
            ),
          },
        ]
      : []
  );
  const [files, setFiles] = useState([]);

  useEffect(() => {
    sendImage();
  }, [images]);

  const sendImage = async () => {
    setstyling((prevState) => ({
      main: {
        ...styling.main,
        background: `${
          settings?.bg?.color1 && settings?.bg?.color1.length > 0
            ? `linear-gradient(to ${settings?.bg?.position}, ${settings?.bg?.color1}, ${settings?.bg?.color2}), url(${images[0]?.url}) no-repeat`
            : `url(${images[0]?.url}) no-repeat`
        }`,
      },
    }));
  };

  return (
    <div>
      <Accordion panel="Backround" active={panel} setpanel={setpanel}>
        <FnImageUpload setFiles={setFiles} setimages={setimages} images={images} />
        <ElSelect
          onChange={(e) => {
            setstyling((prevState) => ({
              main: { ...styling.main, backgroundSize: e.target.value },
            }));
          }}
          name="type"
          label="Background Size"
          value={styling?.main.backgroundSize}
        >
          <option value="cover">Cover</option>
          <option value="contain">Contain</option>
        </ElSelect>
        <ElSelect
          onChange={(e) => {
            setstyling((prevState) => ({
              main: { ...styling.main, backgroundPosition: e.target.value },
            }));
          }}
          name="type"
          label="Background Position"
          value={styling?.main?.backgroundPosition}
        >
          <option value="left">Left</option>
          <option value="top">Top</option>
          <option value="bottom">Bottom</option>
          <option value="center">Center</option>
          <option value="right">Right</option>
        </ElSelect>
        <ElSelect
          onChange={(e) => {
            setstyling((prevState) => ({
              main: { ...styling.main, backgroundAttachment: e.target.value },
            }));
          }}
          name="type"
          label="Background Attachment"
          value={styling?.main?.backgroundAttachment}
        >
          <option value="scroll">Default</option>
          <option value="fixed">Fixed</option>
        </ElSelect>
        <ElSelect
          onChange={(e) => {
            setsettings((prevState) => ({
              ...prevState,
              bg: {
                ...prevState.bg,
                position: e.target.value,
              },
            }));
          }}
          name="gradientFlow"
          label="Gradient Flow"
          value={settings?.bg?.position}
        >
          <option value="left">To Left</option>
          <option value="right">To Right</option>
          <option value="bottom">To Bottom</option>
          <option value="top">To Top</option>
        </ElSelect>

        <ElInput
          label="Gradient Color 1"
          onChange={(e) => {
            setsettings((prevState) => ({
              ...prevState,
              bg: {
                ...prevState.bg,
                color1: e.target.value,
              },
            }));
          }}
          value={settings?.bg?.color1}
          name="color1"
        />
        <ElInput
          label="Gradient Color 2"
          onChange={(e) => {
            setsettings((prevState) => ({
              ...prevState,
              bg: {
                ...prevState.bg,
                color2: e.target.value,
              },
            }));
          }}
          value={settings?.bg?.color2}
          name="color2"
        />
      </Accordion>

      <Accordion panel="Padding" active={panel} setpanel={setpanel}>
        <ElRange
          label="Padding Top"
          min="0"
          max="300"
          onReset={() =>
            setstyling((prevState) => ({
              main: { ...styling.main, paddingTop: "5px" },
            }))
          }
          onChange={(e) =>
            setstyling((prevState) => ({
              main: { ...styling.main, paddingTop: e.target.value + "px" },
            }))
          }
          value={styling?.main.paddingTop.replace("px", "")}
          name="paddingTop"
        />
        <ElRange
          label="Padding Bottom"
          min="0"
          max="300"
          onReset={() =>
            setstyling((prevState) => ({
              main: { ...styling.main, paddingBottom: "5px" },
            }))
          }
          onChange={(e) =>
            setstyling((prevState) => ({
              main: { ...styling.main, paddingBottom: e.target.value + "px" },
            }))
          }
          value={styling?.main.paddingBottom?.replace("px", "")}
          name="paddingBottom"
        />
        <ElRange
          label="Padding Left"
          min="0"
          max="150"
          onReset={() =>
            setstyling((prevState) => ({
              main: { ...styling.main, paddingLeft: "0px" },
            }))
          }
          onChange={(e) =>
            setstyling((prevState) => ({
              main: { ...styling.main, paddingLeft: e.target.value + "px" },
            }))
          }
          value={styling?.main.paddingLeft?.replace("px", "")}
          name="paddingLeft"
        />
        <ElRange
          label="Padding Right"
          min="0"
          max="150"
          onReset={() =>
            setstyling((prevState) => ({
              main: { ...styling.main, paddingRight: "0px" },
            }))
          }
          onChange={(e) =>
            setstyling((prevState) => ({
              main: { ...styling.main, paddingRight: e.target.value + "px" },
            }))
          }
          value={styling?.main.paddingRight?.replace("px", "")}
          name="paddingRight"
        />
      </Accordion>

      <Accordion panel="Margin" active={panel} setpanel={setpanel}>
        <ElRange
          label="Margin Top"
          min="0"
          max="150"
          onReset={() =>
            setstyling((prevState) => ({
              main: { ...styling.main, marginTop: "5px" },
            }))
          }
          onChange={(e) =>
            setstyling((prevState) => ({
              main: { ...styling.main, marginTop: e.target.value + "px" },
            }))
          }
          value={styling?.main.marginTop?.replace("px", "")}
          name="marginTop"
        />
        <ElRange
          label="Margin Bottom"
          min="0"
          max="150"
          onReset={() =>
            setstyling((prevState) => ({
              main: { ...styling.main, marginBottom: "5px" },
            }))
          }
          onChange={(e) =>
            setstyling((prevState) => ({
              main: { ...styling.main, marginBottom: e.target.value + "px" },
            }))
          }
          value={styling?.main.marginBottom?.replace("px", "")}
          name="marginBottom"
        />
        <ElRange
          label="Margin Left"
          min="0"
          max="150"
          onReset={() =>
            setstyling((prevState) => ({
              main: { ...styling.main, marginLeft: "0px" },
            }))
          }
          onChange={(e) =>
            setstyling((prevState) => ({
              main: { ...styling.main, marginLeft: e.target.value + "px" },
            }))
          }
          value={styling?.main.marginLeft?.replace("px", "")}
          name="marginLeft"
        />
        <ElRange
          label="Margin Right"
          min="0"
          max="150"
          onReset={() =>
            setstyling((prevState) => ({
              main: { ...styling.main, marginRight: "0px" },
            }))
          }
          onChange={(e) =>
            setstyling((prevState) => ({
              main: { ...styling.main, marginRight: e.target.value + "px" },
            }))
          }
          value={styling?.main.marginRight?.replace("px", "")}
          name="marginRight"
        />
      </Accordion>
    </div>
  );
};

export default Design;
