import { useEffect, useState } from "react";

import { FiChevronUp } from "react-icons/fi";

const GoToTop = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    window.addEventListener("scroll", bringGoToTop);

    return () => {
      window.addEventListener("scroll", bringGoToTop);
    };
  }, []);

  const bringGoToTop = () => {
    if (window.scrollY >= 580) {
      setIsOpen(true);
    } else {
      setIsOpen(false);
    }
  };

  const handleGoTop = () => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };
  return (
    <>
      {isOpen && (
        <div
          onClick={handleGoTop}
          className="fixed md:bottom-5 bottom-36 cursor-pointer rounded shadow-lg z-20 bg-zinc-100 md:right-6 right-4 p-3"
        >
          <FiChevronUp />
        </div>
      )}
    </>
  );
};

export default GoToTop;
