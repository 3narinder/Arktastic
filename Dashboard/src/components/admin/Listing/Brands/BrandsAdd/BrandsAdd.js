import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Loader from "../../../../Layout/Loader";
import { createBrand } from "../../../../../redux/brand/brandActions";
import { InputField, SimpleInputField } from "../../../../reusable/InputField/InputField";
// tagsinput
import { WithContext as ReactTags } from "react-tag-input";

import { useRef } from "react";
import * as Yup from "yup";
import { Formik, Form } from "formik";

const KeyCodes = {
  comma: 188,
  enter: 13,
};
const delimiters = [KeyCodes.comma, KeyCodes.enter];

const BrandsAdd = () => {
  // hooks
  const dispatch = useDispatch();

  const brandState = useSelector((state) => state.brandState);
  const { brandAddedSuccess, loading, error } = brandState;

  // const [name, setname] = useState("");
  // const [poster, setposter] = useState("");
  // const [description, setdescription] = useState("");
  // const [brandType, setbrandType] = useState("");
  // const [brandCategories, setbrandCategories] = useState([]);
  // const [suggestions, setsuggestions] = useState([
  //   {
  //     id: "jumpers",
  //     text: "jumpers",
  //   },
  //   {
  //     id: "pants-chinos",
  //     text: "pants-chinos",
  //   },
  //   {
  //     id: "formal-shoes",
  //     text: "formal-shoes",
  //   },
  //   {
  //     id: "wallets",
  //     text: "wallets",
  //   },
  //   {
  //     id: "sweatshirts",
  //     text: "sweatshirts",
  //   },
  //   {
  //     id: "dresses",
  //     text: "dresses",
  //   },
  //   {
  //     id: "polos",
  //     text: "polos",
  //   },
  //   {
  //     id: "cardigans",
  //     text: "cardigans",
  //   },
  //   {
  //     id: "shirts",
  //     text: "shirts",
  //   },
  //   {
  //     id: "t-shirts",
  //     text: "t-shirts",
  //   },
  //   {
  //     id: "underwear-lingerie",
  //     text: "underwear-lingerie",
  //   },
  //   {
  //     id: "knitwares",
  //     text: "knitwares",
  //   },
  //   {
  //     id: "hoodies",
  //     text: "hoodies",
  //   },
  //   {
  //     id: "sunglasses",
  //     text: "sunglasses",
  //   },
  //   {
  //     id: "boots",
  //     text: "boots",
  //   },
  //   {
  //     id: "sandals",
  //     text: "sandals",
  //   },
  //   {
  //     id: "skirts",
  //     text: "skirts",
  //   },
  //   {
  //     id: "sneakers",
  //     text: "sneakers",
  //   },
  //   {
  //     id: "blazers",
  //     text: "blazers",
  //   },
  //   {
  //     id: "hair-styling",
  //     text: "hair-styling",
  //   },
  //   {
  //     id: "cosmetics",
  //     text: "cosmetics",
  //   },
  //   {
  //     id: "trackpants",
  //     text: "trackpants",
  //   },
  //   {
  //     id: "watches",
  //     text: "watches",
  //   },
  //   {
  //     id: "k-beauty",
  //     text: "k-beauty",
  //   },
  //   {
  //     id: "fragrances",
  //     text: "fragrances",
  //   },
  //   {
  //     id: "jackets",
  //     text: "jackets",
  //   },
  //   {
  //     id: "shorts",
  //     text: "shorts",
  //   },
  //   {
  //     id: "leggings",
  //     text: "leggings",
  //   },
  //   {
  //     id: "training-shoes",
  //     text: "training-shoes",
  //   },
  //   {
  //     id: "denims",
  //     text: "denims",
  //   },
  //   {
  //     id: "jeans",
  //     text: "jeans",
  //   },
  //   {
  //     id: "bags",
  //     text: "bags",
  //   },
  // ]);

  const formRef = useRef();

  const validate = Yup.object({
    name: Yup.string()
      .required("Please Enter brand Name ")
      .min(2, "Brand name must be at least 2 characters"),
  });

  const submitHandler = (values) => {
    let obj = { ...values };
    obj["isActive"] = true;
    obj["brandType"] = "LIFESTYLE";
    dispatch(createBrand(obj));

    console.log(values);
  };

  return (
    <div className="bg-white m-4 p-4 rounded-md">
      {error && <p className="text-red-400">{error}</p>}

      {loading ? (
        <div className="w-full h-full relative">
          <Loader />
        </div>
      ) : (
        <Formik
          innerRef={formRef}
          initialValues={{
            name: "",
          }}
          validationSchema={validate}
          onSubmit={(values) => {
            submitHandler(values);
          }}
        >
          {({ values }) => (
            <>
              <Form>
                <div className="w-full">
                  <div className="mb-3">
                    <InputField
                      name="name"
                      type="text"
                      label="Brand Name"
                      placeholder="Enter Brand name"
                    />
                  </div>

                  <button className="btn--primary" type="submit">
                    Save
                  </button>
                </div>
              </Form>
            </>
          )}
        </Formik>
      )}
    </div>
  );
};

export default BrandsAdd;
