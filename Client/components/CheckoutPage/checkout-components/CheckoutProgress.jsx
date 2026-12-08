import Link from "next/link";

const CheckoutProgress = ({ title, steps }) => {
  return (
    <>
      <div className="list-none cursor-default flex  flex-col md:flex-row mt-5 md:text-base text-sm md:text-base">
        <Link href="/cart">
          <li
            className={`cursor-pointer mb-2 mr-6  ${
              steps === 1 ? " font-base" : "font-extralight"
            }`}
          >
            <h1>1. Shopping bag</h1>
          </li>
        </Link>
        <li
          className={`cursor-pointer mb-2 mr-6  ${steps === 2 ? " font-base" : "font-extralight"}`}
        >
          <h1>2. Checkout &amp; Address</h1>
        </li>
        <li className={`cursor-pointer mb-2  ${steps === 3 ? " font-base" : "font-extralight"}`}>
          <h1>3. Payment &amp; Confirmation</h1>
        </li>
      </div>
    </>
  );
};

export default CheckoutProgress;
