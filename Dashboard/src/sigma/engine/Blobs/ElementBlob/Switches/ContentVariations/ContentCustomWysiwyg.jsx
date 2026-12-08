import { useState } from "react";
import { ElInput } from "../../../inputs";

import Accordion from "../resuables/Accordion";
import SigmaRichEditor from "../../../../../../components/SigmaRichEditor";
const ContentCustomWysiwyg = ({ setcontent, content, settings, setsettings }) => {
  const [panel, setpanel] = useState("");
  return (
    <div>
      <Accordion panel="Content" active={panel} setpanel={setpanel}>
        <div className="px-2 pt-2 pb-4 bg-zinc-100">
          <h2 className="text-zinc-800 text-xs py-2">Custom Text Editor</h2>
          <div className="unset-tailwind ">
            <SigmaRichEditor isSticky setcontent={(data) => setcontent({ ...content, data })} />
          </div>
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

export default ContentCustomWysiwyg;
