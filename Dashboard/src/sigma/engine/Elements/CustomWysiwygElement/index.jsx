import { useEffect, useState } from "react";
import SigmaRichEditor from "../../../../components/SigmaRichEditor";
import { findElement } from "../../Blobs/helpers";

const CustomWysiwygElement = ({ element, page, saveToState }) => {
  // const [content, setcontent] = useState({ ...element.content });

  // useEffect(() => {
  //   let elSelected = findElement(page, element);
  //   // save to content
  //   elSelected.content = content;
  //   console.log("EL=>", elSelected);

  //   saveToState();
  // }, [content]);
  const updateState = (data) => {
    findElement(page, element).content.data = data;
    saveToState();
  };

  return (
    <div className="unset-tailwind">
      <SigmaRichEditor content={element.content.data} setcontent={(data) => updateState(data)} />
    </div>
  );
};

export default CustomWysiwygElement;
