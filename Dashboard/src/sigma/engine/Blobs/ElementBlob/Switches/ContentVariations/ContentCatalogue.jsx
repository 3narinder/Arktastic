import { ElInput, ElSelect } from "../../../inputs";
import { CKEditor } from "@ckeditor/ckeditor5-react";
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";

const ContentCatalogue = ({ setcontent, content, settings, setsettings }) => {
  return (
    <div>
      <div className="mt-2">
        <ElInput
          label="Manual Catalog H1"
          name="catalogH1"
          value={content.catalogH1}
          onChange={(e) => setcontent({ ...content, catalogH1: e.target.value })}
        />
        <ElSelect
          label="Content Location"
          name="dataLocation"
          value={settings.dataLocation}
          onChange={(e) => setsettings({ ...settings, dataLocation: e.target.value })}
        >
          <option selected disabled value="">
            Select Location
          </option>
          <option value="top">Top</option>
          <option value="bottom">bottom</option>
        </ElSelect>
      </div>
      <div className="mt-2">
        <label htmlFor="" className="my-label">
          Content
        </label>
        <div className="unset-tailwind">
          <CKEditor
            editor={ClassicEditor}
            data={content.data}
            config={{
              toolbar: [
                "heading",
                "|",
                "fontfamily",
                "fontsize",
                "|",
                "alignment",
                "|",
                "fontColor",
                "fontBackgroundColor",
                "|",
                "bold",
                "italic",
                "strikethrough",
                "underline",
                "subscript",
                "superscript",
                "|",
                "link",
                "|",
                "outdent",
                "indent",
                "|",
                "bulletedList",
                "numberedList",
                "todoList",
                "|",
                "code",
                "codeBlock",
                "|",
                "insertTable",
                "|",
                "uploadImage",
                "blockQuote",
                "|",
                "undo",
                "redo",
              ],
            }}
            onReady={(editor) => {
              // You can store the "editor" and use when it is needed.
            }}
            onChange={(event, editor) => {
              const data = editor.getData();
              setcontent({ ...content, data });
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default ContentCatalogue;
