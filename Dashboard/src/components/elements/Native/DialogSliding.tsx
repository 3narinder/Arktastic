import { Fragment } from "react";
import { Transition, Dialog } from "@headlessui/react";
import { MdClose } from "react-icons/md";

type DialogSlidingProps = {
  show: any;
  setShow: any;
  heading: string;
  children: React.ReactNode;
};
const DialogSliding = ({ show, setShow, heading, children }: DialogSlidingProps) => {
  return (
    <Transition.Root show={show} as={Fragment}>
      <Dialog as="div" className="z-50 fixed inset-0 overflow-hidden" onClose={setShow}>
        <div className="absolute inset-0 overflow-hidden">
          <Transition.Child
            as={Fragment}
            enter="ease-in-out duration-200"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in-out duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <Dialog.Overlay className="absolute inset-0 bg-zinc-500 bg-opacity-75 transition-opacity" />
          </Transition.Child>

          <div className="fixed inset-y-0 right-0 pl-10 max-w-full flex">
            <Transition.Child
              as={Fragment}
              enter="transform transition ease-in-out duration-500 sm:duration-700"
              enterFrom="translate-x-full"
              enterTo="translate-x-0"
              leave="transform transition ease-in-out duration-500 sm:duration-700"
              leaveFrom="translate-x-0"
              leaveTo="translate-x-full"
            >
              <div className="w-screen max-w-sm caret-transparent">
                <div className="h-full flex flex-col bg-white shadow-xl overflow-y-scroll">
                  <div className="flex-1 py-6 overflow-y-auto overflow-x-hidden px-4 sm:px-6">
                    <div className="flex items-start justify-between relative">
                      <Dialog.Title className="text-lg font-medium text-zinc-900">
                        {heading}
                      </Dialog.Title>
                      <div className="h-7 flex items-center justify-end absolute -right-4">
                        <button
                          type="button"
                          className="p-3 mr-1 text-zinc-400 hover:text-zinc-500"
                          onClick={() => setShow(false)}
                        >
                          <span className="sr-only">Close panel</span>
                          <MdClose size={22} />
                        </button>
                      </div>
                    </div>

                    <div className="mt-8">
                      <div className="flow-root">{children}</div>
                    </div>
                  </div>
                </div>
              </div>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition.Root>
  );
};

export default DialogSliding;
