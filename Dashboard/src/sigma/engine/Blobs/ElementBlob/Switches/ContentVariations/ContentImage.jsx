import { useEffect, useState } from "react";
import FnImageUpload from "../../../../Functionality/FnImageUpload";
import reactImageSize from "react-image-size";
import { ElInput, ElSelect } from "../../../inputs";
import Accordion from "../resuables/Accordion";
import PropertiesWrapper from "../../PropertiesWrapper";
const ContentImage = ({ setcontent, content, settings, setsettings }) => {
  // local state
  const [panel, setpanel] = useState("");

  const [images, setimages] = useState(content.image?.url ? [{ url: content?.image?.url }] : []);
  const [imagesHover, setimagesHover] = useState(
    content.imageHover?.url ? [{ url: content?.imageHover?.url }] : []
  );
  const [files, setFiles] = useState([]);
  useEffect(() => {
    sendImage(images, "image");
  }, [images]);

  useEffect(() => {
    sendImage(imagesHover, "imageHover");
  }, [imagesHover]);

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

  return (
    <div>
      <Accordion panel="Image" active={panel} setpanel={setpanel}>
        <div className="mt-4">
          <>
            <h4 className="text-sm">Image</h4>
            <FnImageUpload setFiles={setFiles} setimages={setimages} images={images} />
          </>
          <div className="my-4">
            <h4 className="text-sm">Image On Hover</h4>
            <FnImageUpload setFiles={setFiles} setimages={setimagesHover} images={imagesHover} />
          </div>
          <ElInput
            label="ALT TAG"
            name="alt"
            value={content.alt}
            onChange={(e) => setcontent({ ...content, alt: e.target.value })}
          />
          <ElSelect
            onChange={(e) => setcontent({ ...content, priority: e.target.value })}
            name="Priority"
            label="Priority"
            value={content.priority}
          >
            <option value="false">FALSE</option>
            <option value="true">TRUE</option>
          </ElSelect>
          <ElInput
            label="Link"
            name="link"
            value={settings.link}
            onChange={(e) => setsettings({ ...settings, link: e.target.value })}
          />
        </div>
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
    </div>
  );
};

export default ContentImage;
