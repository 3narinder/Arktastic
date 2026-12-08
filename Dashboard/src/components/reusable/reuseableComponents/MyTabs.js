import { Tab } from "@headlessui/react";

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

export default function MyTabs({ headings, data }) {
  return (
    <Tab.Group>
      <div className="w-full max-w-max pb-2 px-2 sm:px-0">
        <Tab.List className="flex p-1 space-x-1 rounded-xl">
          {headings.map((heading) => (
            <Tab
              key={heading}
              className={({ selected }) =>
                classNames(
                  "w-full py-2.5 px-8 text-sm leading-5 whitespace-nowrap font-medium text-zinc-600 rounded",
                  "focus:outline-none",
                  selected ? "bg-zinc-50" : "bg-white"
                )
              }
            >
              {heading}
            </Tab>
          ))}
        </Tab.List>
      </div>

      <hr />
      <Tab.Panels className="mt-2 w-full">
        {Object.values(data)?.map((content, idx) => (
          <Tab.Panel
            key={idx}
            className={classNames("bg-white rounded-xl p-4", "focus:outline-none ")}
          >
            {content}
          </Tab.Panel>
        ))}
      </Tab.Panels>
    </Tab.Group>
  );
}
