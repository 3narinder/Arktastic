import { Formik, Form, Field, ErrorMessage } from "formik";
import Image from "next/image";
import { MdLocationOn, MdChat, MdEmail, MdPhone } from "react-icons/md";
import { FaWhatsapp } from "react-icons/fa";
import { useDispatch } from "react-redux";
import * as Yup from "yup";
import MetaComponent from "../../components/ReusableComponents/metacomponent/MetaComponent";
import { sendEnquiry } from "../../redux/enquiry/enquiry.actions";
import {
  SelectField,
  SimpleInputField,
} from "../../components/ReusableComponents/InputField/InputField";
import { useState } from "react";
const contactus = () => {
  const dispatch = useDispatch();
  // const enquirystate = useSelector((state) => state.enquirystate);
  // const { loading, error, enquiry } = enquirystate;

  const validationSchema = Yup.object({
    firstName: Yup.string().required("please enter your firstname*"),
    lastName: Yup.string().required("please enter your lastname*"),
    phoneNumber: Yup.object().shape({
      number: Yup.string()
        .min("9", "Must be 9 digits")
        .max("9", "Must be 9 digits")
        .required("Phone number is required"),
    }),
    email: Yup.string().email("Email is invalid").required("please enter your email*"),
    message: Yup.string().required("please enter your message*"),
  });
  const handleSubmit = async (values, { resetForm }) => {
    const enquiry = {
      firstName: values.firstName,
      lastName: values.lastName,
      email: values.email,
      phoneNumber: values.phoneNumber,
      message: values.message,
      raisedBy: values.raisedBy,
    };
    dispatch(sendEnquiry(enquiry));
    resetForm();
  };
  return (
    <main className="mt-10 md:mt-16">
      <MetaComponent title="Contact us" canonical="/explore/contactus">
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
      <div className="relative -z-1">
        <div className="h-98 md:h-104 w-full">
          <div className="bg-black  opacity-30 w-full h-full absolute" />
          <Image
            src="/assets/contact-us.jpg"
            alt="contact-poster"
            objectFit="cover"
            layout="fill"
            priority
            quality={98}
          />
        </div>
        <div
          className="absolute top-1/3 left-1/2 transform -translate-x-1/2 -translate-y-1/2
text-white text-center"
        >
          <h1 className="font-medium font-serif text-6xl md:text-8xl whitespace-nowrap">
            Contact Us
          </h1>
          {/* <h2 className="block my-4 font-normal font-sans text-3xl">let's get in touch!</h2> */}
        </div>
      </div>

      <div className="bg-white shadow-sm grid grid-cols-1  md:grid-cols-2 w-full md:w-10/12 mx-auto z-50 -mt-24 mb-9  rounded">
        <div className="contactus--left p-4 md:p-8">
          <div className="child-mb-2">
            <h2 className="font-medium font-serif md:ml-14 text-xl md:text-2xl capitalize whitespace-nowrap">
              let's get in touch!
            </h2>
            {/* <h3 className="text-zinc-500 md:text-sm text-xs md:md:text-base text-sm">
              Street name Ipsam, quis pariatur fugit illum ipsum recusandae esse voluptate quod,
              quaerat voluptatum facere doloribus corporis quae, harum unde similique quisquam
              repudiandae. Molestiae.
            </h3> */}
          </div>

          <div className="grid grid-cols-2 gap-2 mt-10  md:mt-4 md:p-2">
            <div className="hover:shadow-md p-3 border rounded-md">
              <MdLocationOn size={25} className="mb-4" />
              <h3 className="uppercase mb-2">address</h3>
              <h3 className="md:text-sm text-xs text-zinc-500">
                805/220 Collins St, Melbourne VIC 3000
              </h3>
            </div>

            <div className="hover:shadow-md p-3 border rounded">
              <MdChat size={25} className="mb-4" />
              <h3 className="uppercase mb-2">CHAT</h3>
              <h3 className="md:text-sm text-xs text-zinc-500">
                Click Floating <b>i</b> on right bottom to chat with us.
              </h3>
            </div>

            <div className="hover:shadow-md p-3 border rounded">
              <MdEmail size={25} className="mb-4" />
              <h3 className="uppercase mb-2">email</h3>

              <h3 className="md:text-sm text-xs text-zinc-500 break-words">
                support@arktastic.com
              </h3>
            </div>

            <div className="hover:shadow-md p-3 border rounded">
              <MdPhone size={25} className="mb-4" />
              <h3 className="uppercase mb-2">phone</h3>
              <h3 className="md:text-sm text-xs text-zinc-500">0403466471</h3>
            </div>
          </div>
        </div>

        <div className="contact--right p-6 md:m-9 shadow-md">
          <Formik
            initialValues={{
              firstName: "",
              lastName: "",
              email: "",
              phoneNumber: {
                number: "",
                countryCode: "+61",
              },
              message: "",
              raisedBy: "CONTACTFORM",
            }}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
          >
            <Form className="contactus__form__inputs row">
              <div className="mb-4">
                <label className="form-label" htmlFor="firstname">
                  first name
                </label>
                <Field className="form-input" id="firstname" type="text" name="firstName" />
                <ErrorMessage
                  className="md:text-base text-sm text-red-400 capitalize mb-1"
                  component="h5"
                  name="firstName"
                />
              </div>
              <div className="mb-4">
                <label className="form-label" htmlFor="lastname">
                  last name
                </label>
                <Field className="form-input" id="lastname" type="text" name="lastName" />
                <ErrorMessage
                  className="md:text-base text-sm text-red-400 capitalize mb-1"
                  component="h5"
                  name="lastName"
                />
              </div>
              <div className="mb-4">
                <label className="form-label" htmlFor="email">
                  Email
                </label>
                <Field id="email" className="form-input" type="text" name="email" />
                <ErrorMessage
                  className="md:text-base text-sm text-red-400 capitalize mb-1"
                  component="h5"
                  name="email"
                />
              </div>
              <div className="flex mb-4">
                <SelectField label="Code" name="phoneNumber.countryCode">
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
                  <label className="form-label" htmlFor="phone">
                    phone
                  </label>
                  <div className="relative">
                    <Field
                      placeholder="eg - 123 456 789"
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
              <div className="mb-4">
                <label className="form-label" htmlFor="message">
                  message
                </label>
                <Field
                  name="message"
                  className="form-input"
                  as="textarea"
                  id="message"
                  cols="30"
                  rows="10"
                />
                <ErrorMessage
                  className="md:text-base text-sm text-red-400 capitalize mb-1"
                  component="h5"
                  name="message"
                />
              </div>
              <div className="text-center flex items-center child-mb-2">
                <button
                  type="submit"
                  className="btn w-full mr-3 flex justify-center items-center btn--primary p-4"
                >
                  Send
                </button>
                <a
                  className="btn py-3 px-3 bg-green-300 flex justify-center items-center w-full  text-center"
                  href="https://api.whatsapp.com/send/?phone=0403466471&app_absent=0"
                >
                  <FaWhatsapp size={20} color="white" />
                </a>
              </div>
            </Form>
          </Formik>
        </div>
      </div>
    </main>
  );
};

export default contactus;
