import { Fragment, useState } from "react";
import { Combobox, Transition } from "@headlessui/react";
import { HiCheck, HiSelector } from "react-icons/hi";

export default function MyAutoComplete({ data, nameField, setvalue, placeholder, label }) {
  const [selected, setSelected] = useState({});
  const [query, setQuery] = useState("");

  const filtered =
    query === ""
      ? data
      : data?.filter((item) =>
          item[nameField ? nameField : "name"]
            .toLowerCase()
            .replace(/\s+/g, "")
            .includes(query.toLowerCase().replace(/\s+/g, ""))
        );

  return (
    <div className="w-full mb-4">
      <label className="my-label">{label}</label>
      <Combobox
        value={selected}
        onChange={(e) => {
          setSelected(e);
          setvalue(e);
        }}
      >
        <div className="relative mt-1">
          <div className="relative w-full text-left bg-white rounded border cursor-default focus:outline-none focus-visible:ring-2 focus-visible:ring-opacity-75 focus-visible:ring-white focus-visible:ring-offset-teal-300 focus-visible:ring-offset-2 sm:text-sm text-xs overflow-hidden">
            <Combobox.Input
              placeholder={placeholder}
              className="w-full border-none focus:ring-0 py-3 pl-3 pr-10 text-xs leading-5 text-zinc-900"
              displayValue={(item) => item[nameField ? nameField : "name"]}
              onChange={(event) => setQuery(event.target.value)}
              autoComplete="off"
            />
            <Combobox.Button className="absolute inset-y-0 right-0 flex items-center pr-2">
              <HiSelector className="w-5 h-5 text-zinc-400" aria-hidden="true" />
            </Combobox.Button>
          </div>
          <Transition
            as={Fragment}
            leave="transition ease-in duration-100"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
            afterLeave={() => setQuery("")}
          >
            <Combobox.Options className="absolute z-20 w-full py-1 mt-1 overflow-auto text-base bg-white rounded-md shadow-lg max-h-60 ring-1 ring-black ring-opacity-5 focus:outline-none sm:text-sm">
              {filtered?.length === 0 && query !== "" ? (
                <div className="cursor-default select-none relative py-2 px-4 text-zinc-700">
                  Nothing found.
                </div>
              ) : (
                filtered?.map((item) => (
                  <Combobox.Option
                    key={item.id}
                    className={({ active }) =>
                      `cursor-default select-none relative py-2 pl-10 pr-4 ${
                        active ? "text-white bg-teal-600" : "text-zinc-900"
                      }`
                    }
                    value={item}
                  >
                    {({ selected, active }) => (
                      <>
                        <span
                          className={`block truncate ${selected ? "font-medium" : "font-normal"}`}
                        >
                          {item[nameField ? nameField : "name"]}
                        </span>
                        {selected ? (
                          <span
                            className={`absolute inset-y-0 left-0 flex items-center pl-3 ${
                              active ? "text-white" : "text-teal-600"
                            }`}
                          >
                            <HiCheck className="w-5 h-5" aria-hidden="true" />
                          </span>
                        ) : null}
                      </>
                    )}
                  </Combobox.Option>
                ))
              )}
            </Combobox.Options>
          </Transition>
        </div>
      </Combobox>
    </div>
  );
}
