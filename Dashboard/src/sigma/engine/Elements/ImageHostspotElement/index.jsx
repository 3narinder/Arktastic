import { css } from "@emotion/css";
import facepaint from "facepaint";
import isEmpty from "lodash/isEmpty";
import { useState } from "react";
import { AiOutlineClose } from "react-icons/ai";
const ImageHotspotElement = ({ element }) => {
  const [selected, setselected] = useState({});

  const breakpoints = [540, 720, 1200];

  const mq = facepaint(breakpoints.map((bp) => `@media (min-width: ${bp}px)`));

  return (
    <>
      {!isEmpty(selected) && (
        <div
          onClick={() => setselected({})}
          className="bg-zinc-800/40 z-20 fixed top-1/2 left-1/2 transform -translate-y-1/2 -translate-x-1/2 w-full h-full"
        ></div>
      )}

      <div
        className={`fixed bg-white rounded  overflow-hidden top-1/2 left-1/2 transform -translate-y-1/2 -translate-x-1/2 z-50 transition-all shadow-lg ${
          !isEmpty(selected)
            ? "opacity-100 pointer-events-auto visible scale-100"
            : "scale-75 opacity-0 pointer-events-none invisible"
        }`}
      >
        <AiOutlineClose
          onClick={() => setselected({})}
          className="absolute top-2 right-2 cursor-pointer"
        />

        {!isEmpty(selected) &&
          (selected?.type === "Text" ? (
            <>
              <div className="text-base text-zinc-700 bg-zinc-100 py-1 text-center tracking-wider uppercase">
                {selected?.heading}
              </div>
              <div className="text-sm leading-6 px-4 py-8 text-zinc-500 tracking-wide text-center">
                {selected?.text}
              </div>
            </>
          ) : (
            <>
              <div className="flex">
                <div className="w-1/3 h-auto">
                  <img className="w-full h-auto" src={selected.image} alt={selected.heading} />
                </div>
                <div className="w-2/3 px-3">
                  <a href="#slug">
                    <div className="hover:text-blue-500 transition-all cursor-pointer mt-5 text-lg uppercase">
                      {selected.heading}
                    </div>
                  </a>
                  <div className="text-xs tracking-wider uppercase mt-2 text-zinc-400">
                    {selected.brand}
                  </div>
                  <div className="text-sm text-zinc-500 leading-7 tracking-wide my-3">
                    {selected.text.slice(0, 320)} ...
                  </div>
                  <div className="text-sm text-teal-500 tracking-wider mt-2">
                    {selected.price} AUD
                  </div>
                </div>
              </div>
            </>
          ))}
      </div>

      <div className={`relative ${css(mq(element.styling.main))}`}>
        {element.content.text.data && (
          // implement link as text implementation in website
          <div
            className={`absolute z-10 transform -translate-x-1/2 -translate-y-1/2 transition-all ${
              element.content.text.url ? "cursor-pointer" : "cursor-default"
            } ${css(mq(element.styling.text))}`}
          >
            {element.content.text.data}
          </div>
        )}

        {Object.keys(element?.content?.spots)?.map((key, i) => (
          <div
            key={i}
            style={{
              top: element?.content?.spots[key].top,
              left: element?.content?.spots[key].left,
            }}
            onClick={() => setselected(element?.content?.spots[key])}
            className={`absolute transform -translate-y-1/2 -translate-x-1/2 group cursor-pointer shadow ${css(
              mq(element.styling.dot)
            )}`}
          ></div>
        ))}

        {/* {Object.keys(element?.content?.spots)?.map((key, i) => (
        <div
          key={i}
          style={{
            top: element?.content?.spots[key].top,
            left: element?.content?.spots[key].left,
          }}
          className="absolute transform -translate-y-1/2 -translate-x-1/2 group"
        >
          <div
            className={`absolute z-10 ${
              element?.content?.spots[key].type === "Product" ? "w-80" : "w-60"
            } bottom-4 left-1/2 transform -translate-x-1/2 group-hover:opacity-100 group-hover:visible hover:opacity-100 hover:visible border border-solid shadow-lg border-slate-200 bg-white invisible opacity-0 rounded`}
          >
            <div className="absolute w-4 h-4 bg-white left-1/2 -bottom-2 rotate-45 rounded transform -translate-x-1/2"></div>

            {element?.content?.spots[key].type === "Product" ? (
              <div className="flex">
                <div className="w-1/3 h-auto">
                  <img
                    className="w-full h-auto"
                    src={element?.content?.spots[key].image}
                    alt={element?.content?.spots[key].heading}
                  />
                </div>
                <div className="w-2/3 px-2">
                  <a href="#slug">
                    <div className="hover:text-blue-500 transition-all cursor-pointer mt-1 text-sm">
                      {element?.content?.spots[key].heading}
                    </div>
                  </a>
                  <div className="text-xs text-zinc-700 my-2">
                    {element?.content?.spots[key].text}...
                  </div>
                  <div className="text-xs text-teal-500 mt-2">
                    ${element?.content?.spots[key].price}
                  </div>
                </div>
              </div>
            ) : (
              <>
                <div className="text-base bg-zinc-100 py-1 text-center">
                  {element?.content?.spots[key].heading}
                </div>
                <div className="text-xs px-2 py-5 text-center">
                  {element?.content?.spots[key].text}
                </div>
              </>
            )}
          </div>

          <div
            className={`relative z-0 shadow cursor-pointer ${css(mq(element.styling.dot))}`}
          ></div>
        </div>
      ))} */}
        <img
          width="100%"
          className="overflow-hidden inherit-radius"
          src={element.content?.image?.url}
          alt={element.content?.image?.alt || "IMAGE ELEMENT"}
        />
      </div>
    </>
  );
};

export default ImageHotspotElement;
