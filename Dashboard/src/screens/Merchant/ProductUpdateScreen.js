import { useEffect, useState, useRef, lazy } from "react";
import { Link, useLocation } from "react-router-dom";
import { RiEditBoxLine } from "react-icons/ri";
import { withRouter } from "../../middleware/withRouter";
import isEmpty from "lodash/isEmpty";

import { useDispatch, useSelector } from "react-redux";

import { CKEditor } from "@ckeditor/ckeditor5-react";
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";

// components
// import FileUpload from "../../components/reusable/FileUpload/FileUpload";

// INPUT
import Dropzone from "../../components/reusable/Dropzone/Dropzone";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import SavePanel from "../../components/reusable/SavePanel/SavePanel";
import {
  InputField,
  SelectField,
  SimpleInputField,
  TextAreaField,
} from "../../components/reusable/InputField/InputField";

// redux
import {
  updateProduct,
  listproductDetails,
  stockCheck,
} from "../../redux/products/productActions";
import {
  listCategories,
  listDepartments,
  singleCategory,
} from "../../redux/category/categoryActions";
import {
  createProductReview,
  getProductReview,
} from "../../redux/Reviews/reviewsActions";

import ReactPaginate from "react-paginate";

import Loader from "../../components/Layout/Loader";
import { v4 as uuidv4 } from "uuid";
import { viewMerchant } from "../../redux/merchant/merchantActions";
import { BACK_URI, CLIENT_URL } from "../../config/keys";
import PermissionWrapper from "../../config/PermissionWrapper";
import { useParams } from "react-router-dom";
import axios from "axios";
import { fakeReviewusers } from "../../config/FakeUsers";
import { Table } from "../../components/reusable/reuseableComponents/Table";
import {
  MArktasticUserId,
  MArktasticWatcherId,
  GiftArtasticUserId,
  merchantsArray,
} from "../../config/Reusable";
import RoutineProductAdd from "../../components/admin/Listing/Routines/RoutineProductAdd";

const MyModal = lazy(() =>
  import("../../components/reusable/reuseableComponents/MyModal")
);
const TableData = lazy(() =>
  import("../../components/reusable/reuseableComponents/TableData")
);
const AlertMsg = lazy(() =>
  import("../../components/Layout/AlertMsg/AlertMsg")
);

const ProductUpdateScreen = () => {
  const formRef = useRef();
  const params = useParams();
  const location = useLocation();

  const productId = params.id;
  let query = new URLSearchParams(location.search);
  const mid = query.get("mid");

  const [formErrors, setformErrors] = useState({});

  const [sizeRows, setSizeRows] = useState([]);

  const [images, setimages] = useState([]);
  const [files, setFiles] = useState([]);
  const [description, setDescription] = useState("");

  const [linkExists, setlinkExists] = useState("");
  const [editLink, seteditLink] = useState(false);
  const [permalink, setpermalink] = useState("");

  const [toUnapprove, settoUnapprove] = useState(false);
  const [approveError, setapproveError] = useState("");

  //review SYSTEM Hooks
  const [showreviews, setshowreviews] = useState(false);
  const [comment, setcomment] = useState(null);
  const [title, settitle] = useState(null);
  const [firstName, setfirstName] = useState(null);
  const [lastName, setlastName] = useState(null);

  const [isEnabled, setisEnabled] = useState(null);
  const [customer, setcustomer] = useState(null);
  const [rating, setrating] = useState(null);
  const [reviewmodal, setreviewmodal] = useState(false);

  const [categorySelected, setcategorySelected] = useState("");
  const [subcategorySelected, setsubcategorySelected] = useState("");

  //Article attributes hooks
  const [articleAttributes, setarticleAttributes] = useState({});

  //Specification attributes hooks
  const [specsFields, setspecsFields] = useState({});

  //pagination
  const [pagenumber, setpagenumber] = useState(1);

  function handlePageClick({ selected: selectedPage }) {
    setpagenumber(selectedPage + 1);
    dispatch(getProductReview(productId, pagenumber));
  }

  const dispatch = useDispatch();

  const userState = useSelector((state) => state.userState);
  const { userInfo, userData: merchant } = userState;

  const merchantState = useSelector((state) => state.merchantState);
  const { merchant: merchantViaAdmin } = merchantState;

  const departmentState = useSelector((state) => state.departmentState);
  const { departments } = departmentState;

  const productDetails = useSelector((state) => state.productDetails);
  const { error, product, loading, stocks } = productDetails;

  const productUpdate = useSelector((state) => state.productUpdate);
  const { error: errorUpdate, success: successUpdate } = productUpdate;

  const categoryState = useSelector((state) => state.categoryState);
  const { categories, category, loading: subLoading } = categoryState;

  const reviewsState = useSelector((state) => state.reviewsState);
  const { productReviews, totalReviews } = reviewsState;

  console.log(merchant);

  // VALIDATION
  const validate = Yup.object({
    name: Yup.string()
      .min(6, "Product name is too short")
      .max(90, "Product name is too long")
      .required("Product name is required"),
    brandSlug: Yup.string().required("Brand is required"),
    department: Yup.string().required("Department is required"),
    // subcategory: Yup.string().required("Subcategory is required"),
    isDraft: Yup.boolean().required("Status is required"),
    rawPrice: Yup.number()
      .min(1, "price is too low")
      .max(100000, "price is too high")
      .required("price is required"),
    gtin: Yup.string()
      .min(8, "Gtin is too short")
      .max(14, "Gtin is cannot exceed than 14 characters"),
    weight: Yup.number()
      .min(1, "weight is too low")
      .max(5000, "weight is too high")
      .required("weight is required"),
    // price: Yup.number().when(["mrp", "price"], {
    //   is: (mrp, price) => price > mrp,
    //   then: Yup.string().required("price must be more than mrp"),
    // }),
    originalPrice: Yup.number().when("mrp", (mrp, schema) => {
      return schema.test({
        test: (originalPrice) => !!mrp && originalPrice <= mrp,
        message: "Price must be less than MRP",
      });
    }),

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
    if (product && Object.keys(product)?.length > 0) {
      setDescription(product.description);
      settoUnapprove(product.isDraft);
      setimages([...product.images]);
      setarticleAttributes({ ...product.articleAttributes });
      setspecsFields({ ...product.specsFields });

      var i;
      for (i = 0; i < product.sizes.length; i++) {
        product.sizes[i].id = product.sizes[i]["_id"];
        delete product.sizes[i]._id;
      }
      setSizeRows([...product.sizes]);
      loadCategory(product.department, product.category);
      setsubcategorySelected(product.subcategory);
      setTimeout(() => {
        loadCheckPermaLink();
      }, 500);
    }
  }, [product]);

  // Success Update
  useEffect(() => {
    if (successUpdate) {
      setTimeout(() => {
        window.location.reload();
      }, 1500);
    }
  }, [successUpdate]);

  // Jugaad for watches stock check
  useEffect(() => {
    mid === MArktasticWatcherId && dispatch(stockCheck([productId]));
    if (product?._id !== productId) {
      dispatch(listproductDetails(productId, mid && mid));
    }
    if (userInfo.role === "ROLE_ADMIN") {
      dispatch(viewMerchant(mid));
    }
    dispatch(listDepartments());
  }, [productId]);

  const departmentSelector = (e) => {
    if (e.currentTarget.value === "") {
      formRef.current.values.category = "";
    }
    dispatch(listCategories(e.currentTarget.value.toLowerCase()));
  };

  const loadCategory = (department, cat) => {
    dispatch(listCategories(department.toLowerCase()));
    dispatch(singleCategory(cat.toLowerCase()));
    setcategorySelected(cat);
  };

  const categorySelector = (cat) => {
    dispatch(singleCategory(cat.toLowerCase()));
    setcategorySelected(cat);
    setspecsFields({});
    setarticleAttributes({});
  };

  const loadCheckPermaLink = async () => {
    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };
    const { data } = await axios.post(
      `${BACK_URI}/product/linkcheck`,
      {
        productId: product?._id,
        slug: formRef?.current?.values.slug
          .trim()
          .toLowerCase()
          .replace(/[^a-z0-9']+/gi, "-")
          .replace(/^-*|-*$/g, "")
          .replace(/'/gi, ""),
      },
      config
    );
    setlinkExists(data.message);
  };

  const updatePermaLink = async () => {
    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };
    const { data } = await axios.post(
      `${BACK_URI}/product/linkcheck`,
      {
        productId: product?._id,
        newSlug: formRef?.current?.values.slug
          .trim()
          .toLowerCase()
          .replace(/[^a-z0-9']+/gi, "-")
          .replace(/^-*|-*$/g, "")
          .replace(/'/gi, ""),
      },
      config
    );

    setlinkExists(data.message);

    if (data.message.includes("good")) {
      seteditLink(false);
      setpermalink(data.slug);
    }
  };

  // const markDuplicateHandler = async () => {
  //   const config = {
  //     headers: {
  //       Authorization: userInfo.token,
  //     },
  //   };
  //   await axios.post(
  //     `${BACK_URI}/product/markduplicate`,
  //     {
  //       productId: product?._id,
  //     },
  //     config
  //   );
  // };
  // VALIDATION
  const handleValidation = () => {
    let errors = {};
    let formIsValid = true;

    if (!description) {
      formIsValid = false;
      errors["description"] = "Cannot be empty";
    }

    const validation = sizeRows.every((item) => item.name && item.sku);

    if (isEmpty(sizeRows) || validation === false) {
      formIsValid = false;
      errors["sizeRows"] = "Sizes fields cannot be empty";
    }

    setformErrors(errors);
    return formIsValid;
  };

  const loadBrand = async (brandSlug) => {
    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };
    const { data } = await axios.get(
      `${BACK_URI}/brand/getsinglebrand/${brandSlug}`,
      config
    );
    return data;
  };
  const priceHandler = (obj, p) => {
    let o = { ...obj };
    if (p?.productTag?.tagType === "SALE") {
      o.price =
        (1 - p?.productTag?.decreasePercentage) *
        o[p?.productTag?.decreaseField];
    } else {
      o.price = o.originalPrice;
    }
    return o;
  };
  const onSubmitHandler = async (values) => {
    let obj = {
      ...product,
      ...values,
      images,
      description,
      sizes: sizeRows,
      slug: permalink
        ? permalink
        : formRef.current?.values.slug
            .trim()
            .toLowerCase()
            .replace(/[^a-z0-9']+/gi, "-")
            .replace(/^-*|-*$/g, "")
            .replace(/'/gi, ""),
      id: productId,
    };

    const { name } = await loadBrand(values.brandSlug);
    obj["brand"] = name;

    obj.itemType && (obj.itemType = obj.itemType.trim().toLowerCase());

    // DRAFT LOGIC
    if (!obj.isDraftReason || isEmpty(obj.isDraftReason)) {
      obj.isDraft = false;
      obj.isDraftReason = null;
    } else {
      obj.isDraft = true;
    }

    // ADMIN PRICE CONDITION
    if (userInfo.role === "ROLE_ADMIN") {
      if (
        (!obj.isDraftReason || obj.isDraftReason === "") &&
        obj.originalPrice < 1
      ) {
        setapproveError("You cannot approve without adding prices");
        return;
      }
    }

    // ATTRIBUTE FIELDS SETTING UP
    if (Object.keys(articleAttributes).length > 0) {
      Object.keys(articleAttributes).forEach((key) => {
        if (articleAttributes[key].length > 0) {
          obj.articleAttributes = {
            ...obj.articleAttributes,
            [key]: articleAttributes[key],
          };
        }
      });
    }
    if (Object.keys(specsFields).length > 0) {
      Object.keys(specsFields).forEach((key) => {
        if (specsFields[key].length > 0) {
          obj.specsFields = { ...obj.specsFields, [key]: specsFields[key] };
        }
      });
    }
    obj.category = categorySelected;
    obj.subcategory = subcategorySelected;

    let output = priceHandler(obj, product);
    if (handleValidation()) {
      setapproveError("");
      // delete obj.slug;

      dispatch(updateProduct(output, mid && mid));
      // console.log(output);
    }
  };

  const handleChangeInput = (id, event, t) => {
    const newsizeRows = sizeRows.map((i) => {
      if (id === i.id) {
        i[event.target.name] =
          t === "number" ? Number(event.target.value) : event.target.value;
      }
      return i;
    });

    setSizeRows(newsizeRows);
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

  const handleProductReviews = (id) => {
    setshowreviews(true);
    dispatch(getProductReview(id, pagenumber));
  };

  const submitHandler = (e) => {
    e.preventDefault();
    let finalObj = {
      productId: product._id,
      comment,
      title,
      rating,
    };

    if (isEnabled === "true") {
      finalObj.isEnabled = true;
    } else {
      finalObj.isEnabled = false;
    }

    let customerObj = fakeReviewusers[customer];

    finalObj.customer = {
      id: customerObj._id,
      firstName,
      lastName,
    };

    dispatch(createProductReview(finalObj));
  };

  return (
    <main>
      <div className="form-container  p-1 bg-zinc-100">
        <Formik
          innerRef={formRef}
          enableReinitialize={true}
          initialValues={{
            name: product?.name,
            brandSlug: product?.brandSlug,
            season: product?.season,
            madein: product?.madein,
            department: product?.department,
            gender: product?.gender,
            // subcategory:
            //   category?.subcategories?.length === 0 ? "" : product?.subcategory,
            // subcategory: product && product.category?.toUpperCase(),
            rawPrice: product?.rawPrice,
            // discount: product?.discount,
            mrp: product?.mrp,
            price: product?.price,
            originalPrice: product?.originalPrice,
            year: product?.year,
            weight: product?.weight,
            // discountDisplayLabel: product?.discountDisplayLabel,
            color: product?.color,
            // productTag: product?.productTag,
            productSku: product?.productSku,
            productType: "LIFESTYLE",
            seoFields: {
              metaTitle: product && product.seoFields?.metaTitle,
              metaDescription: product && product.seoFields?.metaDescription,
            },
            isDraft: product?.isDraft,
            isDraftReason: product?.isDraftReason,
            isActive: product?.isActive,
            googleShopFlag: product?.googleShopFlag,
            slug: product?.slug,
            gtin: product?.gtin,
            expectedDelivery: product?.expectedDelivery,

            // initially make slug with prefix in creation of product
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
                  <>
                    {error && <AlertMsg type="error" msg={error} />}
                    {errorUpdate && <AlertMsg type="error" msg={errorUpdate} />}
                    {approveError && (
                      <AlertMsg type="error" msg={approveError} />
                    )}
                    {userInfo.role === "ROLE_ADMIN" && (
                      <div className="pt-4 pb-5 flex  items-center bg-white justify-between w-full">
                        <div className="text-sm ml-2  p-3 w-full relative">
                          Permalink:
                          <span
                            className="text-blue-800 underline ml-2 cursor-pointer"
                            onClick={() => seteditLink(!editLink)}
                          >
                            {formRef?.current?.values?.slug
                              ?.trim()
                              .toLowerCase()
                              .replace(/[^a-z0-9']+/gi, "-")
                              .replace(/^-*|-*$/g, "")
                              .replace(/'/gi, "")}
                          </span>
                          {linkExists && (
                            <div className="flex items-center">
                              <p
                                className={`text-xs uppercase flex items-center ${
                                  linkExists.includes("good")
                                    ? "text-green-500"
                                    : "text-red-600"
                                }`}
                              >
                                {linkExists}
                              </p>
                            </div>
                          )}
                          {editLink && (
                            <div className="absolute flex bg-white shadow-lg px-8 py-2 -ml-3 w-full lg:w-2/3">
                              <div className="w-full">
                                <InputField name="slug" type="text" />
                              </div>
                              <div className="mt-1.5 ml-4">
                                <a
                                  onClick={updatePermaLink}
                                  className="h-10 btn--simple"
                                >
                                  check
                                </a>
                              </div>
                            </div>
                          )}
                        </div>
                        {/* <div className="mr-3">
                          <a
                            className="text-blue-400 whitespace-nowrap"
                            onClick={markDuplicateHandler}
                            href="#"
                          >
                            Mark Duplicate
                          </a>
                        </div> */}
                      </div>
                    )}
                    {userInfo.role === "ROLE_ADMIN" && (
                      <PermissionWrapper allowance="W_SEO">
                        <div className="mt-5">
                          <h5 className="ml-2">Meta Information</h5>
                          <div className="flex flex-wrap flex-col md:flex-row">
                            <div className="md:w-1/2 w-screen md:wd-full mx-auto">
                              <div className="p-6 shadow mb-5 rounded-lg mx-2 bg-white">
                                <InputField
                                  name="seoFields.metaTitle"
                                  type="text"
                                  label="Meta Title"
                                />
                              </div>
                            </div>

                            <div className="md:w-1/2 w-screen md:wd-full mx-auto">
                              <div className="p-6 shadow mb-5 rounded-lg mx-2 bg-white">
                                <TextAreaField
                                  name="seoFields.metaDescription"
                                  type="text"
                                  label="Meta Description"
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                      </PermissionWrapper>
                    )}
                    <div className="mt-5">
                      <h5 className="ml-2">General Information</h5>
                      <div className="flex flex-wrap flex-col md:flex-row w-screen md:w-auto">
                        <div className="lg:w-1/2 w-screen md:wd-full mx-auto">
                          {/* CARD NAME AND BRAND */}
                          <div className="p-6 shadow mb-5 rounded-lg mx-2 bg-white">
                            <InputField
                              name="name"
                              type="text"
                              label="Product name"
                            />

                            <SelectField name="brandSlug" label="Brand">
                              <option value="">select brand</option>
                              {userInfo.role === "ROLE_ADMIN" ? (
                                <>
                                  {merchantViaAdmin?.brands
                                    .sort((a, b) =>
                                      a.brandSlug > b.brandSlug
                                        ? 1
                                        : b.brandSlug > a.brandSlug
                                        ? -1
                                        : 0
                                    )
                                    .map((brand) => (
                                      <option
                                        key={brand._id}
                                        value={brand.brandSlug}
                                      >
                                        {brand.brandSlug}
                                      </option>
                                    ))}
                                </>
                              ) : (
                                <>
                                  {merchant.brands
                                    .sort((a, b) => a.brandSlug < b.brandSlug)
                                    .map((brand) => (
                                      <option
                                        key={brand._id}
                                        value={brand.brandSlug}
                                      >
                                        {brand.brandSlug}
                                      </option>
                                    ))}
                                </>
                              )}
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
                            <div className="mb-3 ck-fix">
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
                          {/* CARD YEAR */}
                          <div className="p-6 shadow mb-5 rounded-lg mx-2 bg-white">
                            <InputField
                              name="year"
                              type="number"
                              label="year"
                            />
                            <InputField
                              name="weight"
                              type="number"
                              label="Weight (gm)"
                            />
                          </div>
                          {/* CARD OPTIONALS */}
                          <div className="p-6 shadow mb-5 rounded-lg mx-2 bg-white">
                            {/* {userInfo.role === "ROLE_ADMIN" && (
                              <>
                                <SelectField name="productTag" label="Tag (optional)">
                                  <option value="">Select Tag</option>
                                  <option value="OFF">OFF</option>
                                  <option value="EXCLUSIVE">EXCLUSIVE</option>
                                  <option value="HOT">HOT</option>
                                  <option value="NORMAL">NORMAL</option>
                                  <option value="BEST PRICE">BEST PRICE</option>
                                  <option value="NEW">NEW</option>
                                </SelectField>

                                {formik.values.productTag === "OFF" && (
                                  <InputField name="discount" type="text" label="Discount" />
                                )}
                              </>
                            )} */}
                            <InputField
                              name="gtin"
                              type="text"
                              label="Gtin (optional) for ads"
                            />
                            <InputField
                              name="season"
                              type="number"
                              label="Season (optional)"
                            />
                            {/* area to fit height & composition */}
                            {/* <InputField
                              name="articleAttributes.composition"
                              type="text"
                              label="Composition (optional)"
                            /> */}
                            <InputField
                              name="color"
                              type="text"
                              label="Color (optional)"
                            />
                            {/* <InputField
                              name="articleAttributes.height"
                              type="number"
                              label="Height in cm (optional)"
                            /> */}
                          </div>
                          {/* CARD MEASUREMENTS */}
                          <div className="p-6 shadow mb-5 rounded-lg mx-2 bg-white">
                            <InputField
                              name="madein"
                              type="text"
                              label="Made in"
                            />
                            <InputField
                              name="productSku"
                              type="text"
                              label="Sku"
                            />
                          </div>

                          {/* <RoutineProductAdd product={product} /> */}
                        </div>

                        <div className="lg:w-1/2 w-full ">
                          {/* CARD SIZES */}
                          <div className="pb-5 pt-4 pl-6 pr-6 shadow mb-5 rounded-lg bg-white mx-2">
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
                                  className="underline text-xxs"
                                  onClick={handleAddFields}
                                >
                                  ADD SIZE
                                </a>
                                <a
                                  href="#!"
                                  className=" ml-2 mr-2 underline text-xxs"
                                  onClick={handleRemoveFields}
                                >
                                  REMOVE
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
                                    <th>
                                      <h5 className="text-sm">remove</h5>
                                    </th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {sizeRows.map((row) => (
                                    <tr key={row.id}>
                                      <td>
                                        <input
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
                                        <input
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
                                        <input
                                          name="quantity"
                                          className={`my-input ${
                                            formErrors["sizeRows"] &&
                                            "border-solid border border-red-300"
                                          }`}
                                          value={
                                            stocks
                                              ? stocks[productId][0].quantity
                                              : row.quantity
                                          }
                                          type="number"
                                          min="-50"
                                          max="1000"
                                          onChange={(event) =>
                                            handleChangeInput(
                                              row.id,
                                              event,
                                              "number"
                                            )
                                          }
                                        />
                                      </td>
                                      <td>
                                        <button
                                          onClick={(e) =>
                                            handleRemoveFields(e, row.id)
                                          }
                                          className="btn"
                                        >
                                          x
                                        </button>
                                      </td>
                                    </tr>
                                  ))}

                                  {/* {stocks
                                    ? stocks[productId].map((row) => (
                                        <tr key={row.id}>
                                          <td>
                                            <input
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
                                              name="quantity"
                                              className={`my-input ${
                                                formErrors["sizeRows"] &&
                                                "border-solid border border-red-300"
                                              }`}
                                              value={row.quantity}
                                              type="number"
                                              min="-50"
                                              max="1000"
                                              onChange={(event) =>
                                                handleChangeInput(row.id, event, "number")
                                              }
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
                                      ))
                                    : sizeRows.map((row) => (
                                        <tr key={row.id}>
                                          <td>
                                            <input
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
                                              name="quantity"
                                              className={`my-input ${
                                                formErrors["sizeRows"] &&
                                                "border-solid border border-red-300"
                                              }`}
                                              value={row.quantity}
                                              type="number"
                                              min="-50"
                                              max="1000"
                                              onChange={(event) =>
                                                handleChangeInput(row.id, event, "number")
                                              }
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
                                      ))} */}
                                </tbody>
                              </table>
                              <span className="text-red-400">
                                {formErrors["sizeRows"]}
                              </span>
                            </div>
                          </div>

                          <div className="p-6 shadow mb-5 rounded-lg mx-2 bg-white bg-cream">
                            {userInfo.role === "ROLE_ADMIN" ? (
                              <SelectField name="isDraftReason" label="Status">
                                <optgroup label="APPROVE OPTIONS">
                                  <option value="">PRODUCT IS APPROVED</option>
                                </optgroup>
                                <optgroup label="UNAPPROVE OPTIONS">
                                  <option value="NEWLY_CREATED">
                                    ITS IS NEWLY CREATED
                                  </option>
                                  <option value="RAW_PRICE_REMOVED">
                                    PRICE HAS BEEN REMOVED
                                  </option>
                                  <option value="RAW_PRICE_CHANGED">
                                    PRICE HAS BEEN CHANGED
                                  </option>

                                  <option value="PROBLEM_WITH_PRODUCT_METADATA">
                                    PROBLEM WITH DATA
                                  </option>
                                  <option value="PROBLEM_WITH_PRODUCT_IMAGES">
                                    PROBLEM WITH IMAGES
                                  </option>
                                  <option value="UNAPPROVED_BY_MERCHANT">
                                    UNAPPROVED BY MERCHANT
                                  </option>
                                  <option value="TO_BE_PROVED">
                                    Ready to be approved
                                  </option>
                                  <option value="MARK_DUPLICATE">
                                    Mark it as duplicate
                                  </option>
                                  <option value="CHEAPER_IN_MARKET">
                                    Cheaper in market
                                  </option>
                                </optgroup>
                              </SelectField>
                            ) : (
                              <>
                                {product?.isDraftReason === "NEWLY_CREATED" ? (
                                  <p>Waiting for Approval</p>
                                ) : product?.isDraftReason === "" ||
                                  !product?.isDraftReason ? (
                                  <SelectField
                                    name="isDraftReason"
                                    label="Status"
                                  >
                                    <option value="" selected>
                                      Active
                                    </option>
                                    <option value="UNAPPROVED_BY_MERCHANT">
                                      DRAFT THIS PRODUCT
                                    </option>
                                  </SelectField>
                                ) : product?.isDraftReason ===
                                  "UNAPPROVED_BY_MERCHANT" ? (
                                  <SelectField
                                    name="isDraftReason"
                                    label="Status"
                                  >
                                    <option value="UNAPPROVED_BY_MERCHANT">
                                      Draft
                                    </option>
                                    <option value="">
                                      ACTIVATE THIS PRODUCT
                                    </option>
                                  </SelectField>
                                ) : (
                                  <p>Temporary disabled by admin</p>
                                )}
                              </>
                            )}

                            {/* add here */}
                            <InputField
                              name="expectedDelivery"
                              type="text"
                              label="Expected delivery days"
                            />
                          </div>

                          {/* CARD PRICE */}
                          <div className="p-6 shadow mb-5 rounded-lg mx-2 bg-white">
                            {userInfo.role === "ROLE_ADMIN" && (
                              <>
                                <InputField
                                  name="currencyType"
                                  value={
                                    merchantViaAdmin?.currencyType ||
                                    "not available"
                                  }
                                  type="text"
                                  readOnly={true}
                                  label="Currency Type"
                                />
                                {product.merchant === MArktasticWatcherId && (
                                  <InputField
                                    name="audcurreny"
                                    value={(
                                      product?.rawPrice * 1.65 +
                                      70
                                    ).toFixed(2)}
                                    type="text"
                                    disabled={true}
                                    label="Rawprice in ( AUD )"
                                  />
                                )}
                              </>
                            )}

                            <InputField
                              step=".001"
                              name="rawPrice"
                              min="0"
                              type="number"
                              disabled={
                                userInfo.role === "ROLE_ADMIN"
                                  ? merchantsArray.includes(String(mid))
                                    ? false
                                    : true
                                  : userInfo.id === MArktasticUserId ||
                                    userInfo.id === GiftArtasticUserId
                                  ? false
                                  : true
                              }
                              label={
                                userInfo.role === "ROLE_ADMIN"
                                  ? "rawPrice"
                                  : "price"
                              }
                            />
                            {userInfo.role === "ROLE_ADMIN" && (
                              <PermissionWrapper allowance="W_PRICING">
                                <>
                                  <InputField
                                    required
                                    step=".001"
                                    name="mrp"
                                    min="0"
                                    type="number"
                                    label="MRP"
                                  />
                                  <InputField
                                    required
                                    step=".001"
                                    name="originalPrice"
                                    min="0"
                                    type="number"
                                    label="Price"
                                  />
                                  {product?.productTag?.tagType === "SALE" && (
                                    <div className="text-red-500 font-bold">
                                      <InputField
                                        step=".001"
                                        name="price"
                                        label={`Discounted price  - ${(
                                          (1 - product.price / product.mrp) *
                                          100
                                        ).toFixed(2)}% OFF`}
                                        readOnly
                                        min="0"
                                        type="number"
                                      />
                                    </div>
                                  )}
                                </>
                              </PermissionWrapper>
                            )}
                          </div>

                          {/* CARD DEPARTMENT, CAT, SUB */}
                          <div className="p-6 shadow mb-5 rounded-lg mx-2 bg-white">
                            <SelectField name="gender" label="Gender">
                              <option value="">Select Department</option>
                              <option value="MEN">Men</option>
                              <option value="WOMEN">Women</option>
                              <option value="UNISEX">Unisex</option>
                              <option value="KIDSWEAR">Kidswear</option>
                            </SelectField>

                            <SelectField
                              name="department"
                              label="Department"
                              onBlur={(e) => departmentSelector(e)}
                            >
                              <option value="">Select Department</option>

                              {departments &&
                                departments.map((dep) => (
                                  <option
                                    key={dep._id}
                                    value={dep.slug.toUpperCase()}
                                  >
                                    {dep.name.toUpperCase()}
                                  </option>
                                ))}
                            </SelectField>

                            <SelectField
                              onChange={(e) => categorySelector(e.target.value)}
                              name="category"
                              label="Category"
                              required={true}
                              value={categorySelected}
                            >
                              {subLoading && <option>Loading...</option>}
                              <option value="">Select Category</option>
                              {categories &&
                                categories.map((cat) => (
                                  <option
                                    key={cat._id}
                                    value={cat.slug.toUpperCase()}
                                  >
                                    {cat.name}
                                  </option>
                                ))}
                            </SelectField>

                            <SelectField
                              onChange={(e) =>
                                setsubcategorySelected(e.target.value)
                              }
                              value={subcategorySelected}
                              name="subcategory"
                              label="subcategory"
                            >
                              {subLoading && <option>Loading...</option>}
                              <option selected value={null}>
                                Select Subcategory
                              </option>

                              {category &&
                              category.subcategories?.length > 0 ? (
                                category.subcategories?.map((sub) => (
                                  <option key={sub} value={sub}>
                                    {sub}
                                  </option>
                                ))
                              ) : (
                                <option value="">No Subcategory</option>
                              )}
                            </SelectField>
                          </div>
                          {/*CARD ATTRIBUTES */}
                          {category?.primaryFields &&
                            Object.keys(category?.primaryFields).length > 0 && (
                              <div className="p-6 shadow mb-5 rounded-lg mx-2 bg-white">
                                <h5 className="uppercase text-sm text-zinc-500 mt-2">
                                  Filterable Fields:
                                </h5>
                                <div className="mt-3">
                                  {category?.primaryFields &&
                                    Object.keys(category?.primaryFields)
                                      .length !== 0 &&
                                    Object.keys(category?.primaryFields).map(
                                      (key) => (
                                        <SelectField
                                          key={key}
                                          name={`${key}`}
                                          label={key}
                                          value={articleAttributes[key]}
                                          onChange={(e) =>
                                            setarticleAttributes((prev) => ({
                                              ...prev,
                                              [key]: e.target.value,
                                            }))
                                          }
                                        >
                                          <option value="">Select Value</option>
                                          {category?.primaryFields[
                                            key
                                          ]?.values.map((v) => (
                                            <option key={v} value={v}>
                                              {v}
                                            </option>
                                          ))}
                                        </SelectField>
                                      )
                                    )}
                                </div>
                              </div>
                            )}
                          {category?.additionalFields &&
                            Object.keys(category?.additionalFields).length >
                              0 && (
                              <div className="p-6 shadow mb-5 rounded-lg mx-2 bg-white">
                                <h5 className="uppercase text-sm text-zinc-500 mt-2">
                                  Specifications (Non-Filterable) Fields:
                                </h5>
                                <div className="mt-3">
                                  {category?.additionalFields &&
                                    Object.keys(category?.additionalFields)
                                      .length !== 0 &&
                                    Object.keys(category?.additionalFields).map(
                                      (key) =>
                                        category?.additionalFields[key]?.values
                                          .length > 0 ? (
                                          <SelectField
                                            key={key}
                                            name={`${key}`}
                                            label={key}
                                            value={specsFields[key]}
                                            onChange={(e) =>
                                              setspecsFields((prev) => ({
                                                ...prev,
                                                [key]: e.target.value,
                                              }))
                                            }
                                          >
                                            <option value="">
                                              Select Value
                                            </option>
                                            {category?.additionalFields[
                                              key
                                            ]?.values.map((v) => (
                                              <option key={v} value={v}>
                                                {v}
                                              </option>
                                            ))}
                                          </SelectField>
                                        ) : (
                                          <SimpleInputField
                                            key={key}
                                            name={`${key}`}
                                            label={key}
                                            value={specsFields[key]}
                                            onChange={(e) =>
                                              setspecsFields((prev) => ({
                                                ...prev,
                                                [key]: e.target.value,
                                              }))
                                            }
                                          />
                                        )
                                    )}
                                </div>
                              </div>
                            )}
                        </div>
                      </div>
                    </div>
                    <div className="mx-2">
                      <div className="p-6 shadow mb-5 rounded-lg mx-2 bg-white ">
                        {userInfo.role === "ROLE_ADMIN" && (
                          <>
                            {!showreviews ? (
                              <div className="flex items-center flex-col justify-items-start">
                                <h3 className="text-zinc-500">
                                  Please Click Here To See Reviews
                                </h3>
                                <button
                                  className="btn mt-2 btn--primary lh-2"
                                  onClick={() =>
                                    handleProductReviews(product?._id)
                                  }
                                >
                                  show reviews
                                </button>
                              </div>
                            ) : (
                              <div>
                                <div className="flex justify-start ml-2 items-center mb-2">
                                  <h5></h5>
                                  <p
                                    className="btn--primary lh-2"
                                    onClick={() => setreviewmodal(true)}
                                  >
                                    Add Review
                                  </p>
                                </div>

                                <Table
                                  titles={[
                                    "#",
                                    "title",
                                    "comment",
                                    "approved",
                                    "rating",
                                  ]}
                                >
                                  {productReviews?.length <= 0 ? (
                                    <h1 className="w-100 mx-auto">
                                      No Reviews yet
                                    </h1>
                                  ) : (
                                    productReviews?.map((review, index) => (
                                      <TableData
                                        key={index}
                                        dataFields={[
                                          "title",
                                          "comment",
                                          "isEnabled",
                                          "rating",
                                        ]}
                                        data={review}
                                        statusFields={["isEnabled"]}
                                        index={index + 1}
                                      >
                                        <td className=" flex mt-6 items-center justify-center">
                                          <Link
                                            to={`/review/update/${review._id}`}
                                            target="_blank"
                                          >
                                            <RiEditBoxLine size={19} />
                                          </Link>
                                        </td>
                                      </TableData>
                                    ))
                                  )}
                                </Table>

                                <ReactPaginate
                                  previousLabel={"previous"}
                                  nextLabel={"next"}
                                  breakLabel={"..."}
                                  breakClassName={"break-me"}
                                  pageCount={totalReviews / 5}
                                  marginPagesDisplayed={2}
                                  pageRangeDisplayed={5}
                                  onPageChange={handlePageClick}
                                  containerClassName={"pagination"}
                                  subContainerClassName={"pages pagination"}
                                  activeClassName={"active"}
                                  forcePage={pagenumber - 1}
                                />
                              </div>
                            )}
                          </>
                        )}
                      </div>
                    </div>
                  </>
                )}
                <SavePanel>
                  <p className="text-xs mr-2">{product?.counter} Views</p>
                  <a
                    href={`${CLIENT_URL}details/${product?.slug}`}
                    target="_blank"
                    rel="noreferrer"
                    className="btn--simple mr-2"
                  >
                    Preview
                  </a>
                  {/* 
                  <button type="reset" onClick={resetHandler} className="btn--danger mr-2">
                    Discard
                  </button> */}
                  <button
                    disabled={
                      userInfo.role === "ROLE_ADMIN" &&
                      !linkExists.includes("good")
                    }
                    type="submit"
                    className="btn--primary"
                  >
                    Save Product
                  </button>
                </SavePanel>
              </Form>
            </>
          )}
        </Formik>

        {/* create review model  */}
        {reviewmodal && (
          <MyModal
            title={`create new review`}
            isOpen={reviewmodal}
            setIsOpen={setreviewmodal}
          >
            <div className="relative mt-3">
              <form onSubmit={submitHandler}>
                <div>
                  <div className="flex flex-col lg:flex-row ">
                    {/* <div className="absolute right-0 -top-5" onClick={() => setreviewmodal(false)}>
                    X
                  </div> */}
                    <div className="w-full lg:w-1/2 px-1">
                      <div className="mb-3">
                        <label htmlFor="" className="my-label">
                          Title:
                        </label>
                        <input
                          type="text"
                          className="my-input"
                          placeholder="Enter review title"
                          // defaultValue={review?.title}
                          onChange={(e) => settitle(e.target.value)}
                          required
                        />
                      </div>
                      <div className="mb-3">
                        <label htmlFor="" className="my-label">
                          Comment:
                        </label>
                        <textarea
                          type="text"
                          rows="5"
                          cols="50"
                          className="my-input"
                          placeholder="Enter review comment"
                          // defaultValue={review?.comment}
                          onChange={(e) => setcomment(e.target.value)}
                          required
                        />
                      </div>
                      <div className="mb-3">
                        <label htmlFor="" className="my-label">
                          firstName:
                        </label>
                        <input
                          type="text"
                          className="my-input"
                          placeholder="Enter userName"
                          // defaultValue={review?.title}
                          onChange={(e) => setfirstName(e.target.value)}
                          required
                        />
                      </div>
                      <div className="mb-3">
                        <label htmlFor="" className="my-label">
                          lastName:
                        </label>
                        <input
                          type="text"
                          className="my-input"
                          placeholder="Enter userName"
                          // defaultValue={review?.title}
                          onChange={(e) => setlastName(e.target.value)}
                          required
                        />
                      </div>
                    </div>
                    <div className="w-full lg:w-1/2 px-1">
                      <div className="mb-3">
                        <label htmlFor="" className="my-label">
                          Approved Review:
                        </label>
                        <select
                          className="my-input"
                          // defaultValue={review?.isEnabled}
                          onChange={(e) => setisEnabled(e.target.value)}
                          required
                          name="approved"
                          id=""
                        >
                          <option
                            value=""
                            selected
                            aria-readonly={true}
                            disabled
                          >
                            Select Type
                          </option>
                          <option value="true">APPROVED</option>
                          <option value="false">NOT APPROVED</option>
                        </select>
                      </div>
                      <div className="mt-3">
                        <label htmlFor="" className="my-label">
                          Rating Review:
                        </label>
                        <select
                          className="my-input"
                          // defaultValue={review?.isEnabled}
                          required
                          onChange={(e) => setrating(e.target.value)}
                          name="enabled"
                          id=""
                        >
                          <option
                            value=""
                            selected
                            aria-readonly={true}
                            disabled
                          >
                            Select Rating
                          </option>
                          <option value="1">1</option>
                          <option value="1.5">1.5</option>
                          <option value="2">2</option>
                          <option value="2.5">2.5</option>
                          <option value="3">3</option>
                          <option value="3.5">3.5</option>
                          <option value="4">4</option>
                          <option value="4.5">4.5</option>
                          <option value="5">5</option>
                        </select>
                      </div>
                      <div className="mt-3">
                        <label htmlFor="" className="my-label">
                          Select User:
                        </label>
                        <select
                          className="my-input"
                          // defaultValue={review?.isEnabled}
                          required
                          onChange={(e) => setcustomer(e.target.value)}
                          name="enabled"
                          id=""
                        >
                          <option
                            value=""
                            selected
                            aria-readonly={true}
                            disabled
                          >
                            Select user
                          </option>
                          {fakeReviewusers &&
                            fakeReviewusers.map((user, index) => (
                              <option key={index} value={index}>
                                {user._id}
                              </option>
                            ))}
                        </select>
                      </div>

                      <button className="mt-3 btn--primary lh-2" type="submit">
                        Create Review
                      </button>
                    </div>
                  </div>
                </div>
              </form>
            </div>
          </MyModal>
        )}
      </div>
    </main>
  );
};

export default withRouter(ProductUpdateScreen);
