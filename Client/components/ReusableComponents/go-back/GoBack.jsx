import { useRouter } from "next/router";
import { AiOutlineArrowLeft } from "react-icons/ai";

const GoBack = () => {
  const router = useRouter();
  return (
    <div>
      <span
        className="flex items-center cursor-pointer text-upper __400 para"
        onClick={() => router.back()}
      >
        <AiOutlineArrowLeft className="mr-2" /> Go Back
      </span>
    </div>
  );
};

export default GoBack;
