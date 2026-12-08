import { Formik, Form, Field, ErrorMessage } from "formik";
import { useDispatch } from "react-redux";
import * as Yup from "yup";
import { useRouter } from "next/router";

import { sendEnquiry } from "../../redux/enquiry/enquiry.actions";
import MetaComponent from "../../components/ReusableComponents/metacomponent/MetaComponent";
import { IoArrowBack } from "react-icons/io5";
import { SelectField } from "../../components/ReusableComponents/InputField/InputField";

const requestproduct = () => {
  const router = useRouter();
  const dispatch = useDispatch();

  const validationSchema = Yup.object({
    firstName: Yup.string().required("Please Enter Your Firstname"),
    lastName: Yup.string().required("Please Enter Your Lastname"),
    phoneNumber: Yup.object().shape({
      number: Yup.string()
        .min("9", "Must be 9 digits")
        .max("9", "Must be 9 digits")
        .required("Phone number is required"),
    }),
    email: Yup.string().required("Please Enter Your Email"),
    brandName: Yup.string().required("Please Enter Brand name"),
    aboutProduct: Yup.string().required("Please Enter About product"),
  });

  const handleSubmit = async (values, { resetForm }) => {
    const enquiry = {
      ...values,
    };
    dispatch(sendEnquiry(enquiry));
    resetForm();
  };

  return (
    <main>
      <MetaComponent canonical="/aboutus/requestproduct" title="Request a product">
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
      <div>
        <section className="mt-9 w-9/12 mx-auto ">
          <div className="mx-10">
            <span className="cursor flex items-center" onClick={() => router.back()}>
              <IoArrowBack className="mr-2" /> Go Back
            </span>
            <br />
            <h5 className="mt-3">Please enter details to request Product</h5>
          </div>

          <div className="mx-10">
            {/* <div className="col-12 policy__content__title">
            <h1 className="font-semibold fs">Request a Product</h1>
            <h3 className="mt-2">Please fill Details to raise request </h3>
          </div> */}

            <div>
              {/* <p className=" mb-3">
              <span className="__800">1:</span> Brand Name
            </p>
            <p >
              <span className="__800">2:</span> Product name or Type ( Full
              Description )
            </p> */}
              <Formik
                initialValues={{
                  firstName: "",
                  lastName: "",
                  email: "",
                  phoneNumber: {
                    number: "",
                    countryCode: "+61",
                  },
                  brandName: "",
                  aboutProduct: "",
                  raisedBy: "REQUESTFORM",
                }}
                validationSchema={validationSchema}
                onSubmit={handleSubmit}
              >
                <Form className="my-5 child-mb-4">
                  <div className="form-group flex">
                    <div className="firstname w-full mr-8">
                      <label htmlFor="" className="form-label">
                        First Name
                      </label>
                      <Field name="firstName" type="text" className="form-input" />
                      <ErrorMessage
                        component="h4"
                        className="text-red-500 md:text-sm text-xs"
                        name="firstName"
                      />
                    </div>
                    <div className="lastname w-full ">
                      <label htmlFor="" className="form-label">
                        Last Name
                      </label>
                      <Field type="text" className="form-input" name="lastName" />
                      <ErrorMessage
                        component="h4"
                        className="text-red-500 md:text-sm text-xs"
                        name="lastName"
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="" className="form-label">
                      Email Address
                    </label>
                    <Field type="text" className="form-input" name="email" />
                    <ErrorMessage
                      component="h4"
                      className="text-red-500 md:text-sm text-xs"
                      name="email"
                    />
                  </div>

                  <div className="mb-4">
                    <label className="form-label" htmlFor="phoneNumber.number">
                      Phone Number
                    </label>
                    <div className="flex">
                      <div className="mr-1 w-20">
                        <SelectField name="phoneNumber.countryCode">
                          <option value="+61">+61</option>
                          <option value="+64">+64</option>
                        </SelectField>
                      </div>
                      <div className="w-full">
                        <Field type="text" className="form-input" name="phoneNumber.number" />
                        <ErrorMessage
                          component="h4"
                          className="text-red-500 md:text-sm text-xs"
                          name="phoneNumber.number"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="" className="form-label">
                      Brand Name
                    </label>
                    <Field
                      type="text"
                      className="form-input"
                      placeholder="ex. gucci,rayban,nike"
                      name="brandName"
                    />
                    <ErrorMessage
                      component="h4"
                      className="text-red-500 md:text-sm text-xs"
                      name="brandName"
                    />
                  </div>

                  <div className="form-group flex flex-col">
                    <label htmlFor="" className="form-label">
                      About Product
                    </label>
                    <Field
                      className="form-input"
                      id=""
                      cols="30"
                      rows="10"
                      name="aboutProduct"
                      as="textarea"
                    />
                    <ErrorMessage
                      component="h4"
                      className="text-red-500 md:text-sm text-xs"
                      name="aboutProduct"
                    />
                  </div>

                  <div className="mt-3">
                    <button type="submit" className="btn btn--primary ">
                      send
                    </button>
                  </div>
                </Form>
              </Formik>
            </div>
          </div>
        </section>

        <section className="my-12 flex justify-around align-center flex-col text-center ">
          <h4>
            For any questions or notices, please &nbsp;
            <a className="__500 text-primary" href="/explore/contactus">
              contact us
            </a>
          </h4>
          <h4 className="font-semibold">Or mail us at support@arktastic.com</h4>
          <h4>Last update: 2 March 2021 © LegalVision ILP Pty Ltd</h4>
        </section>
      </div>
    </main>
  );
};

export default requestproduct;
