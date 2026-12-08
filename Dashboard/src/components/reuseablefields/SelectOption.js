import { Fragment, useState, useEffect } from "react";
import { Listbox, Transition } from "@headlessui/react";
// import { CheckIcon, SelectorIcon } from '@heroicons/react/solid'
import { MdDone, MdArrowDropDown } from "react-icons/md";

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

const SelectOption = ({ label, data, options, defaultValue, disabled, selected, setSelected }) => {
  useEffect(() => {
    defaultValue && setSelected(defaultValue);
  }, [defaultValue]);
  return (
    <div className="w-56 ml-2">
      <Listbox value={selected} onChange={setSelected} disabled={disabled}>
        {({ open }) => (
          <>
            <Listbox.Label className="block text-sm font-medium text-zinc-700">
              {label} {disabled && <span className="text-xs text-red-400">(Read only)</span>}
            </Listbox.Label>
            <div className="mt-1 relative">
              <Listbox.Button className="relative w-full bg-white border border-gray-300 rounded-md shadow-sm pl-3 pr-10 py-2 text-left cursor-default focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
                <span className="flex items-center">
                  {options?.image && (
                    <img
                      src={selected?.imageUrl}
                      alt=""
                      className="flex-shrink-0 h-6 w-6 rounded-full"
                    />
                  )}
                  <span className="ml-3 block truncate">
                    {options?.type === "object" ? selected.name : selected}
                  </span>
                </span>
                <span className="ml-3 absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
                  {!disabled && <MdArrowDropDown size={20} />}
                </span>
              </Listbox.Button>

              <Transition
                show={open}
                as={Fragment}
                leave="transition ease-in duration-100"
                leaveFrom="opacity-100"
                leaveTo="opacity-0"
              >
                <Listbox.Options className="absolute z-10 mt-1 w-full bg-white shadow-lg max-h-56 rounded-md py-1 text-base ring-1 ring-black ring-opacity-5  overflow-auto focus:outline-none sm:text-sm">
                  {data?.map((item) => (
                    <Listbox.Option
                      key={item.id}
                      className={({ active }) =>
                        classNames(
                          active ? "text-white bg-green-400" : "text-zinc-900",
                          "cursor-default select-none relative py-2 pl-3 pr-9"
                        )
                      }
                      value={
                        options?.type === "object" ? (item.value ? item.value : item.name) : item
                      }
                    >
                      {({ selected, active }) => (
                        <>
                          <div className="flex items-center">
                            <span
                              className={classNames(
                                selected ? "font-semibold" : "font-normal",
                                "ml-3 block truncate"
                              )}
                            >
                              {options?.type === "object" ? item.name : item}
                            </span>
                          </div>

                          {selected ? (
                            <span
                              className={classNames(
                                active ? "text-white" : "text-indigo-600",
                                "absolute inset-y-0 right-0 flex items-center pr-4"
                              )}
                            >
                              <MdDone size={20} color="#80ED99" />
                            </span>
                          ) : null}
                        </>
                      )}
                    </Listbox.Option>
                  ))}
                </Listbox.Options>
              </Transition>
            </div>
          </>
        )}
      </Listbox>
    </div>
  );
};

export default SelectOption;
