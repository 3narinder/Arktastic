import Image from "next/future/image";
import Link from "next/link";

const ImageElement = ({ element, cssCompiler }) => {
  const { css, mq } = cssCompiler;
  return (
    <div
      className={`image-container overflow-hidden relative ${
        element.settings?.link?.length > 0 ? "cursor-pointer" : ""
      }  ${css(mq(element.styling.main))}`}
    >
      {element?.content?.text?.data &&
        // implement link as text implementation in website
        (element.content?.text?.url?.length > 0 ? (
          <Link href={`/${element.content?.text?.url}`} passHref prefetch={false}>
            <div
              className={`absolute z-10 transform -translate-x-1/2 -translate-y-1/2 transition-all ${
                element.content.text.url ? "cursor-pointer" : "cursor-default"
              } ${css(mq(element.styling.text))}`}
            >
              {element.content.text.data}
            </div>
          </Link>
        ) : (
          <div
            className={`absolute z-10 transform -translate-x-1/2 -translate-y-1/2 transition-all ${
              element.content.text.url ? "cursor-pointer" : "cursor-default"
            } ${css(mq(element.styling.text))}`}
          >
            {element.content.text.data}
          </div>
        ))}

      {element.settings?.link?.length > 0 && element.settings?.link.startsWith("details") ? (
        <a className="relative" href={`/${element.settings.link}`}>
          <Image
            quality={90}
            className="overflow-hidden inherit-radius w-full h-auto"
            width={
              element.content.imageSettings?.width || element.content?.image?.imageSettings?.width
            }
            priority={Boolean(element?.content?.priority) || false}
            height={
              element.content.imageSettings?.height || element.content?.image?.imageSettings?.height
            }
            src={element.content?.image?.url}
            alt={element.content?.alt}
          />
        </a>
      ) : (
        <Link
          href={element.settings?.link?.length > 0 ? `/${element.settings.link}` : "#!"}
          as={element.settings?.link?.length > 0 ? `/${element.settings.link}` : "#!"}
          passHref
          prefetch={false}
        >
          <a className="relative" href="">
            <Image
              quality={90}
              className="overflow-hidden inherit-radius w-full h-auto"
              width={
                element.content.imageSettings?.width || element.content?.image?.imageSettings?.width
              }
              priority={Boolean(element?.content?.priority) || false}
              height={
                element.content.imageSettings?.height ||
                element.content?.image?.imageSettings?.height
              }
              src={element.content?.image?.url}
              alt={element.content?.alt}
            />
          </a>
        </Link>
      )}
      {element.content?.imageHover?.url && (
        <Image
          quality={90}
          width={
            element.content.imageSettings?.width || element.content?.image?.imageSettings?.width
          }
          height={
            element.content.imageSettings?.height || element.content?.image?.imageSettings?.height
          }
          priority={Boolean(element?.content?.priority) || false}
          className={`overflow-hidden inherit-radius absolute top-0 left-0 opacity-0 hover:opacity-100 el-img-hover`}
          src={element.content?.imageHover?.url}
          alt={element.content?.imageHover?.alt}
        />
      )}
    </div>
  );
};

export default ImageElement;
