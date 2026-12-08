import { useEffect, useState } from "react";
import { createMerchant } from "../../../../../redux/merchant/merchantActions";
import { useDispatch, useSelector } from "react-redux";

import AlertMsg from "../../../../Layout/AlertMsg/AlertMsg";
import Loader from "../../../../Layout/Loader";
import { InputField, SelectField } from "../../../../reusable/InputField/InputField";
import { Form, Formik } from "formik";
import * as Yup from "yup";
import { createAdmin } from "../../../../../redux/admins/adminsActions";

const AdminCreate = () => {
  const dispatch = useDispatch();

  const adminState = useSelector((state) => state.adminState);
  const { success, error, loading } = adminState;

  useEffect(() => {
    success &&
      setTimeout(() => {
        window.location.replace("/super/admins");
      }, 1500);
  }, [success]);

  const validationSchema = Yup.object({
    firstName: Yup.string()
      .required("Please Enter First Name ")
      .min(2, "First name must be at least 2 characters")
      .max(20, "First name cannot be at longer than 20 characters"),
    lastName: Yup.string()
      .required("Please Enter Last Name ")
      .min(2, "Last name must be at least 2 characters")
      .max(20, "Last name cannot be at longer than 20 characters"),
    gender: Yup.string().required("Please Select Gender "),
    email: Yup.string()
      .required("Please Enter email address ")
      .min(4, "Email address must be at least 4 characters")
      .max(30, "Email address cannot be at longer than 30 characters"),
    password: Yup.string()
      .required("Please Enter Password")
      .min(5, "Password must be at least 5 characters")
      .max(20, "Password cannot be at longer than 20 characters"),
    street: Yup.string()
      .required("Please Enter Street ")
      .min(2, "Street must be at least 2 characters")
      .max(50, "Street cannot be at longer than 50 characters"),
    state: Yup.string()
      .required("Please Enter State")
      .min(2, "State must be at least 2 characters")
      .max(20, "State cannot be at longer than 20 characters"),
    country: Yup.string()
      .required("Please Enter Country")
      .min(2, "Country must be at least 2 characters")
      .max(20, "Country cannot be at longer than 20 characters"),
    suburb: Yup.string()
      .required("Please Enter Suburb")
      .min(2, "Suburb must be at least 2 characters")
      .max(20, "Suburb cannot be at longer than 20 characters"),
    phoneNumber: Yup.number()
      .min(10, "Must be more than 10 characters")
      .required("This field is requried"),
    zipcode: Yup.string()
      .required("Please Enter Zipcode ")
      .min(4, "Zipcode must be at least 4 characters")
      .max(4, "Zipcode cannot be at longer than 4 characters"),
  });

  const handleSubmit = (values) => {
    let address = {
      suburb: values.suburb,
      street: values.street,
      state: values.state,
      country: values.country,
      phoneNumber: values.phoneNumber,
      zipcode: values.zipcode,
    };
    let adminData = {
      firstName: values.firstName,
      lastName: values.lastName,
      email: values.email,
      password: values.password,
      gender: values.gender,
      address,
    };
    dispatch(createAdmin(adminData));
  };
  return (
    <div className="-fluid bg-white pt-2 pb-2 pl-3 pr-3">
      {error && <p className="text-red-400">{error}</p>}
      <Formik
        // innerRef={formRef}
        // enableReinitialize={true}
        initialValues={{
          firstName: "",
          lastName: "",
          email: "",
          password: "",
          gender: "",
          suburb: "",
          state: "",
          country: "",
          zipcode: "",
          country: "",
        }}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        <Form autoComplete="new-password">
          <div className="flex flex-col lg:flex-row">
            <div className="lg:w-1/2 w-full px-1.5">
              <InputField name="firstName" type="text" label="First name" />
            </div>
            <div className="lg:w-1/2 w-full px-1.5">
              <InputField name="lastName" type="text" label="Last name" />
            </div>
          </div>
          <div className="flex flex-col lg:flex-row">
            <div className="col-lg-12">
              <SelectField name="gender" label="Gender">
                <option selected disabled value="">
                  Select Gender
                </option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </SelectField>
            </div>
          </div>
          <div className="flex flex-col lg:flex-row">
            <div className="lg:w-1/2 w-full px-1.5">
              <InputField name="email" type="email" label="Email" />
            </div>
            <div className="lg:w-1/2 w-full px-1.5">
              <InputField name="password" type="password" label="Password" />
            </div>
          </div>

          <div className="text-center mt-2 mb-2">Address</div>
          <hr />

          <div className="flex flex-col lg:flex-row">
            <div className="lg:w-1/2 w-full px-1.5">
              <InputField name="street" type="text" label="Street" />
            </div>
            <div className="lg:w-1/2 w-full px-1.5">
              <InputField name="suburb" type="text" label="Suburb" />
            </div>
            <div className="lg:w-1/2 w-full px-1.5">
              <InputField name="state" type="text" label="State" />
            </div>
            <div className="lg:w-1/2 w-full px-1.5">
              <InputField name="country" type="text" label="Country" />
            </div>
            <div className="lg:w-1/2 w-full px-1.5">
              <InputField
                name="phoneNumber"
                type="number"
                label="PhoneNumber (without country code)"
              />
            </div>
            <div className="lg:w-1/2 w-full px-1.5">
              <InputField name="zipcode" type="number" label="Zipcode" />
            </div>
          </div>

          <button className="btn--primary">Submit</button>
        </Form>
      </Formik>
    </div>
  );
};

export default AdminCreate;
