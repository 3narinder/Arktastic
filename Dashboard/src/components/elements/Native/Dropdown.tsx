import { Menu, Transition } from "@headlessui/react";

import { Fragment } from "react";
type DropdownProps = {
  name?: any;
  icons?: React.ReactNode[];
  items: string[];
  size?: string;
  width?: string;
  onClick?: any;
};
const Dropdown = ({ name, icons, items, size = "medium", width, onClick }: DropdownProps) => {
  return (
    <div>
      <Menu as="div" className="relative inline-block text-left">
        <div>
          <Menu.Button>{name}</Menu.Button>
        </div>

        <Transition
          as={Fragment}
          enter="transition ease-out duration-100"
          enterFrom="transform opacity-0 scale-95"
          enterTo="transform opacity-100 scale-100"
          leave="transition ease-in duration-75"
          leaveFrom="transform opacity-100 scale-100"
          leaveTo="transform opacity-0 scale-95"
        >
          <Menu.Items
            className={`z-40 origin-top-right absolute -right-20 md:right-0 mt-2 ${
              width ? width : "w-56"
            } rounded-md custom-shadow bg-white focus:outline-none overflow-hidden`}
          >
            <div className="py-4 px-2 overflow-y-auto max-h-60">
              {items?.length > 0
                ? items.map((item: any, i: number) => (
                    <Menu.Item key={i}>
                      {({ active }) => (
                        <div
                          className={`${active ? "bg-zinc-50 text-primary" : "text-zinc-600"}
                             ${size === "medium" ? "px-4" : "px-0"} ${
                            size === "medium" ? "py-2.5" : "py-2"
                          } ${
                            size === "medium" ? "text-sm" : "text-xs"
                          } capitalize cursor-pointer rounded flex items-center mb-0.5`}
                          onClick={() => onClick(item)}
                        >
                          <span className="mr-2 w-6">
                            {icons && icons?.length > 0 && icons[i] && icons[i]}
                          </span>
                          <div>{item}</div>
                        </div>
                      )}
                    </Menu.Item>
                  ))
                : "No Content"}
            </div>
          </Menu.Items>
        </Transition>
      </Menu>
    </div>
  );
};

export default Dropdown;
