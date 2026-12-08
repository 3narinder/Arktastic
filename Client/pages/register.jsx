import dynamic from "next/dynamic";
import Link from "next/link";
import { useRouter } from "next/router";
import Spinner from "../components/Layout/Spinner/Spinner";
import MetaComponent from "../components/ReusableComponents/metacomponent/MetaComponent";
import AuthImage from "../components/SigninSignupPage/auth-image/AuthImage.components";
// import Image from "../components/SigninSignupPage/auth-image/Image.components";

const Signupform = dynamic(
  () => import("../components/SigninSignupPage/signup-form/Signupform.components"),
  {
    ssr: false,
    loading: () => <Spinner />,
  }
);

export default function Register() {
  const router = useRouter();
  var { required, redirecturl } = router.query;
  return (
    <>
      <MetaComponent title="Register" canonical="/register">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org/",
              "@type": "Product",
              name: "Arktastic",
              image: "<logo url>",
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: "4.9",
                bestRating: "5",
                worstRating: "3",
                ratingCount: "200",
                reviewCount: "200",
              },
            }),
          }}
        />
      </MetaComponent>
      {/* <div className="container-fluid login pb-2 pt-6 pb-8">
        <div className="flex flex-col md:flex-row login__body">
          <div className="col-md-7 col-sm-12 login__inputs">
            <Link href="/joinus">
              <button className="btn btn--text text-primary text-underline">
                <span>Sell with us</span>
              </button>
            </Link>
            <div className="login__inputs--title flex items-center justify-between">
              <h5 className="mt-2">
                already a member ?{" "}
                <Link href="/login">
                  <a className="text-primary text-underline">Sign in</a>
                </Link>
              </h5>
            </div>

            <div className="login__inputs--form">
              <h1>Sign Up</h1>

              <Signupform redirecturl={redirecturl} required={required} />
            </div>
          </div>

          
        </div>
      </div> */}
      <div className="grid grid-cols-1 md:grid-cols-2">
        <AuthImage />
        <div className="p-9 md:p-20 capitalize">
          <Signupform redirecturl={redirecturl} required={required} />
        </div>
      </div>
    </>
  );
}
