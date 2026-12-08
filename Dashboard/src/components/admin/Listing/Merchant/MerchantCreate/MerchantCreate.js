import React, { useEffect, useState } from "react";
import { createMerchant } from "../../../../../redux/merchant/merchantActions";
import { useDispatch, useSelector } from "react-redux";

import AlertMsg from "../../../../Layout/AlertMsg/AlertMsg";
import Loader from "../../../../Layout/Loader";

// tagsinput
import { WithContext as ReactTags } from "react-tag-input";
import _ from "lodash";
import { v4 as uuidv4 } from "uuid";
import {
  InputField,
  SelectField,
  SimpleInputField,
} from "../../../../reusable/InputField/InputField";

//formik
import { useRef } from "react";
import * as Yup from "yup";
import { Formik, Form } from "formik";

const KeyCodes = {
  comma: 188,
  enter: 13,
};

const delimiters = [KeyCodes.comma, KeyCodes.enter];

const MerchantCreate = () => {
  const [countryCode, setcountryCode] = useState("");

  const dispatch = useDispatch();

  const merchantState = useSelector((state) => state.merchantState);
  const { success, error, loading } = merchantState;

  // useEffect(() => {
  //   if (success) {
  //     AddedMerchant(true);
  //   }
  //   return () => {
  //     AddedMerchant(false);
  //   };
  // }, [success]);

  // VALIDATION

  const onSubmitHandler = (values) => {
    let obj = { ...values };

    obj.mainContact = {
      countryCode,
      number: values.mainContact,
    };

    obj.regPhoneNumber = {
      countryCode,
      number: values.regPhoneNumber,
    };

    obj.distPhoneNumber = {
      countryCode,
      number: values.distPhoneNumber,
    };

    dispatch(createMerchant(obj));

    console.log(obj);
  };

  const formRef = useRef();

  const validate = Yup.object({
    name: Yup.string()
      .required("Please Enter Merchant Name ")
      .min(2, "Merchant name must be at least 2 characters"),
    companyName: Yup.string()
      .required("Please Enter Company Name ")
      .min(2, "Company name must be at least 2 characters"),
    mainContact: Yup.number()
      .required("Please Enter Contact Number ")
      .min(9, "Company name must be at least 9 characters"),

    companyEmail: Yup.string().required("Please Enter valid Email "),
    payoutPeriod: Yup.number().required("Please Enter payout period "),
    currencyType: Yup.string().required("Please Enter type of currency "),
    expectedDeliveryStart: Yup.number().required("Please Select delivery start time "),
    expectedDeliveryEnd: Yup.number().required("Please Select delivery end time "),

    //register
    regPhoneNumber: Yup.number()
      .required("Please Enter Contact Number ")
      .min(9, "Company name must be at least 9 characters"),

    regCountry: Yup.string()
      .required("Please Enter Country ")
      .min(4, "Company name must be at least 4 characters"),

    regState: Yup.string()
      .required("Please Enter State ")
      .min(4, "Company name must be at least 4 characters"),

    regSuburb: Yup.string()
      .required("Please Enter Suburb ")
      .min(4, "Company name must be at least 4 characters"),

    regStreet: Yup.string()
      .required("Please Enter Street ")
      .min(4, "Company name must be at least 4 characters"),

    regZipcode: Yup.number()
      .required("Please Enter Zip code ")
      .min(4, "Company name must be at least 4 characters"),

    //distribution
    distPhoneNumber: Yup.number()
      .required("Please Enter distribution contact number ")
      .min(4, "Company name must be at least 4 characters"),

    distCountry: Yup.string()
      .required("Please Enter Country ")
      .min(4, "Company name must be at least 4 characters"),

    distState: Yup.string()
      .required("Please Enter State ")
      .min(4, "Company name must be at least 4 characters"),

    distSuburb: Yup.string()
      .required("Please Enter Suburb ")
      .min(4, "Company name must be at least 4 characters"),

    regStreet: Yup.string()
      .required("Please Enter Street ")
      .min(4, "Company name must be at least 4 characters"),

    distZipcode: Yup.number()
      .required("Please Enter Zip code ")
      .min(4, "Company name must be at least 4 characters"),
  });

  return (
    <div className="merchant-create  m-4">
      {error && <AlertMsg type="error" msg={error} />}

      {loading ? (
        <div className="w-full h-full relative">
          <Loader />
        </div>
      ) : (
        <Formik
          innerRef={formRef}
          initialValues={{
            name: "",
            companyName: "",
            mainContact: "",
            companyEmail: "",
            payoutPeriod: 30,
            currencyType: "",
            expectedDeliveryStart: 0,
            expectedDeliveryEnd: 0,
            // register
            regPhoneNumber: "",
            regCountry: "",
            regState: "",
            regSuburb: "",
            regStreet: "",
            regZipcode: "",

            //distribution
            distPhoneNumber: "",
            distCountry: "",
            distState: "",
            distSuburb: "",
            distStreet: "",
            distZipcode: "",
          }}
          validationSchema={validate}
          onSubmit={(values) => {
            onSubmitHandler(values);
          }}
        >
          {({ values }) => (
            <>
              <Form>
                {/* Basic info */}
                <div className="">
                  <h1 className="my-2 text-base tracking-wide text-zinc-500">Basic Information</h1>
                  <div className="flex flex-col lg:flex-row mt-4">
                    <div className="lg:w-1/2 p-4 md:rounded-md rounded-t-md bg-white w-full md:mr-4">
                      {/* name */}
                      <div className="mb-3">
                        <InputField
                          name="name"
                          type="text"
                          label="Name"
                          placeholder="Enter Merchant name"
                        />
                      </div>

                      {/* company name */}
                      <div className="mb-3">
                        <InputField
                          name="companyName"
                          type="text"
                          label="Company Name"
                          placeholder="Enter company name"
                        />
                      </div>

                      {/* E-mail */}
                      <div className="mb-3">
                        <InputField
                          name="companyEmail"
                          type="text"
                          label="Company Email(This will be used as your user name)"
                          placeholder="Enter company email"
                        />
                      </div>

                      {/* expected delivery */}
                      <div className="flex align-items-center mt-3">
                        <div className="md:-mt-0.5">
                          <SelectField
                            label="Expected Delivery (In days):"
                            name="expectedDeliveryStart"
                          >
                            <option value="" aria-readonly={true} selected disabled>
                              Select Days
                            </option>
                            {new Array(31).fill().map((key, index) => (
                              <option value={index + 1}>{index + 1}</option>
                            ))}
                          </SelectField>

                          {/* <label htmlFor="" className="my-label">
                            Expected Delivery (In days):
                          </label>
                          <select
                            as="select"
                            className="my-input"
                            value={expectedDeliveryStart}
                            onChange={(e) => setexpectedDeliveryStart(e.target.value)}
                            name="payoutCalculationType"
                            id=""
                          >
                            <option value="" aria-readonly={true} selected disabled>
                              Select Days
                            </option>
                            {new Array(31).fill().map((key, index) => (
                              <option value={index + 1}>{index + 1}</option>
                            ))}
                          </select>
                          <p className="text-red-400">{formErrors["expectedDelivery"]}</p> */}
                        </div>

                        <h4 className="text-upper mx-4 text-zinc-500 text-sm my-auto">to</h4>

                        <div className="md:w-48 mt-3.5">
                          <SelectField label="" name="expectedDeliveryEnd">
                            <option value="" aria-readonly={true} selected disabled>
                              Select Days
                            </option>
                            {new Array(31).fill().map((key, index) => (
                              <option value={index + 1}>{index + 1}</option>
                            ))}
                          </SelectField>
                        </div>

                        {/* <div className="ml-1 mt-5">
                          <select
                            as="select"
                            className="my-input"
                            value={expectedDeliveryEnd}
                            onChange={(e) => setexpectedDeliveryEnd(e.target.value)}
                            name="payoutCalculationType"
                            id=""
                          >
                            <option value="" aria-readonly={true} selected disabled>
                              Select Days
                            </option>
                            {new Array(31).fill().map((key, index) => (
                              <option value={index + 1}>{index + 1}</option>
                            ))}
                          </select>
                          <p className="text-red-400">{formErrors["expectedDelivery"]}</p>
                        </div> */}
                      </div>
                    </div>

                    <div className="lg:w-1/2 md:p-4 px-4 pb-4 md:rounded-md rounded-b-md bg-white w-full">
                      {/* contact */}

                      <SimpleInputField
                        type="text"
                        label="Country code"
                        name="country code"
                        value={countryCode}
                        required
                        onChange={(e) => setcountryCode(e.target.value)}
                      />

                      <InputField
                        name="mainContact"
                        type="number"
                        label="Contact Number"
                        placeholder="Enter contact number"
                      />
                      {/* payout */}
                      <InputField
                        name="payoutPeriod"
                        type="number"
                        label="payout Period"
                        placeholder="Enter payout period"
                      />
                      {/* currency */}
                      <div className="mb-3">
                        <InputField
                          name="currencyType"
                          type="text"
                          label="Currency Type: ( ISO FORMAT ONLY)"
                          placeholder="Enter currency type"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* assign delivery agent */}
                {/* <div>
            <h1 className="my-2 text-sm">Assign Delivery Agents</h1>
          </div>
          <div className="flex flex-col lg:flex-row mb-7">
            <div className="col-md-12">
              <div className="mb-3">
                <label htmlFor="" className="my-label">
                  Add Delivery Agents:
                </label>

                <ReactTags
                  tags={deliveryAgent}
                  suggestions={suggestions}
                  handleDelete={handleDelete}
                  handleAddition={handleAddition}
                  handleDrag={handleDrag}
                  delimiters={delimiters}
                />
                <p className="text-red-400">{formErrors["deliveryAgent"]}</p>
              </div>
            </div>
          </div> */}

                {/* register office address */}
                <div className="mt-6">
                  <h1 className="my-2 text-base tracking-wide text-zinc-500">
                    Registered Office Address
                  </h1>

                  <div className="flex flex-col lg:flex-row mt-4">
                    <div className="w-full lg:w-1/2 p-4 rounded-md bg-white md:mr-4">
                      <div className="mb-3">
                        <InputField
                          name="regPhoneNumber"
                          type="number"
                          label="Contact number"
                          placeholder="Enter contact number"
                        />
                      </div>

                      <div className="mb-3">
                        <InputField
                          name="regCountry"
                          type="text"
                          label="Country"
                          placeholder="ex: Australia"
                        />
                      </div>

                      <div className="mb-3">
                        <InputField
                          name="regState"
                          type="text"
                          label="State"
                          placeholder="ex: Victoria"
                        />
                      </div>
                    </div>

                    <div className="w-full lg:w-1/2 p-4 rounded-md bg-white">
                      <div className="mb-3">
                        <InputField
                          name="regSuburb"
                          type="text"
                          label="Suburb/City"
                          placeholder="ex:North Melbourne"
                        />
                      </div>

                      <div className="mb-3">
                        <InputField
                          name="regStreet"
                          type="text"
                          label="Street"
                          placeholder="ex:Curran Street"
                        />
                      </div>
                      <div className="mb-3">
                        <InputField
                          name="regZipcode"
                          type="number"
                          label="Zip Code"
                          placeholder="ex:12233"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* distribution address */}
                <div className=" mt-6">
                  <h1 className="my-2 text-base tracking-wide text-zinc-500">
                    Distribution Center Address
                  </h1>

                  <div className="flex flex-col lg:flex-row mt-4">
                    <div className="w-full lg:w-1/2 p-4 rounded-md bg-white md:mr-4">
                      <div className="mb-3">
                        <InputField
                          name="distPhoneNumber"
                          type="number"
                          label="Contact number"
                          placeholder="Enter contact number"
                        />
                      </div>
                      <div className="mb-3">
                        <InputField
                          name="distCountry"
                          type="text"
                          label="Country"
                          placeholder="Ex: Australia"
                        />
                      </div>

                      <div className="mb-3">
                        <InputField
                          name="distState"
                          type="text"
                          label="State"
                          placeholder="Ex: Victoria"
                        />
                      </div>
                    </div>

                    <div className="w-full lg:w-1/2 p-4 rounded-md bg-white">
                      <div className="mb-3">
                        <InputField
                          name="distSuburb"
                          type="text"
                          label="Suburb/City"
                          placeholder="ex: North Melbourne"
                        />
                      </div>
                      <div className="mb-3">
                        <InputField
                          name="distStreet"
                          type="text"
                          label="Street"
                          placeholder="ex: Curran Street"
                        />
                      </div>
                      <div className="mb-3">
                        <InputField
                          name="distZipcode"
                          type="number"
                          label="Zip Code"
                          placeholder="ex: 123456"
                        />
                      </div>
                      {/* <div className="mt-3">
                <button className="btn--primary">Create Merchant</button>
              </div> */}
                    </div>
                  </div>
                </div>

                {/* submit button */}
                <div className="mt-4 flex items-center justify-end">
                  <button type="submit" className="btn--primary">
                    Create Merchant
                  </button>
                </div>

                {/* Merchant payout and weight bracket */}
                {/* <div className="mt-4 border-t border-solid border-gray-100">
            <div className="flex flex-col lg:flex-row">
              <div className="lg:w-1/2 w-full px-1.5">
                {
                  <div className="weightbracket  mt-3">
                    <div className="weightbracket__heading flex justify-between">
                      <div>
                        <h5 className="lowercase text-md text-zinc-500">WEIGHT BRACKETS :</h5>
                      </div>
                      <div className="flex mr-3">
                        <p className="btn--secondary mr-1" onClick={handleAddFields}>
                          Add New Field
                        </p>
                        <p className="btn--secondary" onClick={handleRemoveFields}>
                          Remove Field
                        </p>
                      </div>
                    </div>
                    <div className="py-4 mt-2">
                      <table>
                        <thead>
                          <tr>
                            <th>
                              <h5 className="capitalize text-zinc-600 font-normal text-sm">
                                minimum
                              </h5>
                            </th>
                            <th>
                              <h5 className="capitalize text-zinc-600 font-normal text-sm">
                                maximum
                              </h5>
                            </th>
                            <th>
                              <h5 className="capitalize text-zinc-600 font-normal text-sm">
                                native Price
                              </h5>
                            </th>
                            <th>
                              <h5 className="capitalize text-zinc-600 font-normal text-sm">
                                aud Price
                              </h5>
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {weightBrackets?.map((weight, index) => (
                            <tr>
                              <td>
                                <input
                                  type="number"
                                  name="minWeight"
                                  className="my-input"
                                  required
                                  defaultValue={weight.minWeight}
                                  onChange={(e) => handleChangeBrackets(weight.id, e)}
                                />
                              </td>
                              <td>
                                <input
                                  type="number"
                                  name="maxWeight"
                                  className="my-input"
                                  required
                                  defaultValue={weight.maxWeight}
                                  onChange={(e) => handleChangeBrackets(weight.id, e)}
                                />
                              </td>
                              <td>
                                <input
                                  name="nativePrice"
                                  className="my-input"
                                  required
                                  defaultValue={weight.nativePrice}
                                  type="number"
                                  min="0"
                                  onChange={(e) => handleChangeBrackets(weight.id, e)}
                                />
                              </td>
                              <td>
                                <input
                                  name="audPrice"
                                  className="my-input"
                                  required
                                  defaultValue={weight.audPrice}
                                  type="number"
                                  min="0"
                                  onChange={(e) => handleChangeBrackets(weight.id, e)}
                                />
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                }
              </div>
              <div className="w-full lg:w-1/2 flex flex-col justify-around px-1">
                <div>
                  <label htmlFor="" className="my-label">
                    Merchant Payout Calculation Type :
                  </label>
                  <select
                    className="my-input "
                    value={payoutCalculationType}
                    onChange={(e) => setpayoutCalculationType(e.target.value)}
                    name="payoutCalculationType"
                    id=""
                  >
                    <option value="" aria-readonly={true} disabled>
                      Select Payout Type
                    </option>
                    <option value="MERCHANTBASED">MERCHANT BASED</option>
                    <option value="BRANDBASED">BRAND BASED</option>
                    <option value="COMPOSITE">COMPOSITE</option>
                  </select>
                </div>
                <div className="-mt-3">
                  <button className="btn--primary">Create Merchant</button>
                </div>
              </div>
            </div>
          </div> */}
              </Form>
            </>
          )}
        </Formik>
      )}
    </div>
  );
};

export default MerchantCreate;
