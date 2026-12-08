import { useState } from "react";
import { ElInput } from "../../../inputs";
import { CKEditor } from "@ckeditor/ckeditor5-react";
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";

import Accordion from "../resuables/Accordion";
const ContentWysiwyg = ({ setcontent, content, settings, setsettings }) => {
  const [panel, setpanel] = useState("");
  return (
    <div>
      <Accordion panel="Content" active={panel} setpanel={setpanel}>
        <div className="unset-tailwind">
          <CKEditor
            editor={ClassicEditor}
            data={content.data}
            config={{
              toolbar: [
                // "heading",
                // "|",
                // "bold",
                // "italic",
                // "link",
                // "undo",
                // "redo",
                // "-",
                // "bulletedList",
                // "numberedList",
                // "blockQuote",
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
        <div className="mt-2">
          <ElInput
            label="Admin Label"
            name="label"
            value={settings.label}
            onChange={(e) => setsettings({ ...settings, label: e.target.value })}
          />
        </div>
      </Accordion>
    </div>
  );
};

export default ContentWysiwyg;
