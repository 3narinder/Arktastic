import { useEffect, useState, useRef } from "react";
import { useNavigate, Link } from "react-router-dom";
import { withRouter } from "../../middleware/withRouter";
import _ from "lodash";

import { useDispatch, useSelector } from "react-redux";

import { CKEditor } from "@ckeditor/ckeditor5-react";
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";

// components
// import FileUpload from "../../components/reusable/FileUpload/FileUpload";
import AlertMsg from "../../components/Layout/AlertMsg/AlertMsg";

// INPUT
import Dropzone from "../../components/reusable/Dropzone/Dropzone";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import { InputField, SelectField } from "../../components/reusable/InputField/InputField";

// redux
import { listproductDetails } from "../../redux/products/productActions";
import { listCategories, listDepartments } from "../../redux/category/categoryActions";

import Back from "../../components/reusable/Back/Back";
import Loader from "../../components/Layout/Loader";
import { v4 as uuidv4 } from "uuid";

import { viewMerchant } from "../../redux/merchant/merchantActions";
import { BACK_URI, CLIENT_URL } from "../../config/keys";
import axios from "axios";

const ProductUpdateScreen = ({ match, location }) => {
  const formRef = useRef();
  let history = useNavigate();
  const productId = match.params.id;
  let query = new URLSearchParams(location.search);
  const mid = query.get("mid");

  const [formErrors, setformErrors] = useState({});

  // const [editorState, setEditorState] = useState(EditorState.createEmpty());

  const [createEnabled, setcreateEnabled] = useState(true);

  const [sizeRows, setSizeRows] = useState([]);

  const [images, setimages] = useState([]);
  const [Discount, setDiscount] = useState("");
  const [files, setFiles] = useState([]);
  const [description, setDescription] = useState("");
  const [brand, setBrand] = useState("");
  const [productType, setproductType] = useState("");
  const [bb, setbb] = useState("");
  const [toUnapprove, settoUnapprove] = useState(false);
  const [approveError, setapproveError] = useState("");

  const dispatch = useDispatch();

  const userState = useSelector((state) => state.userState);
  const { userInfo } = userState;

  const merchantState = useSelector((state) => state.merchantState);
  const { merchant: merchantViaAdmin } = merchantState;

  const departmentState = useSelector((state) => state.departmentState);
  const { departments } = departmentState;

  const productDetails = useSelector((state) => state.productDetails);
  const { error, product, loading } = productDetails;

  const productUpdate = useSelector((state) => state.productUpdate);
  const { loading: loadingUpdate, error: errorUpdate, success: successUpdate } = productUpdate;

  const categoryState = useSelector((state) => state.categoryState);
  const { categories, loading: subLoading } = categoryState;

  // VALIDATION
  const validate = Yup.object({
    name: Yup.string().min(6, "Product name is too short").required("Product name is required"),
    brandSlug: Yup.string().required("Brand is required"),
    department: Yup.string().required("Department is required"),
    category: Yup.string().required("Category is required"),
    subcategory: Yup.string().required("Subcategory is required"),
    isDraft: Yup.boolean().required("Status is required"),
    rawPrice: Yup.number()
      .min(1, "price is too low")
      .max(100000, "price is too high")
      .required("price is required"),

    // year: Yup.number()
    //   .min(1960, "year is not compatible")
    //   .max(2021, "year cannot be in future")
    //   .required("year is required"),
    // weight: Yup.number()
    //   .min(2, "weight is too low")
    //   .max(5000, "weight is too high")
    //   .required("weight is required"),
    // productSku: Yup.string()
    //   .required("Sku is required")
    //   .min(3, "Sku must be greater than 3 characters"),
  });

  useEffect(() => {
    if (successUpdate) {
      setTimeout(() => {
        // window.location.reload();
        history.goBack();
      }, 1500);
    } else {
      dispatch(viewMerchant(mid));
      if (product?._id !== productId) {
        dispatch(listproductDetails(productId, mid && mid));
      } else {
        setDescription(product.description);
        settoUnapprove(product.isDraft);
        setimages([...product.images]);

        var i;
        for (i = 0; i < product.sizes.length; i++) {
          product.sizes[i].id = product.sizes[i]["_id"];
          delete product.sizes[i]._id;
        }
        setSizeRows([...product.sizes]);
        loadBrand();
        loadSubcategory();
      }
    }
  }, [productId, product, successUpdate]);

  useEffect(() => {
    dispatch(listDepartments());
  }, []);
  // console.log(categories);
  // console.log("PRODUCT----->", product);
  const categoriesSelector = (e) => {
    if (e.currentTarget.value === "") {
      formRef.current.values.subcategory = "";
    }
    dispatch(listCategories(e.currentTarget.value.toLowerCase()));
  };

  const loadSubcategory = () => {
    dispatch(listCategories(product && product.category.toLowerCase()));
  };

  const loadBrand = async () => {
    // setcreateEnabled(false);
    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };
    const { data } = await axios.get(
      `${BACK_URI}/brand/getsinglebrand/${product.brandSlug}`,
      config
    );
    if (data) {
      setbb(data.slug);
      setBrand(data.name);
      setproductType(data.brandType);
      setcreateEnabled(true);
    } else {
      setbb("");
    }
  };

  // VALIDATION
  const handleValidation = () => {
    let errors = {};
    let formIsValid = true;

    if (!description) {
      formIsValid = false;
      errors["description"] = "Cannot be empty";
    }

    const validation = sizeRows.every((item) => item.name && item.sku);

    if (_.isEmpty(sizeRows) || validation === false) {
      formIsValid = false;
      errors["sizeRows"] = "Sizes fields cannot be empty";
    }

    setformErrors(errors);
    return formIsValid;
  };

  const onSubmitHandler = (values) => {
    console.log("submit");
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
    // formRef.current.values.brandSlug = e;
    setbb(e);
    setcreateEnabled(false);
    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };
    const { data } = await axios.get(`${BACK_URI}/brand/getsinglebrand/${e}`, config);
    if (data) {
      setBrand(data.name);
      setproductType(data.brandType);
      setbb(data.slug);
      setcreateEnabled(true);
    }
  };

  const handleAddFields = () => {
    setSizeRows([...sizeRows, { id: uuidv4(), name: "", sku: "", quantity: 0 }]);
  };
  const handleAddOneSize = () => {
    setSizeRows([{ id: uuidv4(), name: "One Size", sku: "", quantity: 0 }]);
  };
  const handleRemoveFields = (e, id) => {
    e.preventDefault();
    if (sizeRows.length === 1) {
      return false;
    }
    const values = [...sizeRows];
    values.splice(
      values.findIndex((value) => value.id === id),
      1
    );
    setSizeRows(values);
  };
  const resetHandler = () => {
    // setSizeRows([{ id: uuidv4(), name: "", sku: "", quantity: 0 }]);
    // setDescription("");
  };

  return (
    <main>
      <Back to="/" />
      <div className="form-container">
        <Formik
          innerRef={formRef}
          enableReinitialize={true}
          initialValues={{
            name: product?.name,
            brandSlug: bb ? bb : "",
            season: product?.season,
            madein: product?.madein,
            department: product?.department,
            category: product && product.category?.toUpperCase(),
            subcategory: product && product.subcategory?.toUpperCase(),
            rawPrice: product?.rawPrice,
            discount: product?.discount,
            mrp: product?.mrp,
            price: product?.price,
            originalPrice: product?.originalPrice,
            year: product?.year,
            weight: product?.weight,
            discountDisplayLabel: product?.discountDisplayLabel,
            color: product?.color,
            productTag: product?.productTag,
            productSku: product?.productSku,
            articleAttributes: {
              height: product && product.articleAttributes?.height,
              composition: product && product.articleAttributes?.composition,
            },
            isDraft: product?.isDraft,
            isDraftReason: product?.isDraftReason,
          }}
          validationSchema={validate}
          onSubmit={(values) => {
            onSubmitHandler(values);
          }}
        >
          {(formik) => (
            <>
              <Form>
                {loading ? (
                  <Loader />
                ) : (
                  <div className="flex flex-col lg:flex-row">
                    {error && <AlertMsg type="error" msg={error} />}
                    {approveError && <AlertMsg type="error" msg={approveError} />}

                    <div className="lg:w-1/2 w-full px-1.5">
                      {/* CARD NAME AND BRAND */}
                      <div className="form-container--card">
                        <InputField disabled name="name" type="text" label="Product name" />

                        <SelectField
                          disabled
                          name="brandSlug"
                          label="Brand"
                          onChange={(e) => setBrandHandler(e.target.value)}
                          value={bb}
                        >
                          <option value="">select brand</option>

                          {merchantViaAdmin?.brands
                            .sort((a, b) =>
                              a.brandSlug > b.brandSlug ? 1 : b.brandSlug > a.brandSlug ? -1 : 0
                            )
                            .map((brand) => (
                              <option key={brand._id} value={brand.brandSlug}>
                                {brand.brandSlug}
                              </option>
                            ))}
                        </SelectField>
                      </div>

                      {/* CARD IMAGES */}
                      <div className="form-container--card">
                        <div className="mb-3">
                          <label htmlFor="brand" className="my-label">
                            Media:
                          </label>
                          {/* <FileUpload uploadImageTrigger={uploadImageTrigger} newproduct={newproduct} /> */}
                          <Dropzone
                            setFiles={setFiles}
                            setimages={setimages}
                            images={images}
                            disabled
                          />
                        </div>
                      </div>

                      {/* CARD DESCRIPTION */}
                      <div className="form-container--card">
                        <div className="mb-3">
                          <label htmlFor="" className="my-label">
                            Description
                          </label>
                          <CKEditor
                            editor={ClassicEditor}
                            data={description}
                            disabled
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
                          <span className="text-red-400">{formErrors["description"]}</span>
                        </div>
                      </div>

                      {/* CARD OPTIONALS */}
                      <div className="form-container--card">
                        {userInfo.role === "ROLE_ADMIN" && (
                          <>
                            <SelectField disabled name="productTag" label="Tag (optional)">
                              <option value="">Select Tag</option>
                              <option value="OFF">OFF</option>
                              <option value="EXCLUSIVE">EXCLUSIVE</option>
                              <option value="HOT">HOT</option>
                              <option value="NORMAL">NORMAL</option>
                              <option value="BEST PRICE">BEST PRICE</option>
                              <option value="NEW">NEW</option>
                            </SelectField>

                            {formik.values.productTag === "OFF" && (
                              <InputField disabled name="discount" type="text" label="Discount" />
                            )}
                          </>
                        )}
                        <InputField
                          disabled
                          name="season"
                          type="number"
                          label="Season (optional)"
                        />
                        <InputField
                          disabled
                          name="articleAttributes.composition"
                          type="text"
                          label="Composition (optional)"
                        />
                        <InputField disabled name="color" type="text" label="Color (optional)" />
                        <InputField
                          disabled
                          name="articleAttributes.height"
                          type="number"
                          label="Height in cm (optional)"
                        />
                      </div>
                    </div>

                    <div className="lg:w-1/2 w-full px-1.5">
                      {/* CARD SIZES */}
                      <div className="product-sizes">
                        <div className="product-sizes__header">
                          <div>
                            <h4>Manage Sizes</h4>
                            <p></p>
                          </div>
                          <div>
                            <a href="#!" className="text-primary uppercase mr-3">
                              One Size
                            </a>
                            <a href="#!">Add Size</a>
                            <a href="#!" className=" ml-2 mr-2">
                              remove
                            </a>
                          </div>
                        </div>
                        <div className="product-sizes__container">
                          <table>
                            <thead>
                              <tr>
                                <th>
                                  <h5>Size</h5>
                                </th>
                                <th>
                                  <h5>SKU</h5>
                                </th>
                                <th>
                                  <h5>Quantity</h5>
                                </th>
                                <th>
                                  <h5>remove</h5>
                                </th>
                              </tr>
                            </thead>
                            <tbody>
                              {sizeRows.map((row) => (
                                <tr key={row.id}>
                                  <td>
                                    <input
                                      disabled
                                      type="text"
                                      name="name"
                                      className={`my-input ${
                                        formErrors["sizeRows"] &&
                                        "border-solid border border-red-300"
                                      }`}
                                      value={row.name}
                                      onChange={(event) => handleChangeInput(row.id, event)}
                                    />
                                  </td>
                                  <td>
                                    <input
                                      disabled
                                      type="text"
                                      name="sku"
                                      className={`my-input ${
                                        formErrors["sizeRows"] &&
                                        "border-solid border border-red-300"
                                      }`}
                                      value={row.sku}
                                      onChange={(event) => handleChangeInput(row.id, event)}
                                    />
                                  </td>
                                  <td>
                                    <input
                                      disabled
                                      name="quantity"
                                      className={`my-input ${
                                        formErrors["sizeRows"] &&
                                        "border-solid border border-red-300"
                                      }`}
                                      value={row.quantity}
                                      type="number"
                                      min="0"
                                      max="1000"
                                      onChange={(event) => handleChangeInput(row.id, event)}
                                    />
                                  </td>
                                  <td>
                                    <button
                                      onClick={(e) => handleRemoveFields(e, row.id)}
                                      className="btn"
                                    >
                                      x
                                    </button>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                          <span className="text-red-400">{formErrors["sizeRows"]}</span>
                        </div>
                      </div>

                      <div className="form-container--card bg-cream">
                        {userInfo.role === "ROLE_ADMIN" ? (
                          <SelectField disabled name="isDraftReason" label="Status">
                            <optgroup label="APPROVE OPTIONS">
                              <option value="">PRODUCT IS APPROVED</option>
                            </optgroup>
                            <optgroup label="UNAPPROVE OPTIONS">
                              <option value="NEWLY_CREATED">ITS IS NEWLY CREATED</option>
                              <option value="RAW_PRICE_REMOVED">PRICE HAS BEEN REMOVED</option>
                              <option value="RAW_PRICE_CHANGED">PRICE HAS BEEN CHANGED</option>

                              <option value="PROBLEM_WITH_PRODUCT_METADATA">
                                PROBLEM WITH DATA
                              </option>
                              <option value="PROBLEM_WITH_PRODUCT_IMAGES">
                                PROBLEM WITH IMAGES
                              </option>
                              <option value="UNAPPROVED_BY_MERCHANT">UNAPPROVED BY MERCHANT</option>
                              <option value="TO_BE_PROVED">Ready to be approved</option>
                              <option value="MARK_DUPLICATE">Mark it as duplicate</option>
                              <option value="CHEAPER_IN_MARKET">Cheaper in market</option>
                            </optgroup>
                          </SelectField>
                        ) : (
                          <>
                            {product?.isDraftReason === "NEWLY_CREATED" ? (
                              <p>Waiting for Approval</p>
                            ) : product?.isDraftReason === "" || !product?.isDraftReason ? (
                              <SelectField disabled name="isDraftReason" label="Status">
                                <option value="" selected>
                                  Active
                                </option>
                                <option value="UNAPPROVED_BY_MERCHANT">DRAFT THIS PRODUCT</option>
                              </SelectField>
                            ) : product?.isDraftReason === "UNAPPROVED_BY_MERCHANT" ? (
                              <SelectField disabled name="isDraftReason" label="Status">
                                <option value="UNAPPROVED_BY_MERCHANT">Draft</option>
                                <option value="">ACTIVATE THIS PRODUCT</option>
                              </SelectField>
                            ) : (
                              <p>Temporary disabled by admin</p>
                            )}
                          </>
                        )}
                      </div>

                      {/* CARD DEPARTMENT, CAT, SUB */}
                      <div className="form-container--card">
                        <SelectField disabled name="department" label="department">
                          <option value="">Select Department</option>
                          <option value="MEN">Men</option>
                          <option value="WOMEN">Women</option>
                          <option value="UNISEX">Unisex</option>
                        </SelectField>

                        <SelectField
                          disabled
                          name="category"
                          label="Category"
                          onBlur={(e) => categoriesSelector(e)}
                        >
                          <option value="">Select Category</option>

                          {categories &&
                            categories.map((cat) => (
                              <option key={cat._id} value={cat.slug.toUpperCase()}>
                                {cat.name.toUpperCase()}
                              </option>
                            ))}

                          {/* <option value="">Select Category</option>

                            <option value="tops">tops</option>
                        <option value="bottoms">bottoms</option>
                        <option value="accessories">accessories</option>
                        <option value="footwear">footwear</option>
                        <option value="health-and-beauty">health-and-beauty</option>
                     <option value="ethnic-wear">ethnic-wear</option> */}
                        </SelectField>

                        <SelectField disabled name="subcategory" label="Subcategory">
                          {subLoading && <option>Loading...</option>}
                          {categories &&
                            categories.map((sub) => (
                              <option key={sub._id} value={sub.slug.toUpperCase()}>
                                {sub.name}
                              </option>
                            ))}
                        </SelectField>
                      </div>

                      {/* CARD PRICE */}
                      <div className="form-container--card">
                        <InputField
                          disabled
                          step=".001"
                          name="rawPrice"
                          min="0"
                          type="number"
                          label={userInfo.role === "ROLE_ADMIN" ? "rawPrice" : "price"}
                        />
                        {userInfo.role === "ROLE_ADMIN" && (
                          <>
                            <InputField
                              disabled
                              required
                              step=".001"
                              name="mrp"
                              min="0"
                              type="number"
                              label="MRP"
                            />
                            <InputField
                              disabled
                              required
                              step=".001"
                              name="originalPrice"
                              min="0"
                              type="number"
                              label="Original Price (DONOT CHANGE UNNECCESARY)"
                            />
                            <InputField
                              disabled
                              required
                              step=".001"
                              name="price"
                              min="0"
                              type="number"
                              label={product?.productTag === "OFF" ? "price (discounted)" : "price"}
                            />
                          </>
                        )}
                      </div>

                      {/* CARD YEAR */}
                      <div className="form-container--card">
                        <InputField disabled name="year" type="number" label="year" />
                        <InputField disabled name="weight" type="number" label="Weight (gm)" />
                      </div>

                      {/* CARD MEASUREMENTS */}
                      <div className="form-container--card">
                        <InputField disabled name="madein" type="text" label="Made in" />
                        <InputField disabled name="productSku" type="text" label="Sku" />
                      </div>
                    </div>
                  </div>
                )}
              </Form>
            </>
          )}
        </Formik>
      </div>
    </main>
  );
};

export default withRouter(ProductUpdateScreen);
