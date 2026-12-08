import { useRef } from "react";
import * as Yup from "yup";
import { Formik, Form } from "formik";
import { InputField, SelectField } from "../../../../reusable/InputField/InputField";

import Back from "../../../../reusable/Back/Back";
import { tagCreateAction } from "../../../../../redux/tag/tagActions";
const TagCreate = ({ dispatch }) => {
  // Hooks
  const formRef = useRef();

  const validate = Yup.object({
    name: Yup.string()
      .required("Please Enter Tag Name ")
      .min(2, "Tag name must be at least 2 characters")
      .max(12, "Tag name cannot be at longer than 12 characters"),
    color: Yup.string().required("Please Select Color"),
  });

  const onSubmitHandler = (values) => {
    dispatch(tagCreateAction(values));
  };

  return (
    <div className="p-2">
      <Back to="/tags" />
      <div>
        <Formik
          innerRef={formRef}
          initialValues={{
            name: "",
            color: "",
            tagType: "NORMAL",
            showOff: false,
            checkoutOff: 0,
            decreasePercentage: 0,
          }}
          validationSchema={validate}
          onSubmit={(values) => {
            onSubmitHandler(values);
          }}
        >
          {({ values }) => (
            <>
              <Form>
                <div className="lg:flex-row flex-col flex justify-between">
                  {/* {error && <AlertMsg type="error" msg={error} />} */}
                  <div className="lg:w-1/2 w-screen md:w-full mx-auto">
                    <div className="p-6 shadow bg-white mb-5 rounded-lg">
                      <InputField name="name" type="text" label="Name" />
                    </div>

                    <div className="py-8 px-6 shadow bg-white mb-5 rounded-lg">
                      <InputField
                        name="color"
                        style={{
                          color: values.color,
                          padding: 0.1,
                        }}
                        type="color"
                        label="Color"
                      />
                    </div>
                    <div className="p-6 shadow bg-white mb-5 rounded-lg">
                      <SelectField name="showOff" label="SHOW PERCENTAGE ?">
                        <option value={true}>True</option>
                        <option value={false}>False</option>
                      </SelectField>
                    </div>
                  </div>
                  <div className="lg:w-1/2 w-full ml-3">
                    <div className="p-6 shadow bg-white mb-5 rounded-lg">
                      <SelectField name="tagType" label="Type">
                        <option value="NORMAL">Normal</option>
                        <option value="CHECKOUT">Checkout</option>
                        <option value="SALE">Sale</option>
                      </SelectField>
                    </div>

                    {values?.tagType === "CHECKOUT" ? (
                      <div className="p-6 shadow bg-white mb-5 rounded-lg">
                        <InputField
                          name="checkoutOff"
                          type="number"
                          max="85"
                          min="5"
                          label="CHECKOUT PERCENTAGE (Checkout tag only)"
                        />
                      </div>
                    ) : values?.tagType === "SALE" ? (
                      <>
                        <div className="p-6 shadow bg-white mb-5 rounded-lg">
                          <SelectField name="decreaseField" label="Decrease By">
                            <option value="originalPrice">Price</option>
                            <option value="mrp">Mrp</option>
                          </SelectField>
                        </div>
                        <div className="p-6 shadow bg-white mb-5 rounded-lg">
                          <InputField
                            name="decreasePercentage"
                            type="number"
                            max="1"
                            min="0"
                            step="0.01"
                            label="DECREASE PRICES BY PERCENTAGE (0.0 - 1.0)"
                          />

                          {values?.decreaseField === "mrp" ? (
                            <p className="text-xxs">
                              Assume MRP is 400 & PRICE is 300.
                              <br />
                              Change: mrp (400) - (
                              <b>{(values.decreasePercentage * 100).toFixed(2)}</b> %) = New Price (
                              {((1 - values.decreasePercentage) * 400).toFixed(2)})
                              <br />
                              Now: With new Price, discount is{" "}
                              <b className="text-xs text-blue-600">
                                {(
                                  (1 - ((1 - values.decreasePercentage) * 400) / 400) *
                                  100
                                ).toFixed(2)}{" "}
                                %
                              </b>
                            </p>
                          ) : (
                            <p className="text-xxs">
                              Assume MRP is 400 & PRICE is 300
                              <br />
                              Change: price (300) - (
                              <b>{(values.decreasePercentage * 100).toFixed(2)}</b> %) = New Price (
                              {((1 - values.decreasePercentage) * 300).toFixed(2)})
                              <br />
                              Now: With new Price, discount is{" "}
                              <b className="text-xs text-blue-600">
                                {(
                                  (1 - ((1 - values.decreasePercentage) * 300) / 400) *
                                  100
                                ).toFixed(2)}{" "}
                                %
                              </b>
                            </p>
                          )}
                        </div>
                      </>
                    ) : null}
                  </div>
                </div>
                <button type="submit" className="btn--primary">
                  Save
                </button>
              </Form>
            </>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default TagCreate;
