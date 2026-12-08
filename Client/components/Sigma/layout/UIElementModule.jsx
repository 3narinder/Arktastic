import ImageElement from "../Elements/ImageElement";
import TextElement from "../Elements/TextElement";
import ButtonElement from "../Elements/ButtonElement";
import ProductElement from "../Elements/ProductElement";
import SliderElement from "../Elements/SliderElement";
import CatalogueElement from "../Elements/CatalogueElement";
import WysiwygElement from "../Elements/WysiwygElement";
import ImageHotspotElement from "../Elements/ImageHostspotElement";
import IconTextElement from "../Elements/IconTextElement";
import SeperatorElement from "../Elements/SeperatorElement";
import UIColModule from "./UIColModule";

const UIInnerRow = ({ element, page, cssCompiler }) => {
  return (
    <div className="relative">
      <div className={`flex justify-between ${element.settings.type}`}>
        {element?.columns?.map((col) => (
          <UIColModule key={col.id} data={{ col }} page={page}>
            {col.elements?.map((innerEl, i) => (
              <UIElementModule
                cssCompiler={cssCompiler}
                data={{ element: innerEl }}
                page={page}
                key={innerEl.id}
                index={i}
              />
            ))}
          </UIColModule>
        ))}
      </div>
    </div>
  );
};

const UIElementModule = ({ data, page, cssCompiler }) => {
  let { element } = data;
  let { element: elementType } = element;

  return (
    <>
      {elementType === "Image" ? (
        <ImageElement cssCompiler={cssCompiler} element={element} />
      ) : elementType === "Product" ? (
        <ProductElement element={element} />
      ) : elementType === "Button" ? (
        <ButtonElement cssCompiler={cssCompiler} element={element} />
      ) : elementType === "Slider" ? (
        <SliderElement element={element} />
      ) : elementType === "Catalogue" ? (
        <CatalogueElement page={page} element={element} />
      ) : elementType === "Wysiwyg" ? (
        <WysiwygElement cssCompiler={cssCompiler} page={page} element={element} />
      ) : elementType === "CustomWysiwyg" ? (
        <WysiwygElement cssCompiler={cssCompiler} page={page} element={element} />
      ) : elementType === "Text" ? (
        <TextElement cssCompiler={cssCompiler} element={element} />
      ) : elementType === "ImageHotspot" ? (
        <ImageHotspotElement cssCompiler={cssCompiler} element={element} />
      ) : elementType === "IconText" ? (
        <IconTextElement cssCompiler={cssCompiler} element={element} />
      ) : elementType === "Seperator" ? (
        <SeperatorElement cssCompiler={cssCompiler} element={element} />
      ) : (
        <UIInnerRow element={element} page={page} cssCompiler={cssCompiler} />
      )}
    </>
  );
};

export default UIElementModule;
