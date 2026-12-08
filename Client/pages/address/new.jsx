import { useEffect, useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import Router from "next/router";
import { useRouter } from "next/router";
import Link from "next/link";
import { InputField, SelectField } from "../../components/ReusableComponents/InputField/InputField";

import MetaComponent from "../../components/ReusableComponents/metacomponent/MetaComponent";
import { createAddress, getProfile } from "../../redux/profile/profile.actions";
import GoBack from "../../components/ReusableComponents/go-back/GoBack";
import useGoogleMapsApi from "../../hooks/useGoogleMapsApi";
import { Form, Formik } from "formik";
import * as Yup from "yup";
import { ADDRESS_CREATE_RESET } from "../../redux/profile/profile.types";
import { isEmpty } from "../../helpers/lodash";

const newaddress = () => {
  // Hooks
  const dispatch = useDispatch();
  const router = useRouter();
  const inputRef = useRef();
  const formRef = useRef();
  const autocompleteRef = useRef();
  const googleMapsApi = useGoogleMapsApi();

  let { firsttime, manage, returnurl, cartsuccess } = router.query;

  const profileCreate = useSelector((state) => state.profileCreate);
  const { message, error } = profileCreate;

  const profileState = useSelector((state) => state.profileState);
  const { profile } = profileState;

  const auth = useSelector((state) => state.auth);
  const { customerInfo } = auth;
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
      "Waikato",
      "Chatham Islands Territory",
    ],
  });
  const [country, setcountry] = useState("Australia");
  const [countryCode, setcountryCode] = useState("+61");

  const [initialValues, setinitialValues] = useState({
    firsttime: firsttime ? true : false,
    addressUser: firsttime ? customerInfo.firstName + " " + customerInfo.lastName : "",
    phoneNumber: "",
    street: "",
    state: "",
    stateIso: "",
    zipcode: "",
    suburb: "",
  });

  // Load Google Address Validation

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
    setinitialValues({
      ...initialValues,
      firsttime: firsttime ? true : false,
      addressUser: firsttime ? customerInfo.firstName + " " + customerInfo.lastName : "",
    });
  }, [router.query]);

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

  const validate = Yup.object({
    firsttime: Yup.boolean(),
    addressUser: Yup.string().when("firsttime", {
      is: false,
      then: Yup.string().required("Must Enter User Name"),
    }),
    phoneNumber: Yup.string()
      .required("Phone number is required")
      .min("9", "Must be 9 digits")
      .max("9", "Must be 9 digits"),
    state: Yup.string().required("State is a required field"),
    street: Yup.string().required("Street is a required field"),
    suburb: Yup.string().required("Suburb is a required field"),
    zipcode: Yup.string().required("Zipcode is a required field"),
  });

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
      country: getAddressComp("country"),
    });
    setcountry(getAddressComp("country"));
  }

  useEffect(() => {
    if (firsttime?.length > 0 && message && !isEmpty(profile.address)) {
      dispatch({ type: ADDRESS_CREATE_RESET });

      Router.push({
        pathname: returnurl,
        query: {
          cartsuccess: cartsuccess,
        },
      });
    } else if (message) {
      Router.push({
        pathname: "/address/list",
        query: {
          manage,
          returnurl,
          cartsuccess,
        },
      });
    }
  }, [message, profile]);

  const handleNoSubmit = (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
    }
  };
  const onSubmitHandler = (values) => {
    const address = {
      ...values,
      country,
      phoneNumber: { number: values.phoneNumber, countryCode },

      countryIso: country == "Australia" ? "AU" : country == "New Zealand" ? "NZ" : "AU",
    };

    dispatch(createAddress(address));
  };

  return (
    <main className="mt">
      <MetaComponent noIndex title="New Address" canonical="/address/new">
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
      <div className="container my-8">
        {!firsttime && <GoBack />}
        <hr />
        {firsttime && <h4 className="my-6">Add your Address first</h4>}
        {firsttime ? (
          <div className="subtitle mb-4">Lets add your delivery address</div>
        ) : (
          <div className="my-6">Add Address</div>
        )}
        {error && <p className="text-red-500 md:text-sm text-xs">{error}</p>}
        <Formik
          innerRef={formRef}
          initialValues={initialValues}
          validationSchema={validate}
          enableReinitialize={true}
          onSubmit={(values) => {
            onSubmitHandler(values);
          }}
        >
          {({ values }) => (
            <Form>
              {!firsttime && (
                <InputField
                  label="Your full name"
                  placeholder="Please enter you full name"
                  name="addressUser"
                />
              )}
              <div className="form-group ">
                <label className="form-label whitespace-nowrap" htmlFor="phoneNumber">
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
                    <InputField placeholder="XXXXXXXXX" name="phoneNumber" type="number" />
                  </div>
                </div>
              </div>
              <div className="form-group">
                <label className="uppercase text-base" htmlFor="location">
                  Start Typing Here{" "}
                  <span className="md:text-sm text-xs font-semibold">(AutoComplete)</span>{" "}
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
              <div className="mt-12 mb-8">
                <p className="md:text-base text-sm text-zinc-600 text-center">OR</p>
                <h5 className="text-center text-base font-medium">Enter Manually</h5>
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
                  <option disabled value="">
                    Select State
                  </option>

                  {data[country].map((state) => (
                    <option key={state} value={state}>
                      {state}
                    </option>
                  ))}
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
              <div className="mt-2 flex items-center">
                <button type="submit" className="btn--black mr-2">
                  Save
                </button>

                {manage === "checkout" && (
                  <Link
                    href={{
                      pathname: "/cart",
                    }}
                  >
                    <button className="btn btn--font mr-2">Back to cart</button>
                  </Link>
                )}
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </main>
  );
};

export default newaddress;
