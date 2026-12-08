import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { reset } from "../../redux/auth/auth.actions";
import { useRouter } from "next/router";

// validate
import validateReset from "../../utils/validateReset";
import AuthImage from "../../components/SigninSignupPage/auth-image/AuthImage.components";

export default function Reset() {
  const [values, setValues] = useState({
    password: "",
    password2: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const router = useRouter();
  const auth = useSelector((state) => state.auth);
  const { message, error } = auth;

  const dispatch = useDispatch();
  const { token } = router.query;

  useEffect(() => {
    if (Object.keys(errors).length === 0 && errors.constructor === Object && isSubmitting) {
      setIsSubmitting(false);
      dispatch(reset(token, values.password));
    } else if (message) {
      router.push("/login");
    }
  }, [errors, message]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues({
      ...values,
      [name]: value,
    });
  };

  const submitHandler = (e) => {
    e.preventDefault();
    setErrors(validateReset(values));
    setIsSubmitting(true);
  };

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2" style={{ height: "100vh" }}>
        <AuthImage />
        <div className="my-auto w-9/12 mx-auto">
          <div>
            <h4 className="text-2xl md:text-3xl mb-14">Enter New Password</h4>

            {error && error}
            {message && message}
            <form onSubmit={submitHandler} className="mt-3">
              <div className="form-group mb-9">
                <input
                  type="password"
                  placeholder="New Password"
                  className="form-input"
                  name="password"
                  value={values.password}
                  onChange={handleChange}
                />
                {errors.password && <p className="text-warn text-left">{errors.password}</p>}
              </div>
              <div className="form-group">
                <input
                  type="password"
                  placeholder="Confirm Password"
                  className="form-input"
                  name="password2"
                  value={values.password2}
                  onChange={handleChange}
                />
                {errors.password2 && <p className="text-warn text-left">{errors.password2}</p>}
              </div>

              <div className="mt-2">
                <button type="submit" className="btn btn--primary mt-10">
                  change password
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
