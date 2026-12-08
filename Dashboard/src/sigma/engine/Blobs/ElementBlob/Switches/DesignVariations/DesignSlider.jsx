import { useState } from "react";
import {
  AiOutlineAlignCenter,
  AiOutlineAlignLeft,
  AiOutlineAlignRight,
  AiOutlineLine,
} from "react-icons/ai";
import { BiStrikethrough, BiUnderline } from "react-icons/bi";
import { ElColor, ElOptions, ElRange, ElSelect } from "../../../inputs";
import Accordion from "../resuables/Accordion";
const DesignSlider = ({ setstyling, styling }) => {
  const [panel, setpanel] = useState("");
  return (
    <div>
      <Accordion panel="Parent Padding" active={panel} setpanel={setpanel}>
        <ElRange
          label="Padding Top"
          min="0"
          max="150"
          onReset={() =>
            setstyling((prevState) => ({
              ...prevState,
              div: { ...styling.div, paddingTop: "0px" },
            }))
          }
          onChange={(e) =>
            setstyling((prevState) => ({
              ...prevState,
              div: { ...styling.div, paddingTop: e.target.value + "px" },
            }))
          }
          value={styling?.div.paddingTop?.replace("px", "")}
          name="paddingTop"
        />
        <ElRange
          label="Padding Bottom"
          min="0"
          max="150"
          onReset={() =>
            setstyling((prevState) => ({
              ...prevState,
              div: { ...styling.div, paddingBottom: "0px" },
            }))
          }
          onChange={(e) =>
            setstyling((prevState) => ({
              ...prevState,
              div: { ...styling.div, paddingBottom: e.target.value + "px" },
            }))
          }
          value={styling?.div.paddingBottom?.replace("px", "")}
          name="paddingBottom"
        />
        <ElRange
          label="Padding Left"
          min="0"
          max="150"
          onReset={() =>
            setstyling((prevState) => ({
              ...prevState,
              div: { ...styling.div, paddingLeft: "0px" },
            }))
          }
          onChange={(e) =>
            setstyling((prevState) => ({
              ...prevState,
              div: { ...styling.div, paddingLeft: e.target.value + "px" },
            }))
          }
          value={styling?.div.paddingLeft?.replace("px", "")}
          name="paddingLeft"
        />
        <ElRange
          label="Padding Right"
          min="0"
          max="150"
          onReset={() =>
            setstyling((prevState) => ({
              ...prevState,
              div: { ...styling.div, paddingRight: "0px" },
            }))
          }
          onChange={(e) =>
            setstyling((prevState) => ({
              ...prevState,
              div: { ...styling.div, paddingRight: e.target.value + "px" },
            }))
          }
          value={styling?.div.paddingRight?.replace("px", "")}
          name="paddingRight"
        />
      </Accordion>

      <Accordion panel="Arrows" active={panel} setpanel={setpanel}>
        <ElRange
          label="Padding Top"
          min="0"
          max="150"
          onReset={() =>
            setstyling((prevState) => ({
              ...prevState,
              arrows: { ...styling.arrows, paddingTop: "5px" },
            }))
          }
          onChange={(e) =>
            setstyling((prevState) => ({
              ...prevState,
              arrows: { ...styling.arrows, paddingTop: e.target.value + "px" },
            }))
          }
          value={styling?.arrows.paddingTop?.replace("px", "")}
          name="paddingTop"
        />
        <ElRange
          label="Padding Bottom"
          min="0"
          max="150"
          onReset={() =>
            setstyling((prevState) => ({
              ...prevState,
              arrows: { ...styling.arrows, paddingBottom: "5px" },
            }))
          }
          onChange={(e) =>
            setstyling((prevState) => ({
              ...prevState,
              arrows: { ...styling.arrows, paddingBottom: e.target.value + "px" },
            }))
          }
          value={styling?.arrows.paddingBottom?.replace("px", "")}
          name="paddingBottom"
        />
        <ElRange
          label="Padding Left"
          min="0"
          max="150"
          onReset={() =>
            setstyling((prevState) => ({
              ...prevState,
              arrows: { ...styling.arrows, paddingLeft: "5px" },
            }))
          }
          onChange={(e) =>
            setstyling((prevState) => ({
              ...prevState,
              arrows: { ...styling.arrows, paddingLeft: e.target.value + "px" },
            }))
          }
          value={styling?.arrows.paddingLeft?.replace("px", "")}
          name="paddingLeft"
        />
        <ElRange
          label="Padding Right"
          min="0"
          max="150"
          onReset={() =>
            setstyling((prevState) => ({
              ...prevState,
              arrows: { ...styling.arrows, paddingRight: "5px" },
            }))
          }
          onChange={(e) =>
            setstyling((prevState) => ({
              ...prevState,
              arrows: { ...styling.arrows, paddingRight: e.target.value + "px" },
            }))
          }
          value={styling?.arrows.paddingRight?.replace("px", "")}
          name="paddingRight"
        />
        <ElRange
          label="Arrows Top Postion"
          min="0"
          max="150"
          placeholder="%"
          onReset={() =>
            setstyling((prevState) => ({
              ...prevState,
              arrowsContainer: { ...styling.arrowsContainer, top: "50%" },
            }))
          }
          onChange={(e) =>
            setstyling((prevState) => ({
              ...prevState,
              arrowsContainer: { ...styling.arrowsContainer, top: e.target.value + "%" },
            }))
          }
          value={styling?.arrowsContainer.top?.replace("%", "")}
          name="top"
        />
        <ElRange
          label="Arrows Left Postion"
          min="0"
          max="100"
          onReset={() =>
            setstyling((prevState) => ({
              ...prevState,
              arrows: { ...styling.arrows, marginLeft: "0px" },
            }))
          }
          onChange={(e) =>
            setstyling((prevState) => ({
              ...prevState,
              arrows: { ...styling.arrows, marginLeft: e.target.value + "px" },
            }))
          }
          value={styling?.arrows.marginLeft?.replace("px", "")}
          name="marginLeft"
        />
        <ElRange
          label="Arrows Right Postion"
          min="0"
          max="100"
          onReset={() =>
            setstyling((prevState) => ({
              ...prevState,
              arrows: { ...styling.arrows, marginRight: "0px" },
            }))
          }
          onChange={(e) =>
            setstyling((prevState) => ({
              ...prevState,
              arrows: { ...styling.arrows, marginRight: e.target.value + "px" },
            }))
          }
          value={styling?.arrows.marginRight?.replace("px", "")}
          name="top"
        />

        <ElColor
          label="Arrows Background"
          onChange={(e) =>
            setstyling((prevState) => ({
              ...prevState,
              arrows: { ...styling.arrows, background: e.hex },
            }))
          }
          value={styling?.arrows.background}
          defaultValue={styling?.arrows.background}
          name="backround"
        />
      </Accordion>
    </div>
  );
};

export default DesignSlider;
