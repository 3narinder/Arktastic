import { useState, Fragment } from "react";
import { Listbox, Transition } from "@headlessui/react";
import { BsCheck2 } from "react-icons/bs";
import { HiChevronDown } from "react-icons/hi";

type ListComponentProps = {
  data: any;
  fieldName: string;
  active?: any;
  actionCall?: () => void;
  width: string;
};
type activeProps = {
  active: boolean;
  selected: any;
};
const ListComponent = ({ data, fieldName, active, actionCall, width }: ListComponentProps) => {
  const [selected, setSelected] = useState(active ? active : data[0]);

  return (
    <div className={`${width ? width : "md:w-56 w-40"}`}>
      <Listbox value={selected} onChange={setSelected}>
        <div className="relative">
          <Listbox.Button className="relative w-full py-3  pl-8 pr-10 text-left bg-zinc-100 dark:bg-colorFont-800 dark:text-zinc-600  rounded-lg cursor-pointer focus:outline-none sm:text-sm">
            <span className="block truncate md:text-sm text-xs">
              {!fieldName ? selected.name : selected[fieldName]}
            </span>
            <span className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
              <HiChevronDown className="w-5 h-5 text-zinc-400" aria-hidden="true" />
            </span>
          </Listbox.Button>
          <Transition
            as={Fragment}
            leave="transition ease-in duration-100"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <Listbox.Options className="absolute w-full py-1 mt-1 my-scroll overflow-auto text-base bg-white rounded-lg custom-shadow max-h-60  focus:outline-none sm:text-sm">
              {data.map((item: any, itemIdx: number) => (
                <Listbox.Option
                  key={itemIdx}
                  className={({ active }: activeProps) =>
                    `${active ? "text-white bg-primary" : "text-zinc-900"}
                              cursor-default select-none relative py-2 pl-10 pr-4`
                  }
                  value={item}
                >
                  {({ selected, active }: activeProps) => (
                    <>
                      <span
                        className={`cursor-pointer ${
                          selected ? "font-medium" : "font-normal"
                        } block truncate md:text-sm text-xs`}
                        onClick={() => {
                          actionCall && actionCall(!fieldName ? item?.name : item[fieldName]);
                        }}
                      >
                        {!fieldName ? item?.name : item[fieldName]}
                      </span>
                      {selected ? (
                        <span
                          className={`${active ? "text-white" : "text-zinc-800"}
                                    absolute inset-y-0 left-0 flex items-center pl-3`}
                        >
                          <BsCheck2 className="w-5 h-5" aria-hidden="true" />
                        </span>
                      ) : null}
                    </>
                  )}
                </Listbox.Option>
              ))}
            </Listbox.Options>
          </Transition>
        </div>
      </Listbox>
    </div>
  );
};

export default ListComponent;
