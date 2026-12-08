// NEXT
import Link from "next/link";
import Router from "next/router";
import { useRouter } from "next/router";

import { useSelector, useDispatch } from "react-redux";
import CheckoutProgress from "../checkout-components/CheckoutProgress";
import dynamic from "next/dynamic";
import { AiFillQuestionCircle } from "react-icons/ai";
import useGoogleMapsApi from "../../../hooks/useGoogleMapsApi";
import { Form, Formik } from "formik";
import * as Yup from "yup";
import { InputField, SelectField } from "../../ReusableComponents/InputField/InputField";
import { useEffect, useRef, useState } from "react";
import { createAddress } from "../../../redux/profile/profile.actions";

const Spinner = dynamic(() => import("../../Layout/Spinner/Spinner"));

const CheckoutOrders = dynamic(() => import("../checkout-components/CheckoutOrders"), {
  ssr: false,
  loading: () => <Spinner />,
});

const CheckoutGuest = ({ cartItems }) => {
  // Hooks
  const router = useRouter();
  const dispatch = useDispatch();
  const inputRef = useRef();
  const formRef = useRef();
  const autocompleteRef = useRef();
  const googleMapsApi = useGoogleMapsApi();

  const [selectedMode, setselectedMode] = useState(null);

  const [showTip, setshowTip] = useState(null);

  const profileState = useSelector((state) => state.profileState);
  const { profile } = profileState;

  const paymentState = useSelector((state) => state.paymentState);
  const { token } = paymentState;

  const [data, setdata] = useState({
    Australia: [
      "New south wales",
      "Australian Capital Territory",
      "Northern Territory",
      "Queensland",
      "South Australia",
      "Tasmania",
      "Victoria",
      "Western Australia",
    ],

    "New Zealand": [
      "Auckland",
      "Bay of Plenty",
      "Canterbury",
      "Gisborne",
      "Hawke's Bay",
      "Marlborough",
      "Manawatu-Wanganui",
      "Nelson",
      "Northland",
      "Otago",
      "Southland",
      "Tasman",
      "Taranaki",
      "Wellington",
      "West Coast",
      "Chatham Islands Territory",
    ],
  });

  const [countryCode, setcountryCode] = useState("+61");

  const [country, setcountry] = useState("Australia");
  const [initialValues, setinitialValues] = useState({
    addressUser: "",
    email: "",
    phoneNumber: "",
    street: "",
    state: "",
    stateIso: "",
    zipcode: "",
    suburb: "",
  });

  const validate = Yup.object({
    firsttime: Yup.boolean(),
    addressUser: Yup.string().required("Name is required"),
    email: Yup.string().email("Invalid email format").required("Email is required"),
    phoneNumber: Yup.string()
      .required("Phone number is required")
      .min("9", "Must be 9 digits")
      .max("9", "Must be 9 digits"),
    state: Yup.string().required("State is a required field"),
    street: Yup.string().required("Street is a required field"),
    suburb: Yup.string().required("Suburb is a required field"),
    zipcode: Yup.string().required("Zipcode is a required field"),
  });

  const handleNoSubmit = (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
    }
  };

  //REDIRECT
  useEffect(() => {
    if (sessionStorage.getItem("localization")) {
      switch (sessionStorage.getItem("localization")) {
        case "Australia":
          setcountry(sessionStorage.getItem("localization"));
          setcountryCode("+61");
          break;

        case "New Zealand":
          setcountry(sessionStorage.getItem("localization"));
          setcountryCode("+64");
          break;

        default:
          setcountry("Australia");
          setcountryCode("+61");
          break;
      }
    }
    const { cartsuccess } = router.query;
    if (Number(token) !== Number(cartsuccess)) {
      Router.push("/cart");
    }
    setinitialValues({
      ...initialValues,
      ...profile.address,
    });

    setselectedMode(cartItems.shipmentMode);
  }, []);

  //GOOGLE ADDRESS API
  useEffect(() => {
    let countryShort = "au";
    if (country === "New Zealand") {
      countryShort = "nz";
      setcountryCode("+64");
    } else {
      countryShort = "au";
      setcountryCode("+61");
    }
    if (googleMapsApi) {
      autocompleteRef.current = new googleMapsApi.places.Autocomplete(inputRef.current, {
        componentRestrictions: { country: countryShort },
        fields: ["address_components"],
        types: ["address"],
      });
      autocompleteRef.current.addListener("place_changed", () => {
        const place = autocompleteRef.current.getPlace();
        fillInAddress(place);
      });
    }
  }, [googleMapsApi, country]);

  useEffect(() => {
    if (countryCode === "+61") {
      setcountry("Australia");
    } else {
      setcountry("New Zealand");
    }
  }, [countryCode]);

  //GOOGLE ADDRESS FORM AUTOFILL
  function fillInAddress(place) {
    const addressNameFormat = {
      subpremise: "short_name",
      street_number: "short_name",
      route: "long_name",
      locality: "long_name",
      administrative_area_level_1: "long_name",
      postal_code: "short_name",
      country: "long_name",
    };
    const getAddressComp = function (type) {
      for (const component of place.address_components) {
        if (component.types[0] === type) {
          return component[addressNameFormat[type]];
        }
      }
      return "";
    };

    setinitialValues({
      ...initialValues,
      phoneNumber: formRef?.current?.values?.phoneNumber,
      addressUser: formRef?.current?.values?.addressUser,
      email: formRef?.current?.values?.email,
      street: getAddressComp("subpremise")
        ? getAddressComp("subpremise") +
          "/" +
          getAddressComp("street_number") +
          " " +
          getAddressComp("route")
        : getAddressComp("street_number") + " " + getAddressComp("route"),
      state: getAddressComp("administrative_area_level_1"),
      zipcode: getAddressComp("postal_code"),
      suburb: getAddressComp("locality"),
    });
    setcountry(getAddressComp("country"));
  }

  const onSubmitHandler = (values) => {
    const address = {
      ...values,
      country,
      phoneNumber: { number: values.phoneNumber, countryCode },
      countryIso: country == "Australia" ? "AU" : country == "New Zealand" ? "NZ" : "AU",
    };
    let profile = {};
    profile.address = address;
    dispatch(createAddress(profile));
    router.push({
      pathname: "/checkout/address",
      query: {
        cartsuccess: token,
      },
    });
  };

  return (
    <div>
      <div>
        {/* <Breadcrum breadcrumObj={breadcrumObj} /> */}
        <CheckoutProgress title="Checkout &amp; Address" steps={2} />
        <div className="grid gap-10 md:grid-cols-2 mt-7 mb-9">
          <section className="md:w-11/12">
            <h5 className="capitalize font-medium  text-xl mb-6">
              Enter Your Contact & Address Details
            </h5>

            <section>
              <Formik
                innerRef={formRef}
                initialValues={initialValues}
                validationSchema={validate}
                enableReinitialize={true}
                onSubmit={(values) => {
                  onSubmitHandler(values);
                }}
              >
                {(formik) => (
                  <Form>
                    <section>
                      <h4 className="capitalize mt-5 font-medium text-zinc-800  text-base  mb-5">
                        contact Details
                      </h4>
                      <InputField
                        label="Full Name"
                        placeholder="Enter your fullname"
                        name="addressUser"
                      />
                      {/* <InputField
                        label="Last name"
                        placeholder="Enter your lastname"
                        name="addressUser"
                      /> */}
                      <div className="relative">
                        <InputField
                          label="Email"
                          placeholder="youremail@example.com"
                          name="email"
                          type="email"
                        />

                        {/* question mark msg on hover*/}
                        {/* <div className="absolute top-0 left-10">
                          <AiFillQuestionCircle
                            onMouseEnter={() => setshowTip(1)}
                            onMouseLeave={() => setshowTip(null)}
                            onClick={() => {
                              setshowTip(1);
                              setTimeout(() => {
                                setshowTip(null);
                              }, 3000);
                            }}
                            className="relative text-zinc-400"
                          />
                          {showTip == 1 && (
                            <h5 className="absolute left-5 bottom-2 rounded-br-lg rounded-tr-lg rounded-tl-lg w-52 break-words bg-zinc-100 md:text-base text-sm text-zinc-700 p-3 rounded shadow">
                              We’ll email you a receipt and send order updates to your email
                              address, your email address will not receive for any marketing emails.
                            </h5>
                          )}
                        </div> */}
                      </div>
                      <div className="relative">
                        <div className="form-group">
                          <label className="form-label" htmlFor="phoneNumber">
                            Phone Number
                          </label>
                          <div className="flex">
                            <SelectField
                              value={countryCode}
                              onChange={(e) => setcountryCode(e.target.value)}
                              name="countryCode"
                            >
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
                                name="phoneNumber"
                                type="number"
                              />
                            </div>
                          </div>
                        </div>

                        {/* question mark msg on hover */}
                        {/* <div className="absolute top-0 left-44">
                          <AiFillQuestionCircle
                            onMouseEnter={() => setshowTip(2)}
                            onMouseLeave={() => setshowTip(null)}
                            onClick={() => {
                              setshowTip(2);
                              setTimeout(() => {
                                setshowTip(null);
                              }, 2000);
                            }}
                            className="relative text-zinc-400"
                          />
                          {showTip == 2 && (
                            <h5 className="absolute left-5 bottom-2  rounded-br-lg rounded-tr-lg rounded-tl-lg w-52 break-words bg-zinc-100 md:text-base text-sm text-zinc-700 p-3 rounded shadow">
                              For a successful delivery, make sure your phone number is correct.
                            </h5>
                          )}
                        </div> */}
                      </div>
                    </section>
                    <section className="mt-10">
                      <h4 className="capitalize mt-5 font-medium text-zinc-800  text-base  mb-5">
                        Address Details{" "}
                        <span className="md:text-base text-sm text-zinc-600"> (Autocomplete)</span>
                      </h4>

                      <div className="form-group">
                        <label className="form-label" htmlFor="location">
                          Enter Your Address
                        </label>
                        <input
                          name="location"
                          autoComplete="off"
                          className="form-input"
                          placeholder="Start Typing Here..."
                          type="text"
                          ref={inputRef}
                          onKeyDown={handleNoSubmit}
                        />
                      </div>
                      <div>
                        <p className="md:text-base text-sm text-zinc-400 text-center my-8">OR</p>
                        <h5 className="text-start text-base font-medium mb-4">
                          Enter Address
                          <span className="md:text-base text-sm text-zinc-500"> (manual)</span>
                        </h5>
                      </div>
                      <div>
                        <InputField label="Street Address" name="street" />

                        <SelectField
                          onChange={(e) => setcountry(e.target.value)}
                          label="Country"
                          name="country"
                          value={country}
                        >
                          <optgroup label="Select Country">
                            <option key="australia" value="Australia">
                              Australia
                            </option>
                            <option key="newzealand" value="New Zealand">
                              New Zealand
                            </option>
                          </optgroup>
                        </SelectField>

                        <SelectField label="State" name="state">
                          <optgroup label="Select State">
                            {data[country].map((state) => (
                              <option key={state} value={state}>
                                {state}
                              </option>
                            ))}
                          </optgroup>
                        </SelectField>

                        <InputField
                          name="suburb"
                          label="Suburb"
                          placeholder="Ex: Burwood"
                          autoComplete="off"
                        />

                        <InputField
                          label="Post code"
                          name="zipcode"
                          placeholder="Enter a valid post code"
                        />
                      </div>
                    </section>
                    <div className="mt-2 flex items-center">
                      {/* <button type="submit" className="btn--black mr-2">
                        Save
                      </button> */}

                      {/* {manage === "checkout" && (
                        <Link
                          href={{
                            pathname: "/cart",
                          }}
                        >
                          <button className="btn btn--font mr-2">Back to cart</button>
                        </Link>
                      )} */}
                    </div>
                    <div className="my-7 flex justify-between items-center ml-1">
                      <Link href="/cart">
                        <button className="btn--outline whitespace-nowrap mr-2">
                          <span>Back to cart</span>
                        </button>
                      </Link>
                      {/* <Link
                href={{
                  pathname: "/checkout/confirmation",
                  query: {
                    cartsuccess: token,
                  },
                }}
              > */}
                      {/* <button
                className={`${
                  updateLoading && "pointer-events-none"
                } btn btn--black h-11 w-40 flex items-center justify-center`}
              >
                {updateLoading ? (
                  <AiOutlineLoading size={25} className="animate-spin" />
                ) : (
                  <span className="md:text-base text-sm">pay A${cartItems?.cartTotal.toFixed(2)}</span>
                )}
              </button> */}
                      {/* </Link> */}
                      <button
                        type="submit"
                        className="btn btn--black flex items-center justify-center"
                      >
                        <span className="md:text-base text-sm">Confirm & continue</span>
                      </button>
                    </div>
                  </Form>
                )}
              </Formik>
            </section>
          </section>
          <CheckoutOrders cartItems={cartItems} />
        </div>
      </div>
    </div>
  );
};

export default CheckoutGuest;
