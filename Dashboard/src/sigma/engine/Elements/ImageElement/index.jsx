import { css } from "@emotion/css";
import facepaint from "facepaint";

const ImageElement = ({ element }) => {
  // replace - img with Image tag

  const breakpoints = [540, 720, 1200];

  const mq = facepaint(breakpoints.map((bp) => `@media (min-width: ${bp}px)`));

  return (
    <div className={`relative overflow-hidden ${css(mq(element.styling.main))}`}>
      {element?.content?.text?.data && (
        // implement link as text implementation in website
        <div
          className={`absolute z-10 transform -translate-x-1/2 -translate-y-1/2 transition-all ${
            element.content.text.url ? "cursor-pointer" : "cursor-default"
          } ${css(mq(element.styling.text))}`}
        >
          {element.content.text.data}
        </div>
      )}

      <img
        width="100%"
        className="overflow-hidden inherit-radius"
        src={element.content?.image?.url}
        alt={element.content?.image?.alt || "IMAGE ELEMENT"}
      />
      {element.content?.imageHover?.url && (
        <img
          width="100%"
          className={`overflow-hidden inherit-radius absolute top-0 left-0 opacity-0 hover:opacity-100 el-img-hover`}
          src={element.content?.imageHover?.url}
          alt={element.content?.imageHover?.alt}
        />
      )}
    </div>
  );
};

export default ImageElement;
