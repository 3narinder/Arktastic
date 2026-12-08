import { lazy, Suspense, useState, useEffect } from "react";

const ContentText = lazy(() => import("./ContentVariations/ContentText"));
const ContentImage = lazy(() => import("./ContentVariations/ContentImage"));
const ContentProduct = lazy(() => import("./ContentVariations/ContentProduct"));
const ContentButton = lazy(() => import("./ContentVariations/ContentButton"));
const ContentSlider = lazy(() => import("./ContentVariations/ContentSlider"));
const ContentCatalogue = lazy(() => import("./ContentVariations/ContentCatalogue"));
const ContentWysiwyg = lazy(() => import("./ContentVariations/ContentWysiwyg"));
const ContentImageHotspot = lazy(() => import("./ContentVariations/ContentImageHotspot"));
const ContentSeperator = lazy(() => import("./ContentVariations/ContentSeperator"));
const ContentCustomWysiwyg = lazy(() => import("./ContentVariations/ContentCustomWysiwyg"));
const ContentIconText = lazy(() => import("./ContentVariations/ContentIconText"));

const Content = (props) => {
  const { elementType } = props;
  const [content, setcontent] = useState({ ...props.content });

  useEffect(() => {
    props.setcontent({ ...props.content, ...content });
  }, [content]);

  return (
    <Suspense fallback={<div>Loading</div>}>
      {elementType === "Image" ? (
        <ContentImage {...props} />
      ) : elementType === "Text" ? (
        <ContentText {...props} />
      ) : elementType === "ImageHotspot" ? (
        <ContentImageHotspot
          setcontent={setcontent}
          content={content}
          setsettings={props.setsettings}
          settings={props.settings}
        />
      ) : elementType === "Product" ? (
        <ContentProduct {...props} />
      ) : elementType === "Slider" ? (
        <ContentSlider {...props} />
      ) : elementType === "Catalogue" ? (
        <ContentCatalogue {...props} />
      ) : elementType === "Button" ? (
        <ContentButton {...props} />
      ) : elementType === "Wysiwyg" ? (
        <ContentWysiwyg {...props} />
      ) : elementType === "CustomWysiwyg" ? (
        <ContentCustomWysiwyg {...props} />
      ) : elementType === "IconText" ? (
        <ContentIconText {...props} />
      ) : elementType === "Seperator" ? (
        <ContentSeperator {...props} />
      ) : null}
    </Suspense>
  );
};

export default Content;
