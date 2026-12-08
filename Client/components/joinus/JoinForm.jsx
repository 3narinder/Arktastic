import { useDispatch } from "react-redux";
import { useRouter } from "next/router";
import { Formik, Field, Form, ErrorMessage } from "formik";
import * as Yup from "yup";
import { sendEnquiry } from "../../redux/enquiry/enquiry.actions";
import MetaComponent from "../ReusableComponents/metacomponent/MetaComponent";
import { IoArrowBack } from "react-icons/io5";
import Image from "next/image";
import { SelectField } from "../ReusableComponents/InputField/InputField";
import { useState } from "react";

const JoinForm = () => {
  const [category, setCategory] = useState("");
  const [otherCategory, setOtherCategory] = useState("");

  function handleOptionChange(event) {
    setCategory(event.target.value);
  }

  function handleInputChange(event) {
    setOtherCategory(event.target.value);
  }

  console.log(category);

  const router = useRouter();

  const dispatch = useDispatch();
  const { type } = router.query;

  const validationSchema = Yup.object({
    phoneNumber: Yup.object().shape({
      number: Yup.string()
        .min("8", "Minimum be 9 digits")
        .max("10", "Maximum be 10 digits")
        .required("Phone number is required"),
      countryCode: Yup.string()
        .max("4", "Maximum 4 digits")
        .required("required"),
    }),
    email: Yup.string().required("Please Enter Your Email "),
    message: Yup.string().required("Please Enter Your Message "),
    business: Yup.string().required("Please Enter Your business Type "),
    businessName: Yup.string().required("Please Enter Business Name"),
    businessAddress: Yup.string().required("Please Enter Business Address"),
    tax: Yup.string().required("Please Enter Tax/abn number"),
  });

  const handleSubmit = async (values, { resetForm }) => {
    console.log("Called");
    const enquiry = {
      email: values.email,
      phoneNumber: values.phoneNumber,
      message: values.message,
      raisedBy: values.raisedBy,
      business: values.business,
      businessName: values.businessName,
      tax: values.tax,
      businessAddress: values.businessAddress,
      website: values.website,
    };
    enquiry["category"] = category;
    enquiry["otherCategory"] = otherCategory;

    dispatch(sendEnquiry(enquiry));
    resetForm();

    setCategory("");
    setOtherCategory("");
    console.log(enquiry);
  };

  return (
    <div className="mt-36">
      <MetaComponent title="Join Us" canonical="/joinform/">
        {" "}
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
      <div className="flex justify-between items-center my-9">
        <div className="w-full container">
          {/* heading */}
          <div className="text-center mt-2 mb-12">
            <div className="capitalize text-2xl font-bold font-serif tracking-wide text-zinc-600">
              apply now!
            </div>
            <div className="text-[16px] font-medium text-zinc-500 capitalize mt-2">
              become a seller on arktastic marketplace.
            </div>
          </div>

          <Formik
            initialValues={{
              email: "",
              phoneNumber: {
                number: "",
                countryCode: "",
              },
              message: "",
              business: "",
              businessName: "",
              businessAddress: "",
              tax: "",
              website: "",
              raisedBy: "JOINUSFORM",
            }}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
          >
            <Form className="mt-2 mb-2">
              {/* business name & type */}
              <div className="flex md:flex-row flex-col md:items-center md:gap-4 md:mx-0 mx-4">
                {/* business name */}
                <div className="md:w-1/2 w-full mb-6">
                  <div htmlFor="" className="capitalize mb-2">
                    Business Name
                  </div>
                  <Field
                    type="text"
                    className="form-input"
                    placeholder="Enter Business name"
                    name="businessName"
                  />
                  <ErrorMessage
                    component="h4"
                    className="text-red-500 md:text-sm text-xs"
                    name="businessName"
                  />
                </div>

                {/* business type*/}
                <div className="mb-6 md:w-1/2 w-full">
                  <div htmlFor="" className="capitalize mb-2">
                    Business Type
                  </div>
                  <Field
                    type="text"
                    className="form-input"
                    placeholder="Enter Business Type"
                    name="business"
                  />
                  <ErrorMessage
                    component="h4"
                    className="text-red-500 md:text-sm text-xs"
                    name="business"
                  />
                </div>
              </div>

              {/* Business address */}
              <div className="form-group mb-6 md:w-1/2 w-full md:px-0 px-4">
                <div className="w-full mb-6">
                  <div htmlFor="" className="capitalize mb-2">
                    Business Address
                  </div>
                  <Field
                    type="text"
                    className="form-input"
                    placeholder="Enter Business Address"
                    name="businessAddress"
                  />
                  <ErrorMessage
                    component="h4"
                    className="text-red-500 md:text-sm text-xs"
                    name="businessAddress"
                  />
                </div>
              </div>

              {/* email */}
              <div className="form-group mb-6 md:w-1/2 w-full md:px-0 px-4">
                <div htmlFor="" className="capitalize mb-2">
                  Email Address
                </div>
                <Field
                  type="email"
                  placeholder="Enter email address"
                  className="form-input"
                  name="email"
                />
                <ErrorMessage
                  component="h4"
                  className="text-red-500 md:text-sm text-xs"
                  name="email"
                />
              </div>

              {/* contacts */}
              <div className="mb-4 md:w-1/2 w-full md:px-0 px-4">
                <div className="capitalize mb-2" htmlFor="phone">
                  Contact Number
                </div>

                <div className="flex md:flex-row flex-col md:items-center ">
                  {/* code */}
                  <div className="md:mr-4">
                    <div className="relative">
                      <Field
                        placeholder="Country Code"
                        name="phoneNumber.countryCode"
                        className="appearance-none md:text-base text-sm block text-zinc-700 border rounded py-3 pl-4 mb-3 leading-tight focus:outline-none focus:border-blue-600"
                        id="countryCode"
                        type="number"
                      />
                    </div>
                    <ErrorMessage
                      className="md:text-base text-sm text-red-400 capitalize mb-1"
                      component="h5"
                      name="phoneNumber.countryCode"
                    />
                  </div>

                  {/* phone */}
                  <div className="w-full">
                    <div className="relative">
                      <Field
                        placeholder="Phone no."
                        name="phoneNumber.number"
                        className="appearance-none md:text-base text-sm block w-full text-zinc-700 border rounded py-3 pl-4 mb-3 leading-tight focus:outline-none focus:border-blue-600"
                        id="phone"
                        type="number"
                      />
                    </div>
                    <ErrorMessage
                      className="md:text-base text-sm text-red-400 capitalize mb-1"
                      component="h5"
                      name="phoneNumber.number"
                    />
                  </div>
                </div>
              </div>

              {/* website */}
              <div className="form-group mb-6 md:w-1/2 w-full md:px-0 px-4">
                <div htmlFor="" className="capitalize mb-2">
                  Website
                </div>
                <Field
                  type="text"
                  className="form-input"
                  placeholder="Enter Business Website"
                  name="website"
                />
                <ErrorMessage
                  component="h4"
                  className="text-red-500 md:text-sm text-xs"
                  name="website"
                />
              </div>

              {/* tax number */}
              <div className="md:w-1/2 w-full md:px-0 px-4 pb-6">
                <div htmlFor="" className="capitalize mb-2">
                  ABN/TAX number
                </div>
                <Field
                  type="text"
                  className="form-input"
                  placeholder="Enter abn/tax number"
                  name="tax"
                />
                <ErrorMessage
                  component="h4"
                  className="text-red-500 md:text-sm text-xs"
                  name="tax"
                />
              </div>

              {/* categories */}
              <div className="flex md:flex-row flex-col md:items-center md:gap-4 md:w-1/2 w-full md:px-0 px-4">
                <div className="w-full mb-6 ">
                  <div htmlFor="" className="capitalize mb-2">
                    product category
                  </div>

                  <select
                    className="form-input-select"
                    value={category}
                    onChange={handleOptionChange}
                  >
                    <option className="" value="">
                      Select an option
                    </option>
                    <option value="beauty">Beauty</option>
                    <option value="home Decor">home decor</option>
                    <option value="clothings">Clothings</option>
                    <option value="accessories">
                      Accessories (watches, sunglasses)
                    </option>
                    <option value="pets">Pets</option>
                    <option value="others">others</option>
                  </select>
                </div>
              </div>

              {category === "others" && (
                <div className="md:w-1/2 w-full md:px-0 px-4 pt-4">
                  <div htmlFor="" className="capitalize mb-2 ">
                    add Other categories
                  </div>
                  <input
                    type="text"
                    value={otherCategory}
                    onChange={handleInputChange}
                    className="form-input "
                  />
                </div>
              )}

              {/* message */}
              <div className="form-group flex flex-col mt-6 md:w-1/2 w-full md:px-0 px-4">
                <div htmlFor="" className="capitalize mb-2">
                  Message
                </div>
                <Field
                  name="message"
                  className="form-input"
                  id=""
                  cols="30"
                  rows="10"
                  as="textarea"
                />
                <ErrorMessage
                  component="h4"
                  className="text-red-500 md:text-sm text-xs"
                  name="message"
                />
              </div>

              <div className="mt-3">
                <button
                  type="submit"
                  className="btn btn--primary cursor-pointer md:ml-0 ml-4 md:pt-4 pt-4"
                >
                  join us
                </button>
              </div>
            </Form>
          </Formik>
        </div>
      </div>
    </div>
  );
};

export default JoinForm;
