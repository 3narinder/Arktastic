import Head from "next/head";
import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import MetaComponent from "../components/ReusableComponents/metacomponent/MetaComponent";
import { forgot } from "../redux/auth/auth.actions";
// validate
import validateForgot from "../utils/validateForgot";
import AuthImage from "../components/SigninSignupPage/auth-image/AuthImage.components";

export default function Forgot() {
  const [values, setValues] = useState({
    email: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [counter, setCounter] = useState(0);

  const dispatch = useDispatch();
  const auth = useSelector((state) => state.auth);
  const { forgotmessage, error } = auth;

  useEffect(() => {
    if (counter < -1) {
      setCounter(0);
    }
    if (counter > 0) {
      setTimeout(() => {
        setCounter(counter - 1);
      }, 1000);
    }
  }, [counter]);

  useEffect(() => {
    if (Object.keys(errors).length === 0 && errors.constructor === Object && isSubmitting) {
      dispatch(forgot(values.email));
      setValues({});
    } else {
      setIsSubmitting(false);
    }
  }, [errors]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues({
      ...values,
      [name]: value,
    });
  };

  const submitHandler = (e) => {
    e.preventDefault();

    setErrors(validateForgot(values));
    setCounter(60);
    setIsSubmitting(true);
  };

  return (
    <>
      <MetaComponent title="Forgot Password" canonical="/forgot">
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
      <>
        <div className="grid grid-cols-1 md:grid-cols-2">
          <AuthImage />
          <div className="grid place-items-center p-9 md:p-20 capitalize">
            <div style={{ minHeight: "80vh" }}>
              <div>
                <div className="font-medium mt-36 text-2xl md:text-4xl">reset your password</div>
                {forgotmessage && (
                  <div className="text-primary mt-4 md:text-base text-sm">{forgotmessage}</div>
                )}
              </div>
              <p className="my-9 opacity-70 md:text-sm text-xs font-normal">
                Forgot your password ? Do not worry insert your email id and if you will have
                account you will get forgot password link on your email
              </p>
              {error && <h2>{error}</h2>}
              <p className="mt-3"></p>
              <form onSubmit={submitHandler} className="mt-4">
                <div className="form-group">
                  <label htmlFor="email" className="form-label">
                    Your Email ID
                  </label>
                  <input
                    type="email"
                    id="email"
                    placeholder="Email ID"
                    className="form-input"
                    name="email"
                    value={values.email}
                    onChange={handleChange}
                  />
                  {errors.email && <p className="text-warn text-left">{errors.email}</p>}
                </div>

                <div className="mt-5">
                  {counter > 0 ? (
                    <div className="text-sm lowercase text-zinc-600">
                      Wait for {counter}s to retry.
                    </div>
                  ) : (
                    <button
                      whileHover={{ scale: 1.1, y: -2 }}
                      whileTap={{ scale: 0.9, y: 0 }}
                      type="submit"
                      className="btn btn--primary "
                    >
                      Send Reset Link
                    </button>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </>
    </>
  );
}
