import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { register } from "../../../redux/auth/auth.actions";

import { Formik, Form } from "formik";
import {
  InputField,
  SelectField,
} from "../../ReusableComponents/InputField/InputField";
import * as Yup from "yup";
import Link from "next/link";
import { AiOutlineInfoCircle } from "react-icons/ai";
import { isEmpty } from "../../../helpers/lodash";

const SignupForm = (props) => {
  const dispatch = useDispatch();
  const [isDisabled, setisDisabled] = useState(false);
  const authReducerState = useSelector((state) => state.auth);
  const { error, message, loading } = authReducerState;

  const validate = Yup.object({
    firstName: Yup.string()
      .min(2, "Must be 2 characters long or more")
      .max(15, "Must be 15 characters or less")
      .required("First Name is Required")
      .matches(/^(\S+$)/g, "This field cannot contain only blankspaces"),

    lastName: Yup.string()
      .min(2, "Must be 2 characters long or more")
      .max(20, "Must be 20 characters or less")
      .required("Last Name is Required")
      .matches(/^(\S+$)/g, "This field cannot contain only blankspaces"),
    email: Yup.string().email("Email is invalid").required("Email is required"),
    phoneNumber: Yup.object().shape({
      number: Yup.string()
        .min("9", "Must be 9 digits")
        .max("9", "Must be 9 digits")
        .required("Phone number is required"),
    }),
    password: Yup.string()
      .trim("Password should not contain blankspaces")
      .min(6, "Password must be at least 6 characters")
      .required("Password is required"),
    password2: Yup.string()
      .trim("Password should not contain blankspaces")
      .oneOf([Yup.ref("password"), null], "Password must match")
      .required("Confirm your password"),
  });

  const onSubmitHandler = (values) => {
    let finalObj = {
      ...values,
    };
    setisDisabled(true);
    dispatch(register(finalObj));
  };

  useEffect(() => {
    if (isEmpty(error)) {
      setisDisabled(true);
    } else {
      setisDisabled(false);
    }
  }, [error]);

  return (
    <div>
      {message ? (
        <>
          <div className="mt-14 min-h-custom-80 flex items-center justify-between">
            <div className="p-2">
              <div className="text-4xl mb-16">Email Sent</div>
              <div className="text-zinc-600 text-medium text-lg mt-2">
                {message}
              </div>
              <div className="mt-4 flex justify-start">
                <a href="/login" className="btn btn--primary">
                  Login To your Account
                </a>
              </div>
            </div>
          </div>
        </>
      ) : (
        <>
          <Formik
            initialValues={{
              firstName: "",
              lastName: "",
              email: "",
              password: "",
              confirmPassword: "",
              phoneNumber: {
                countryCode: "+61",
              },
            }}
            validationSchema={validate}
            onSubmit={(values) => {
              onSubmitHandler(values);
            }}
          >
            {(formik) => (
              <div className="mt-14">
                <div className="flex items-center justify-between">
                  <h1 className="font-medium  text-2xl md:text-4xl">sign up</h1>

                  <Link href="/login">
                    <a className="md:text-sm text-xs md:md:text-base text-sm  text-blue-600">
                      already a member ? Sign in
                    </a>
                  </Link>
                </div>
                <p className="my-5 md:text-sm text-xs md:md:text-base text-sm font-light text-zinc-600">
                  Join the arktastic family to manage your cart and shop
                  products with ease throughout the world
                </p>

                <Form>
                  <InputField label="first name" name="firstName" type="text" />
                  <InputField label="last name" name="lastName" type="text" />

                  <InputField label="email" name="email" type="email" />

                  <div className="form-group ">
                    <label className="form-label" htmlFor="phoneNumber.number">
                      Phone Number
                    </label>
                    <div className="flex">
                      <SelectField name="phoneNumber.countryCode">
                        <optgroup label="Select">
                          <option key="+61" value="+61">
                            +61
                          </option>
                          <option key="+64" value="+64">
                            +64
                          </option>
                        </optgroup>
                      </SelectField>
                      <div className="ml-1 w-full">
                        <InputField
                          placeholder="XXXXXXXXX"
                          name="phoneNumber.number"
                          type="number"
                        />
                      </div>
                    </div>
                  </div>

                  <InputField
                    label="password"
                    name="password"
                    type="password"
                  />

                  <InputField
                    label="confirm password"
                    name="password2"
                    type="password"
                  />

                  <div className="form-group flex items-center terms">
                    <input
                      className="d-inline col-1"
                      type="checkbox"
                      name="terms"
                      id=""
                      required
                    />
                    <p className="md:text-base text-sm font-light ml-2 cursor-pointer">
                      i agree to all statements included in the{" "}
                      <a href="/legal/tc" className="underline">
                        terms & conditions
                      </a>
                    </p>
                  </div>
                  {error && (
                    <p className="flex items-center bg-red-100 px-2 py-3 text-red-700 md:text-base text-sm rounded-sm w-auto my-4 text-left">
                      <AiOutlineInfoCircle size={20} className="mr-3" />
                      {error}
                    </p>
                  )}
                  <div className="mt-5 flex items-center justify-start">
                    <button
                      disabled={loading}
                      href="#"
                      type="submit"
                      className="btn btn--primary"
                    >
                      create Account
                    </button>
                  </div>
                </Form>
              </div>
            )}
          </Formik>
        </>
      )}
    </div>
  );
};

export default SignupForm;
