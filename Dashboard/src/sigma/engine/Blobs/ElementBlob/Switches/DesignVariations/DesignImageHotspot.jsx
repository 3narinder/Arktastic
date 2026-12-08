import { useState } from "react";
import { AiOutlineDesktop, AiOutlineMobile, AiOutlineTablet } from "react-icons/ai";
import { ElColor, ElOptions, ElRange, ElSelect } from "../../../inputs";
import PropertiesWrapper from "../../PropertiesWrapper";
import Accordion from "../resuables/Accordion";
const DesignImageHotspot = ({ setstyling, styling }) => {
  const [panel, setpanel] = useState("");

  // 0 - mobile, 1 - tablet, 2 - desktop
  const [screenSize, setscreenSize] = useState("2");

  const responsiveStylingHandler = (keyField, val, mark, target = "main") => {
    let values = [...styling[target][keyField]];
    if (mark) {
      values[screenSize] = `${val}${mark}`;
    } else {
      values[screenSize] = val;
    }
    setstyling((prevState) => ({
      ...prevState,
      [target]: { ...styling[target], [keyField]: values },
    }));
  };

  const copyFrom = (source, target) => {
    Object.keys(styling[target]).forEach((key) => {
      if (Array.isArray(styling[target][key])) {
        styling[target][key][screenSize] = styling[target][key][source];
      }
    });
    setstyling((prevState) => ({
      ...prevState,
      [target]: { ...styling[target] },
    }));
  };
  console.log(styling);
  return (
    <div>
      <div className="mb-4">
        <ElOptions
          onClick={(e) => setscreenSize(e)}
          label="Responsiveness"
          value={screenSize}
          data={[
            { text: "2", icon: <AiOutlineDesktop /> },
            { text: "1", icon: <AiOutlineTablet /> },
            { text: "0", icon: <AiOutlineMobile /> },
          ]}
        />
        {screenSize != 2 && (
          <div className="flex items-center justify-between">
            <div
              className="text-xs font-semibold cursor-pointer uppercase flex items-center"
              onClick={() => copyFrom(screenSize == 0 ? 1 : 2, "main")}
            >
              <AiOutlineDesktop className="mr-1" /> Copy from{" "}
              {screenSize == 0 ? "Tablet" : "Desktop"}
            </div>
          </div>
        )}
      </div>
      <Accordion panel="General" active={panel} setpanel={setpanel}>
        <ElRange
          label="Width"
          min="0"
          max="100"
          placeholder="%"
          onReset={() => responsiveStylingHandler("width", "100", "%")}
          onChange={(e) => responsiveStylingHandler("width", e.target.value, "%")}
          value={styling.main.width[screenSize]?.replace("%", "")}
          name="width"
        />
        <ElRange
          label="Rounded"
          min="0"
          max="400"
          placeholder="px"
          step="0.5"
          onReset={() =>
            setstyling((prevState) => ({
              ...prevState,
              main: { ...styling.main, borderRadius: "0" },
            }))
          }
          onChange={(e) =>
            setstyling((prevState) => ({
              ...prevState,
              main: { ...styling.main, borderRadius: e.target.value + "px" },
            }))
          }
          value={styling?.main?.borderRadius?.replace("px", "")}
          name="borderRadius"
        />

        <ElRange
          label="Border Width"
          min="0"
          max="10"
          step="1"
          onReset={() =>
            setstyling((prevState) => ({
              ...prevState,
              main: { ...styling.main, borderWidth: "0" },
            }))
          }
          onChange={(e) =>
            setstyling((prevState) => ({
              ...prevState,
              main: { ...styling.main, borderWidth: e.target.value + "px" },
            }))
          }
          value={styling?.main?.borderWidth?.replace("px", "") || 1}
          name="BorderWidth"
        />

        <ElColor
          templates={["#454545", "#000000", "#ffffff", "transparent"]}
          label="Border Color"
          onTemplateClick={(val) =>
            setstyling((prevState) => ({
              ...prevState,
              main: { ...styling.main, borderColor: val },
            }))
          }
          onChange={(e) =>
            setstyling((prevState) => ({
              ...prevState,
              main: { ...styling.main, borderColor: e.hex },
            }))
          }
          value={styling?.main?.borderColor}
          name="borderColor"
        />

        <PropertiesWrapper type="transitions">
          <ElRange
            label="Hover - Rounded"
            min="0"
            max="200"
            step="1"
            onReset={() =>
              setstyling((prevState) => ({
                ...prevState,
                main: {
                  ...styling.main,
                  "&:hover": { ...styling.main["&:hover"], borderRadius: 1 },
                },
              }))
            }
            onChange={(e) =>
              setstyling((prevState) => ({
                ...prevState,
                main: {
                  ...styling.main,
                  "&:hover": { ...styling.main["&:hover"], borderRadius: e.target.value + "px" },
                },
              }))
            }
            value={styling?.main["&:hover"]?.borderRadius.replace("px", "") || 1}
            name="HoverBorder"
          />

          <ElColor
            templates={["#454545", "#000000", "#ffffff", "transparent"]}
            label="Hover - Border Color"
            onTemplateClick={(val) =>
              setstyling((prevState) => ({
                ...prevState,
                main: {
                  ...styling.main,
                  "&:hover": { ...styling.main["&:hover"], borderColor: val },
                },
              }))
            }
            onChange={(e) =>
              setstyling((prevState) => ({
                ...prevState,
                main: {
                  ...styling.main,
                  "&:hover": { ...styling.main["&:hover"], borderColor: e.hex },
                },
              }))
            }
            value={styling?.main?.borderColor}
            name="borderColor"
          />

          <ElRange
            label="Transition Duration"
            min="0"
            max="2"
            placeholder="s"
            step="0.1"
            onReset={() =>
              setstyling((prevState) => ({
                ...prevState,
                main: { ...styling.main, transitionDuration: "0" },
              }))
            }
            onChange={(e) =>
              setstyling((prevState) => ({
                ...prevState,
                main: { ...styling.main, transitionDuration: e.target.value + "s" },
              }))
            }
            value={styling?.main?.transitionDuration?.replace("s", "")}
            name="transitionDuration"
          />
          <ElRange
            label="Transition Delay"
            min="0"
            max="4"
            placeholder="s"
            step="0.1"
            onReset={() =>
              setstyling((prevState) => ({
                ...prevState,
                main: { ...styling.main, transitionDelay: "0" },
              }))
            }
            onChange={(e) =>
              setstyling((prevState) => ({
                ...prevState,
                main: { ...styling.main, transitionDelay: e.target.value + "s" },
              }))
            }
            value={styling?.main?.transitionDelay?.replace("s", "")}
            name="transitionDelay"
          />
        </PropertiesWrapper>

        <PropertiesWrapper type="dimensions">
          <div className="mt-4">
            <ElRange
              label="Padding Top"
              min="0"
              max="150"
              onReset={() => responsiveStylingHandler("paddingTop", "5")}
              onChange={(e) => responsiveStylingHandler("paddingTop", e.target.value, "px")}
              value={styling?.main.paddingTop[screenSize]?.replace("px", "")}
              name="paddingTop"
            />
            <ElRange
              label="Padding Bottom"
              min="0"
              max="150"
              onReset={() => responsiveStylingHandler("paddingBottom", "5")}
              onChange={(e) => responsiveStylingHandler("paddingBottom", e.target.value, "px")}
              value={styling?.main.paddingBottom[screenSize]?.replace("px", "")}
              name="paddingBottom"
            />
            <ElRange
              label="Padding Left"
              min="0"
              max="150"
              onReset={() => responsiveStylingHandler("paddingLeft", "5")}
              onChange={(e) => responsiveStylingHandler("paddingLeft", e.target.value, "px")}
              value={styling?.main.paddingLeft[screenSize]?.replace("px", "")}
              name="paddingLeft"
            />
            <ElRange
              label="Padding Right"
              min="0"
              max="150"
              onReset={() => responsiveStylingHandler("paddingRight", "5")}
              onChange={(e) => responsiveStylingHandler("paddingRight", e.target.value, "px")}
              value={styling?.main.paddingRight[screenSize]?.replace("px", "")}
              name="paddingRight"
            />
          </div>

          <div className="mt-4">
            <ElRange
              label="Margin Top"
              min="0"
              max="150"
              onReset={() => responsiveStylingHandler("marginTop", "5")}
              onChange={(e) => responsiveStylingHandler("marginTop", e.target.value, "px")}
              value={styling?.main.marginTop[screenSize]?.replace("px", "")}
              name="marginTop"
            />
            <ElRange
              label="Margin Bottom"
              min="0"
              max="150"
              onReset={() => responsiveStylingHandler("marginBottom", "5")}
              onChange={(e) => responsiveStylingHandler("marginBottom", e.target.value, "px")}
              value={styling?.main.marginBottom[screenSize]?.replace("px", "")}
              name="marginBottom"
            />
            <ElRange
              label="Margin Left"
              min="0"
              max="150"
              onReset={() => responsiveStylingHandler("marginLeft", "5")}
              onChange={(e) => responsiveStylingHandler("marginLeft", e.target.value, "px")}
              value={styling?.main.marginLeft[screenSize]?.replace("px", "")}
              name="marginLeft"
            />
            <ElRange
              label="Margin Right"
              min="0"
              max="150"
              onReset={() => responsiveStylingHandler("marginRight", "5")}
              onChange={(e) => responsiveStylingHandler("marginRight", e.target.value, "px")}
              value={styling?.main.marginRight[screenSize]?.replace("px", "")}
              name="marginRight"
            />
          </div>
        </PropertiesWrapper>
      </Accordion>

      <Accordion panel="Dot" active={panel} setpanel={setpanel}>
        <ElRange
          label="Width"
          min="4"
          max="100"
          placeholder="px"
          step="0.5"
          onReset={() =>
            setstyling((prevState) => ({
              ...prevState,
              dot: { ...styling.dot, width: "16px" },
            }))
          }
          onChange={(e) =>
            setstyling((prevState) => ({
              ...prevState,
              dot: { ...styling.dot, width: e.target.value + "px" },
            }))
          }
          value={styling?.dot.width?.replace("px", "")}
          name="Width"
        />
        <ElRange
          label="Height"
          min="4"
          max="100"
          placeholder="px"
          step="0.5"
          onReset={() =>
            setstyling((prevState) => ({
              ...prevState,
              dot: { ...styling.dot, height: "16px" },
            }))
          }
          onChange={(e) =>
            setstyling((prevState) => ({
              ...prevState,
              dot: { ...styling.dot, height: e.target.value + "px" },
            }))
          }
          value={styling?.dot.height?.replace("px", "")}
          name="Height"
        />

        <ElColor
          label="BackgroundColor"
          templates={["#454545", "#000000", "#ffffff", "transparent"]}
          onTemplateClick={(val) =>
            setstyling((prevState) => ({
              ...prevState,
              dot: { ...styling.dot, background: val },
            }))
          }
          onChange={(e) =>
            setstyling((prevState) => ({
              ...prevState,
              dot: { ...styling.dot, background: e.hex },
            }))
          }
          value={styling?.dot?.background}
          name="backgroundColor"
        />

        <ElRange
          label="Scale"
          min="0.50"
          max="1.50"
          step="0.01"
          onReset={() =>
            setstyling((prevState) => ({
              ...prevState,
              dot: { ...styling.dot, scale: 1 },
            }))
          }
          onChange={(e) =>
            setstyling((prevState) => ({
              ...prevState,
              dot: { ...styling.dot, scale: e.target.value },
            }))
          }
          value={styling?.dot?.scale || 1}
          name="Scale"
        />

        <PropertiesWrapper type="transitions">
          <ElRange
            label="Transition Duration"
            min="0.1"
            max="2"
            placeholder="s"
            step="0.1"
            onReset={() =>
              setstyling((prevState) => ({
                ...prevState,
                dot: { ...styling.dot, transitionDuration: "0" },
              }))
            }
            onChange={(e) =>
              setstyling((prevState) => ({
                ...prevState,
                dot: { ...styling.dot, transitionDuration: e.target.value + "s" },
              }))
            }
            value={styling?.dot?.transitionDuration?.replace("s", "")}
            name="transitionDuration"
          />

          <ElColor
            label="Hover - Background"
            templates={["#454545", "#000000", "#ffffff", "transparent"]}
            onTemplateClick={(val) =>
              setstyling((prevState) => ({
                ...prevState,
                dot: {
                  ...styling.dot,
                  "&:hover": { ...styling.dot["&:hover"], background: val },
                },
              }))
            }
            onChange={(e) =>
              setstyling((prevState) => ({
                ...prevState,
                dot: {
                  ...styling.dot,
                  "&:hover": { ...styling.dot["&:hover"], background: e.hex },
                },
              }))
            }
            value={styling?.dot["&:hover"]?.background}
            name="hoverColor"
          />

          <ElRange
            label="Hover - Scale"
            min="0.50"
            max="1.50"
            step="0.01"
            onReset={() =>
              setstyling((prevState) => ({
                ...prevState,
                dot: {
                  ...styling.dot,
                  "&:hover": { ...styling.dot["&:hover"], scale: 1 },
                },
              }))
            }
            onChange={(e) =>
              setstyling((prevState) => ({
                ...prevState,
                dot: {
                  ...styling.dot,
                  "&:hover": { ...styling.dot["&:hover"], scale: e.target.value },
                },
              }))
            }
            value={styling?.dot["&:hover"]?.scale || 1}
            name="HoverScale"
          />
        </PropertiesWrapper>
      </Accordion>

      <Accordion panel="Text" active={panel} setpanel={setpanel}>
        <ElRange
          label="Top"
          min="0"
          max="100"
          placeholder="%"
          step="0.5"
          onReset={() =>
            setstyling((prevState) => ({
              ...prevState,
              text: { ...styling.text, top: "90%" },
            }))
          }
          onChange={(e) =>
            setstyling((prevState) => ({
              ...prevState,
              text: { ...styling.text, top: e.target.value + "%" },
            }))
          }
          value={styling?.text.top?.replace("%", "")}
          name="Top"
        />
        <ElRange
          label="Left"
          min="0"
          max="100"
          placeholder="%"
          step="0.5"
          onReset={() =>
            setstyling((prevState) => ({
              ...prevState,
              text: { ...styling.text, left: "50%" },
            }))
          }
          onChange={(e) =>
            setstyling((prevState) => ({
              ...prevState,
              text: { ...styling.text, left: e.target.value + "%" },
            }))
          }
          value={styling?.text.left?.replace("%", "")}
          name="Left"
        />

        <ElSelect
          onChange={(e) => responsiveStylingHandler("fontWeight", e.target.value, "", "text")}
          name="fontWeight"
          label="Font Weight"
          value={styling.text.fontWeight[screenSize]}
        >
          <option value="200">Extra Light</option>
          <option value="300">Light</option>
          <option value="400">Normal</option>
          <option value="500">Medium</option>
          <option value="600">Semi Bold</option>
          <option value="700">Bold</option>
          <option value="800">Black</option>
        </ElSelect>

        <ElRange
          label="Font Size"
          min="10"
          max="100"
          onChange={(e) => responsiveStylingHandler("fontSize", e.target.value, "px", "text")}
          value={styling?.text.fontSize[screenSize]?.replace("px", "")}
          name="fontSize"
        />
        <ElRange
          label="Line Height"
          min="10"
          max="80"
          onChange={(e) => responsiveStylingHandler("lineHeight", e.target.value, "px", "text")}
          value={styling?.text.lineHeight[screenSize]?.replace("px", "")}
          name="lineHeight"
        />
        <ElRange
          label="Letter Spacing"
          min="0"
          step="0.05"
          max="5"
          onChange={(e) => responsiveStylingHandler("letterSpacing", e.target.value, "px", "text")}
          value={styling?.text.letterSpacing[screenSize]?.replace("px", "")}
          name="letterSpacing"
        />

        <ElColor
          templates={["#454545", "#000000", "#ffffff", "transparent"]}
          label="Color"
          onTemplateClick={(val) =>
            setstyling((prevState) => ({
              ...prevState,
              text: { ...styling.text, color: val },
            }))
          }
          onChange={(e) =>
            setstyling((prevState) => ({
              ...prevState,
              text: { ...styling.text, color: e.hex },
            }))
          }
          value={styling?.text?.color}
          name="color"
        />

        <ElColor
          label="BackgroundColor"
          templates={["#454545", "#000000", "#ffffff", "transparent"]}
          onTemplateClick={(val) =>
            setstyling((prevState) => ({
              ...prevState,
              text: { ...styling.text, background: val },
            }))
          }
          onChange={(e) =>
            setstyling((prevState) => ({
              ...prevState,
              text: { ...styling.text, background: e.hex },
            }))
          }
          value={styling?.text?.background}
          name="backgroundColor"
        />

        <PropertiesWrapper type="transitions">
          <ElRange
            label="Transition Duration"
            min="0.1"
            max="2"
            placeholder="s"
            step="0.1"
            onReset={() =>
              setstyling((prevState) => ({
                ...prevState,
                text: { ...styling.text, transitionDuration: "0" },
              }))
            }
            onChange={(e) =>
              setstyling((prevState) => ({
                ...prevState,
                text: { ...styling.text, transitionDuration: e.target.value + "s" },
              }))
            }
            value={styling?.text?.transitionDuration?.replace("s", "")}
            name="transitionDuration"
          />

          <ElColor
            label="Hover - Color"
            templates={["#454545", "#000000", "#ffffff", "transparent"]}
            onTemplateClick={(val) =>
              setstyling((prevState) => ({
                ...prevState,
                text: { ...styling.text, "&:hover": { ...styling.text["&:hover"], color: val } },
              }))
            }
            onChange={(e) =>
              setstyling((prevState) => ({
                ...prevState,
                text: {
                  ...styling.text,
                  "&:hover": { ...styling.text["&:hover"], color: e.hex },
                },
              }))
            }
            value={styling?.text["&:hover"]?.color}
            defaultValue={styling?.text["&:hover"]?.color}
            name="hoverColor"
          />

          <ElColor
            label="Hover - Background"
            templates={["#454545", "#000000", "#ffffff", "transparent"]}
            onTemplateClick={(val) =>
              setstyling((prevState) => ({
                ...prevState,
                text: {
                  ...styling.text,
                  "&:hover": { ...styling.text["&:hover"], background: val },
                },
              }))
            }
            onChange={(e) =>
              setstyling((prevState) => ({
                ...prevState,
                text: {
                  ...styling.text,
                  "&:hover": { ...styling.text["&:hover"], background: e.hex },
                },
              }))
            }
            value={styling?.text["&:hover"]?.background}
            name="hoverColor"
          />
        </PropertiesWrapper>

        <PropertiesWrapper type="dimensions">
          <ElRange
            label="Padding Top"
            min="0"
            max="150"
            onReset={() => responsiveStylingHandler("paddingTop", "5", "px", "text")}
            onChange={(e) => responsiveStylingHandler("paddingTop", e.target.value, "px", "text")}
            value={styling?.text.paddingTop[screenSize]?.replace("px", "")}
            name="paddingTop"
          />
          <ElRange
            label="Padding Bottom"
            min="0"
            max="150"
            onReset={() => responsiveStylingHandler("paddingBottom", "5", "px", "text")}
            onChange={(e) =>
              responsiveStylingHandler("paddingBottom", e.target.value, "px", "text")
            }
            value={styling?.text.paddingBottom[screenSize]?.replace("px", "")}
            name="paddingBottom"
          />
          <ElRange
            label="Padding Left"
            min="0"
            max="150"
            onReset={() => responsiveStylingHandler("paddingLeft", "5", "px", "text")}
            onChange={(e) => responsiveStylingHandler("paddingLeft", e.target.value, "px", "text")}
            value={styling?.text.paddingLeft[screenSize]?.replace("px", "")}
            name="paddingLeft"
          />
          <ElRange
            label="Padding Right"
            min="0"
            max="150"
            onReset={() => responsiveStylingHandler("paddingRight", "5", "px", "text")}
            onChange={(e) => responsiveStylingHandler("paddingRight", e.target.value, "px", "text")}
            value={styling?.text.paddingRight[screenSize]?.replace("px", "")}
            name="paddingRight"
          />
        </PropertiesWrapper>
      </Accordion>
    </div>
  );
};

export default DesignImageHotspot;
