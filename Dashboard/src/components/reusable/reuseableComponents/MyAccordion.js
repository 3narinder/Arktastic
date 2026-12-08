import { Disclosure } from "@headlessui/react";
import { FiChevronUp } from "react-icons/fi";

export default function MyAccordion({ data }) {
  return (
    <div className="w-full px-4">
      <div className="w-full p-2 mx-auto bg-white rounded-2xl">
        {data.map((item) => (
          <Disclosure>
            {({ open }) => (
              <>
                <Disclosure.Button className="flex justify-between  mb-4 w-full px-4 py-3 text-base font-medium text-left text-zinc-900 bg-zinc-50 rounded-lg hover:bg-zinc-200 focus:outline-none focus-visible:ring focus-visible:ring-gray-500 focus-visible:ring-opacity-75">
                  <span>{item?.title}</span>
                  <FiChevronUp
                    className={`${open ? "transform rotate-180" : ""} w-5 h-5 text-zinc-500`}
                  />
                </Disclosure.Button>
                <Disclosure.Panel className="px-4 pt-4 pb-2 text-sm text-zinc-500">
                  {item?.content}
                </Disclosure.Panel>
              </>
            )}
          </Disclosure>
        ))}
      </div>
    </div>
  );
}
