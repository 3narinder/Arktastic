import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import _ from "lodash";
import ImageUploader from "react-images-upload";

import { uploadImages } from "../../../redux/image/imageActions";

const FileUpload = ({ uploadImageTrigger, newproduct }) => {
  let [rawImages, setrawImages] = useState([]);

  const dispatch = useDispatch();
  Array.prototype.unique = function () {
    var a = this.concat();
    for (var i = 0; i < a.length; ++i) {
      for (var j = i + 1; j < a.length; ++j) {
        if (a[i] === a[j]) a.splice(j--, 1);
      }
    }

    return a;
  };
  useEffect(() => {
    if (uploadImageTrigger) {
      newproduct
        ? dispatch(uploadImages(rawImages, newproduct))
        : dispatch(uploadImages(rawImages));
    }
  }, [uploadImageTrigger]);

  const onDrop = (picture) => {
    setrawImages(rawImages.concat(picture).unique());
  };

  return (
    <ImageUploader
      className="no-shadow"
      withIcon={false}
      buttonText="Choose images"
      withPreview={true}
      onChange={onDrop}
      imgExtension={[".jpg", ".gif", ".png", ".webp"]}
      maxFileSize={5242880}
    />
  );
};

export default FileUpload;
