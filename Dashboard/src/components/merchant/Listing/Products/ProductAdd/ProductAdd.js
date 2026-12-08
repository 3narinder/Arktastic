import { useEffect, useState, useRef } from "react";
import _ from "lodash";

import { useDispatch, useSelector } from "react-redux";

import { CKEditor } from "@ckeditor/ckeditor5-react";
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";

// components
import Dropzone from "../../../../reusable/Dropzone/Dropzone";
import AlertMsg from "../../../../Layout/AlertMsg/AlertMsg";
import { v4 as uuidv4 } from "uuid";

// INPUT
import { Formik, Form } from "formik";
import * as Yup from "yup";
// redux
import { validateProduct } from "../../../../../redux/products/productActions";

import {
  listCategories,
  listDepartments,
  singleCategory,
} from "../../../../../redux/category/categoryActions";
import { MERCHANT_PRODUCT_CREATE_RESET } from "../../../../../redux/products/productTypes";
// import Dropzone from "../Dropzone";
import SavePanel from "../../../../reusable/SavePanel/SavePanel";
import {
  InputField,
  SelectField,
  SimpleInputField,
} from "../../../../reusable/InputField/InputField";
import { BACK_URI } from "../../../../../config/keys";
import axios from "axios";

const ProductAdd = () => {
  const formRef = useRef();

  const [createEnabled, setcreateEnabled] = useState(false);

  const [formErrors, setformErrors] = useState({});

  // sizes
  const [sizeRows, setSizeRows] = useState([
    { id: uuidv4(), name: "", sku: "", quantity: 0 },
  ]);

  const [brand, setBrand] = useState("");
  const [productType, setproductType] = useState("");

  const [categorySelected, setcategorySelected] = useState("");

  const [images, setimages] = useState([]);
  const [files, setFiles] = useState([]);

  const [description, setDescription] = useState("");

  // ------------ HOOKS --------------- //
  const dispatch = useDispatch();

  const userState = useSelector((state) => state.userState);
  const { userInfo, userData } = userState;

  const departmentState = useSelector((state) => state.departmentState);
  const { departments } = departmentState;

  const productCreate = useSelector((state) => state.productCreate);
  const { success, error, loading } = productCreate;

  const productValidate = useSelector((state) => state.productValidate);
  const {
    validation,
    error: validationError,
    loading: validationLoading,
  } = productValidate;

  const categoryState = useSelector((state) => state.categoryState);
  const { categories, category, loading: subLoading } = categoryState;

  // ============== FUNCTIONS ============== //

  // VALIDATION
  const validate = Yup.object({
    name: Yup.string()
      .min(6, "Product name is too short")
      .max(90, "Product name is too long")
      .required("Product name is required"),
    brandSlug: Yup.string().required("Brand is required"),
    department: Yup.string().required("Department is required"),
    // category: Yup.string().required("Category is required"),
    subcategory: Yup.string().required("Subcategory is required"),
    madein: Yup.string()
      .required("Made in is required")
      .min(3, "You cannot use short form"),
    isActive: Yup.boolean().required("Status is required"),
    rawPrice: Yup.number()
      .min(1, "price is too low")
      .max(10000, "price is too high")
      .required("price is required"),
    year: Yup.number()
      .min(1960, "year is not compatible")
      .max(2024, "year cannot be in future")
      .required("year is required"),
    weight: Yup.number()
      .min(0, "weight is too low")
      .max(5000, "weight is too high")
      .required("weight is required"),
    productSku: Yup.string()
      .required("Sku is required")
      .min(3, "Sku must be greater than 3 characters"),
    gtin: Yup.string()
      .min(8, "Gtin is too short")
      .max(14, "Gtin is cannot exceed than 14 characters"),
  });

  // categories populate
  useEffect(() => {
    dispatch(listDepartments());
  }, []);

  useEffect(() => {
    if (success) {
      dispatch({ type: MERCHANT_PRODUCT_CREATE_RESET });
      setDescription("");
      setimages([]);
      setFiles([]);
    }
  }, [success, error, formErrors]);

  // VALIDATION
  const handleValidation = () => {
    let errors = {};
    let formIsValid = true;

    if (!description) {
      formIsValid = false;
      errors["description"] = "Cannot be empty";
    }

    if (sizeRows.length <= 1) {
      if (sizeRows[0].name === "" || sizeRows[0].sku === "") {
        formIsValid = false;
        errors["sizeRows"] = "Sizes fields cannot be empty";
      }
    }

    setformErrors(errors);
    return formIsValid;
  };

  const departmentSelector = (e) => {
    if (e.currentTarget.value === "") {
      formRef.current.values.category = "";
    }
    dispatch(listCategories(e.currentTarget.value));
  };

  const onSubmitHandler = (values) => {
    let obj = {
      ...values,
      brand,
      productType,
      images,
      description,
      sizes: sizeRows,
    };
    obj.category = categorySelected;

    if (handleValidation()) {
      dispatch(validateProduct(obj));
    }
    // console.log(obj)
  };
  const resetHandler = () => {
    setSizeRows([{ id: uuidv4(), name: "", sku: "", quantity: 0 }]);
    setDescription("");
  };
  const handleChangeInput = (id, event) => {
    const newsizeRows = sizeRows.map((i) => {
      if (id === i.id) {
        i[event.target.name] = event.target.value;
      }
      return i;
    });

    setSizeRows(newsizeRows);
  };

  const setBrandHandler = async (e) => {
    formRef.current.values.brandSlug = e;
    setcreateEnabled(false);
    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };
    const { data } = await axios.get(
      `${BACK_URI}/brand/getsinglebrand/${e}`,
      config
    );
    if (data) {
      setBrand(data.name);
      setproductType(data.brandType);
      setcreateEnabled(true);
    }
  };

  const handleAddFields = () => {
    setSizeRows([
      ...sizeRows,
      { id: uuidv4(), name: "", sku: "", quantity: 0 },
    ]);
  };
  const handleAddOneSize = () => {
    setSizeRows([{ id: uuidv4(), name: "One Size", sku: "", quantity: 0 }]);
  };
  const handleRemoveFields = (id) => {
    const values = [...sizeRows];
    values.splice(
      values.findIndex((value) => value.id === id),
      1
    );
    setSizeRows(values);
  };
  const categorySelector = (cat) => {
    dispatch(singleCategory(cat.toLowerCase()));
    setcategorySelected(cat);
  };

  return (
    <div className="form-container">
      <Formik
        innerRef={formRef}
        initialValues={{
          name: "",
          brandSlug: "",
          season: "",
          madein: "",
          gender: "",
          department: "",
          category: "",
          subcategory: "",
          rawPrice: 0,
          year: 20,
          weight: 0,
          color: "",
          productSku: "",
          isActive: "",
          gtin: "",
        }}
        validationSchema={validate}
        onSubmit={(values) => {
          onSubmitHandler(values);
        }}
      >
        {(formik) => (
          <>
            <Form>
              {/* Content */}
              <div className="lg:flex-row flex-col flex justify-between mt-4">
                {error && <AlertMsg type="error" msg={error} />}
                {validation && (
                  <AlertMsg
                    type="error"
                    msg={`${validation} SKU code is already added by you for other product`}
                  />
                )}
                <div className="lg:w-1/2 w-80 md:w-full mx-auto">
                  {/* CARD NAME AND BRAND */}
                  <div className="p-6 shadow mb-5 rounded-lg mx-2 bg-white">
                    <InputField name="name" type="text" label="Product name" />
                    <SelectField
                      name="brandSlug"
                      label="Brand"
                      onChange={(e) => setBrandHandler(e.target.value)}
                    >
                      <option value="">select brand</option>
                      {userData.brands.map((brand) => (
                        <option key={brand._id} value={brand.brandSlug}>
                          {brand.brandSlug}
                        </option>
                      ))}
                    </SelectField>
                  </div>

                  {/* CARD IMAGES */}
                  <div className="p-6 shadow mb-5 rounded-lg mx-2 bg-white">
                    <div className="mb-3">
                      <label htmlFor="brand" className="my-label">
                        Media:
                      </label>
                      {/* <FileUpload uploadImageTrigger={uploadImageTrigger} newproduct={newproduct} /> */}
                      <Dropzone
                        setFiles={setFiles}
                        setimages={setimages}
                        images={images}
                      />
                    </div>
                  </div>

                  {/* CARD DESCRIPTION */}
                  <div className="p-6 shadow mb-5 rounded-lg mx-2 bg-white">
                    <div className="mb-3">
                      <label htmlFor="" className="my-label">
                        Description
                      </label>
                      <CKEditor
                        editor={ClassicEditor}
                        data={description}
                        config={{
                          toolbar: [
                            "heading",
                            "|",
                            "bold",
                            "italic",
                            "link",
                            "undo",
                            "redo",
                            "-",
                            "bulletedList",
                            "numberedList",
                            "blockQuote",
                          ],
                        }}
                        onReady={(editor) => {
                          // You can store the "editor" and use when it is needed.
                        }}
                        onChange={(event, editor) => {
                          const data = editor.getData();
                          setDescription(data);
                        }}
                      />
                      <span className="text-red-400">
                        {formErrors["description"]}
                      </span>
                    </div>
                  </div>

                  {/* CARD OPTIONALS */}
                  <div className="p-6 shadow mb-5 rounded-lg mx-2 bg-white">
                    {/* <SelectField name="productTag" label="Tag (optional)">
                            <option value="">Select Tag</option>
                            <option value="OFF" >OFF</option>
                            <option value="EXCLUSIVE">EXCLUSIVE</option>
                            <option value="HOT">HOT</option>
                            <option value="NORMAL">NORMAL</option>
                            <option value="BEST PRICE">BEST PRICE</option>
                          </SelectField>
                           */}
                    {formik.values.productTag === "OFF" && (
                      <InputField
                        name="discount"
                        type="text"
                        label="Discount"
                      />
                    )}
                    <InputField
                      name="gtin"
                      type="text"
                      label="UPC/EAN (optional)"
                    />
                    <InputField
                      name="season"
                      type="text"
                      label="Season (optional)"
                    />
                    <InputField
                      name="articleAttributes.composition"
                      type="text"
                      label="Composition (optional)"
                    />
                    <InputField
                      name="color"
                      type="text"
                      label="Color (optional)"
                    />
                    <InputField
                      name="articleAttributes.height"
                      type="number"
                      min="0"
                      label="Height in cm (optional)"
                    />
                  </div>
                </div>

                <div className="lg:w-1/2 w-full ml-3">
                  {/* CARD SIZES */}
                  <div className="pb-5 pt-4 pl-6 pr-6 shadow mb-5 rounded-lg bg-zinc-50">
                    <div className="border-solid border-b border-gray-100 py-3 flex justify-between items-center">
                      <h4 className="text-zinc-800 uppercase text-sm">
                        Manage Sizes
                      </h4>
                      <div>
                        <a
                          href="#!"
                          onClick={handleAddOneSize}
                          className="text-primary uppercase text-xs mr-3"
                        >
                          One Size
                        </a>
                        <a
                          href="#!"
                          className="underline text-xs"
                          onClick={handleAddFields}
                        >
                          Add Size
                        </a>
                        <a
                          href="#!"
                          onClick={handleRemoveFields}
                          className=" ml-2 mr-2 underline text-xs"
                        >
                          remove
                        </a>
                      </div>
                    </div>
                    <div className="py-2 px-2">
                      <table>
                        <thead className="text-left">
                          <tr>
                            <th>
                              <h5 className="text-sm">Size</h5>
                            </th>
                            <th>
                              <h5 className="text-sm">SKU</h5>
                            </th>
                            <th>
                              <h5 className="text-sm">Quantity</h5>
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {sizeRows.map((row) => (
                            <tr key={row.id}>
                              <td>
                                <SimpleInputField
                                  type="text"
                                  name="name"
                                  className={`my-input ${
                                    formErrors["sizeRows"] &&
                                    "border-solid border border-red-300"
                                  }`}
                                  value={row.name}
                                  onChange={(event) =>
                                    handleChangeInput(row.id, event)
                                  }
                                />
                              </td>
                              <td>
                                <SimpleInputField
                                  type="text"
                                  name="sku"
                                  className={`my-input ${
                                    formErrors["sizeRows"] &&
                                    "border-solid border border-red-300"
                                  }`}
                                  value={row.sku}
                                  onChange={(event) =>
                                    handleChangeInput(row.id, event)
                                  }
                                />
                              </td>
                              <td>
                                <SimpleInputField
                                  name="quantity"
                                  className={`my-input ${
                                    formErrors["sizeRows"] &&
                                    "border-solid border border-red-300"
                                  }`}
                                  value={row.quantity}
                                  type="number"
                                  min="0"
                                  max="1000"
                                  onChange={(event) =>
                                    handleChangeInput(row.id, event)
                                  }
                                />
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                      <span className="text-red-400">
                        {formErrors["sizeRows"]}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 shadow mb-5 rounded-lg mx-2 bg-white bg-cream">
                    <SelectField name="isActive" label="status">
                      <option value="">Select Status</option>
                      <option value={true}>Active</option>
                      <option value={false}>Draft</option>
                    </SelectField>
                  </div>

                  {/* CARD DEPARTMENT, CAT, SUB */}
                  <div className="p-6 shadow mb-5 rounded-lg mx-2 bg-white">
                    <SelectField name="gender" label="Gender">
                      <option value="">Select Gender</option>
                      <option value="men">Men</option>
                      <option value="women">Women</option>
                      <option value="unisex">Unisex</option>
                      <option value="kidswear">Kidswear</option>
                    </SelectField>

                    <SelectField
                      name="department"
                      label="Department"
                      onBlur={(e) => departmentSelector(e)}
                    >
                      <option selected disabled value="">
                        Select Department
                      </option>

                      {departments &&
                        departments.map((dep) => (
                          <option key={dep._id} value={dep.slug}>
                            {dep.name}
                          </option>
                        ))}

                      {/* <option value="tops">tops</option>
                        <option value="bottoms">bottoms</option>
                        <option value="accessories">accessories</option>
                        <option value="footwear">footwear</option>
                        <option value="health-and-beauty">health-and-beauty</option>
                         <option value="ethnic-wear">ethnic-wear</option> */}
                    </SelectField>

                    <SelectField
                      onChange={(e) => categorySelector(e.target.value)}
                      name="category"
                      label="Category"
                      required={true}
                      value={categorySelected}
                    >
                      <option selected disabled value="">
                        Select Category
                      </option>
                      {subLoading && <option>Loading...</option>}
                      {categories &&
                        categories?.map((cat) => (
                          <option key={cat._id} value={cat.slug}>
                            {cat.name}
                          </option>
                        ))}
                    </SelectField>

                    <SelectField name="subcategory" label="subcategory">
                      {subLoading && <option>Loading...</option>}
                      <option selected value="">
                        Select Subcategory
                      </option>

                      {category && category.subcategories?.length > 0 ? (
                        category.subcategories?.map((sub) => (
                          <option key={sub} value={sub}>
                            {sub}
                          </option>
                        ))
                      ) : (
                        <option value="">No Subcategory</option>
                      )}
                    </SelectField>
                    {/* <InputField
                      name="subcategory"
                      type="text"
                      label="SubCategory"
                      placeholder="eg.toner,lotion,smartwatch etc"
                    /> */}
                  </div>

                  {/* CARD PRICE */}
                  <div className="p-6 shadow mb-5 rounded-lg mx-2 bg-white">
                    <InputField name="rawPrice" type="number" label="Price" />
                  </div>

                  {/* CARD YEAR */}
                  <div className="p-6 shadow mb-5 rounded-lg mx-2 bg-white">
                    <InputField name="year" type="number" label="year" />
                    <InputField
                      name="weight"
                      type="number"
                      label="Weight (gm)"
                    />
                  </div>

                  {/* CARD MEASUREMENTS */}
                  <div className="p-6 shadow mb-5 rounded-lg mx-2 bg-white">
                    <InputField name="madein" type="text" label="Made in" />
                    <InputField name="productSku" type="text" label="Sku" />
                  </div>
                </div>
              </div>

              <SavePanel>
                <button
                  type="reset"
                  onClick={resetHandler}
                  className="btn--simple mr-2"
                >
                  Discard
                </button>
                <button
                  type="submit"
                  disabled={loading || !createEnabled}
                  className="btn--primary"
                >
                  Create Product
                </button>
              </SavePanel>
            </Form>
          </>
        )}
      </Formik>
    </div>
  );
};

export default ProductAdd;
