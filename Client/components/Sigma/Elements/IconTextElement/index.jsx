import { IconContext } from "react-icons/ai";
import loadable from "@loadable/component";

const IconTextElement = ({ element, cssCompiler }) => {
  const CustomElement = element.settings.tag;
  // const CustomIcon = Icon[element.content.icon];

  const { css, mq } = cssCompiler;

  const Icon = loadable(() => import(`react-icons/ai/index.js`), {
    resolveComponent: (el) => el[element.content.icon],
  });

  return (
    <div className={`flex items-center justify-center ${css(mq(element.styling.div))}`}>
      {element.content.icon && (
        <div className={`flex items-center justify-center ${css(mq(element.styling.icon))}`}>
          <Icon />
        </div>
      )}

      <CustomElement className={css(mq(element.styling.main))}>
        {element.content.text}
      </CustomElement>
    </div>
  );
};

export default IconTextElement;
