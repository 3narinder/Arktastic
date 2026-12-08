import { useEffect, useState } from "react";
import reactImageSize from "react-image-size";
import { ElInput, ElSelect } from "../../../inputs";
import FnSliderImagesUpload from "../../../../Functionality/FnSliderImagesUpload";
const ContentSlider = ({ setcontent, content, settings, setsettings }) => {
  const [images, setimages] = useState([...content.images]);
  const [files, setFiles] = useState([]);

  useEffect(() => {
    sendImage();
  }, [images]);

  const sendImage = async () => {
    let newImages = [];
    for (let i = 0; i < images.length; i++) {
      const { width, height } = await reactImageSize(images[i]?.url);
      let obj = { ...images[i], imageSettings: { width, height } };
      newImages.push(obj);
    }
    setcontent((oldState) => ({
      ...content,
      images: newImages,
    }));
  };

  const setLinks = (type, i, value) => {
    content.images[i][type] = value;
    setcontent((old) => ({ ...old, ...content }));
  };

  return (
    <div>
      <div>
        <h4 className="text-sm">Image</h4>
        <FnSliderImagesUpload setFiles={setFiles} setimages={setimages} images={images} />
      </div>
      <div className="mt-8 mb-4">
        {content.images?.map((el, i) => (
          <div className="mb-8">
            <ElInput
              label={`Link Image ${i + 1}`}
              name="link"
              value={content.images[i].link}
              onChange={(e) => setLinks("link", i, e.target.value)}
            />
            <ElSelect
              onChange={(e) => setLinks("linkTarget", i, e.target.value)}
              name="linkTarget"
              label={`Link Target Image ${i + 1}`}
              value={content.images[i].linkTarget}
            >
              <option value="same">Same Window</option>
              <option value="new">New Window</option>
            </ElSelect>
          </div>
        ))}

        <ElSelect
          onChange={(e) => setsettings({ ...settings, slidesLg: e.target.value })}
          name="slidesLg"
          label="No. of Slides Desktop"
          value={settings.slidesLg}
        >
          <option value="1">1 Slide</option>
          <option value="2">2 Slide</option>
          <option value="3">3 Slide</option>
          <option value="4">4 Slide</option>
          <option value="5">5 Slide</option>
          <option value="6">6 Slide</option>
        </ElSelect>
        <ElSelect
          onChange={(e) => setsettings({ ...settings, slidesSm: e.target.value })}
          name="slidesSm"
          label="No. of Slides Mobile"
          value={settings.slidesSm}
        >
          <option value="1">1 Slide</option>
          <option value="2">2 Slide</option>
          <option value="3">3 Slide</option>
          <option value="4">4 Slide</option>
        </ElSelect>

        <ElSelect
          onChange={(e) => setsettings({ ...settings, pagination: e.target.value })}
          name="pagination"
          label="Pagination"
          value={settings.pagination}
        >
          <option value="OFF">OFF</option>
          <option value="ON">ON</option>
        </ElSelect>

        <ElInput
          label="Admin Label"
          name="label"
          value={settings.label}
          onChange={(e) => setsettings({ ...settings, label: e.target.value })}
        />
      </div>
    </div>
  );
};

export default ContentSlider;
