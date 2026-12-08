import Link from "next/link";
import { useRouter } from "next/router";
import Image from "next/image";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { deletePayment } from "../redux/payment/payment.actions";
import MetaComponent from "../components/ReusableComponents/metacomponent/MetaComponent";

const failed = () => {
  // Hooks
  const dispatch = useDispatch();
  const router = useRouter();
  let { session_id } = router.query;

  useEffect(() => {
    if (session_id) {
      dispatch(deletePayment(session_id));
      localStorage.removeItem("finalCart");
    }
  }, [session_id]);
  return (
    <main>
      <MetaComponent noIndex />
      <div className="grid place-items-center my-5 p-2">
        {router?.query?.session_id ? (
          <div className="flex flex-col md:flex-row justify-center items-center">
            <div className="mr-16">
              <Image width={450} height={500} src="/assets/pages/failed.jpg" alt="failed" />
            </div>
            <div className=" mt-5">
              <h1 className="text-xl md:text-2xl">There was a problem with your payment</h1>
              <p className="md:text-base text-sm md:text-base text-zinc-500 my-5">
                Your payment made recently was unsuccessful, please retry ordering again.
              </p>
              <div className="mt-3 text-center">
                <Link
                  href={{
                    pathname: "/",
                  }}
                >
                  <button className="btn--font ">Go Home</button>
                </Link>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center">
            {/* <h1 className="title mt-3">Unauthorized</h1>

            <p className="para mt-2">
              Go back to{" "}
              <a className="text-primary" href="/">
                Home page
              </a>{" "}
              for exciting offers
            </p> */}
          </div>
        )}
      </div>
    </main>
  );
};

export default failed;
