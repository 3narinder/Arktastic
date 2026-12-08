import Link from "next/link";

const ButtonElement = ({ element, cssCompiler }) => {
  const { css, mq } = cssCompiler;

  return (
    <div className={css(mq(element.styling.div))}>
      <Link
        href={element.settings.link ? element.settings.link : "#!"}
        passHref
        as={element.settings.link ? element.settings.link : "#!"}
      >
        <button style={{ ...element.styling.main }}>{element.content.button}</button>
      </Link>
    </div>
  );
};

export default ButtonElement;
