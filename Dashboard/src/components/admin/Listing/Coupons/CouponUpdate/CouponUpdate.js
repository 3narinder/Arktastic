import { useEffect, useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import DatePicker from "react-datepicker";
import { Formik, Field, Form, ErrorMessage } from "formik";
import * as Yup from "yup";
import "react-datepicker/dist/react-datepicker.css";
import moment from "moment";
import { getSingleCoupon, updateCoupon } from "../../../../../redux/Coupon/couponActions";
import Loader from "../../../../Layout/Loader";

const CouponUpdate = ({ cid }) => {
  const couponState = useSelector((state) => state.couponState);
  const { loading, coupon, error, success } = couponState;

  const dispatch = useDispatch();
  const formRef = useRef();
  const [startDate, setStartDate] = useState(null);
  const [expiryDate, setExpiryDate] = useState(null);

  useEffect(() => {
    if (coupon?._id !== cid) {
      dispatch(getSingleCoupon(cid));
    }
    setStartDate(moment(coupon?.startDate).toDate());
    setExpiryDate(moment(coupon?.expiryDate).toDate());
  }, [dispatch, coupon]);

  const validationSchema = Yup.object({
    name: Yup.string()
      .required("Please Enter Coupon Name ")
      .min(6, "coupon name must be at least 6 characters")
      .max(12, "coupon name cannot be at longer than 16 characters")
      .matches([], "* This field cannot contain blankspace"),
    couponType: Yup.string().required("Please Select Coupon Type "),
    message: Yup.string().required("please Enter Your Message"),
    // discount: Yup.number().required("Please Enter Discount "),
    allowedMaxDiscount: Yup.number()
      .min(0, "cannot be less than 0")
      .max(1000, "cannot be more than 1000")
      .required("please  Enter maxium Allowed Discount "),
    // startDate: Yup.date().required("Please Select Startdate"),
    // expiryDate: Yup.date().required("Please Select ExpiryDate"),
    discountAmount: Yup.number().min(1, "REQUIRED"),
    discountPercentage: Yup.number().min(1, "REQUIRED"),
    minCartAmount: Yup.number()
      .min(20, "cannot be less than 20")
      .required("Please Enter Minimum Cart Amount"),
    usageTimes: Yup.number()
      .min(1, "cannot be less than 1")
      .max(15, "cannot be more than 15")
      .required("Please Enter Usage Times"),
  });

  const handleSubmit = async (values, { resetForm }) => {
    const { couponType } = formRef.current.values;

    const coupon = {
      name: values.name,
      couponType: values.couponType,
      message: values.message,
      allowedMaxDiscount: values.allowedMaxDiscount,
      minCartAmount: values.minCartAmount,
      usageTimes: values.usageTimes,
      startDate: startDate,
      expiryDate: expiryDate,
    };
    if (couponType == "FLAT") {
      coupon.discountAmount = values.discountAmount;
    } else {
      coupon.discountPercentage = values.discountPercentage;
    }

    // console.log("final-Check-->",coupon);
    dispatch(updateCoupon(cid, coupon));
    // success && resetForm();
  };

  return (
    <div className="bg-white p-4">
      <h1 className="text-primary">{success}</h1>

      {loading ? (
        <div className="w-full h-full relative">
          <Loader />
        </div>
      ) : (
        <Formik
          innerRef={formRef}
          // enableReinitialize={true}
          initialValues={{
            name: coupon?.name,
            couponType: coupon?.couponType,
            message: coupon?.message,
            discountPercentage: coupon?.discountPercentage,
            discountAmount: coupon?.discountAmount,
            allowedMaxDiscount: coupon?.allowedMaxDiscount,
            minCartAmount: coupon?.minCartAmount,
            usageTimes: coupon?.usageTimes,
            // startDate:startDate,
          }}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          <Form autoComplete="off">
            <div className="flex flex-col lg:flex-row">
              <div className="lg:w-1/2 w-full px-1.5">
                <div className="mb-3">
                  <label htmlFor="" className="my-label">
                    Coupon Name:
                  </label>
                  <Field
                    type="text"
                    className="my-input"
                    placeholder="Enter coupon name"
                    name="name"
                  />
                  <ErrorMessage component="h4" className="text-red-400 text-xs" name="name" />
                </div>
                <div className="mb-3">
                  <label htmlFor="" className="my-label">
                    Coupon Type:
                  </label>
                  <Field
                    as="select"
                    className="my-input"
                    // value={collectionType}
                    // onChange={(e) => setcollectionType(e.target.value)}
                    name="couponType"
                    id=""
                  >
                    <option value="" aria-readonly={true}>
                      Select Type
                    </option>
                    <option value="FLAT">FLAT</option>
                    <option value="PERCENTAGE">PERCENTAGE</option>
                  </Field>
                  <ErrorMessage component="h4" className="text-red-400 text-xs" name="couponType" />
                </div>
                <div className="mb-3">
                  <label htmlFor="" className="my-label">
                    Message :
                  </label>
                  <Field
                    type="text"
                    className="my-input"
                    name="message"
                    placeholder="Ex. get 10% off on first order"
                  />
                  <ErrorMessage component="h4" className="text-red-400 text-xs" name="message" />
                </div>
                <div className="mb-3">
                  <label htmlFor="" className="my-label">
                    Usage Times:
                  </label>
                  <Field
                    type="number"
                    className="my-input"
                    name="usageTimes"
                    placeholder="Enter coupon name"
                  />
                  <ErrorMessage component="h4" className="text-red-400 text-xs" name="usageTimes" />
                </div>
              </div>
              <div className="lg:w-1/2 w-full px-1.5">
                <div>
                  <label htmlFor="" className="my-label">
                    Discount :{/* {`${coupon?.couponType == "FLAT" ? "Amount" : "Percentage"}`}: */}
                  </label>
                  <Field
                    type="number"
                    className="my-input"
                    placeholder="Ex. 10,20,50"
                    required
                    name={`${
                      coupon?.couponType == "FLAT" ? "discountAmount" : "discountPercentage"
                    }`}
                  />
                  <ErrorMessage
                    component="h4"
                    className="text-red-400"
                    name={`${
                      coupon?.couponType == "FLAT" ? "discountAmount" : "discountPercentage"
                    }`}
                  />
                </div>

                <div className="flex items-center justify-between mt-2">
                  <div className="w-full pr-1">
                    <label htmlFor="" className="my-label">
                      Max Allowed Discount :
                    </label>
                    <Field
                      type="number"
                      className="my-input"
                      placeholder="Ex. 50"
                      name="allowedMaxDiscount"
                    />
                    <ErrorMessage
                      component="h4"
                      className="text-red-400 text-xs"
                      name="allowedMaxDiscount"
                    />
                  </div>

                  <div className="w-full pl-1">
                    <label htmlFor="" className="my-label">
                      Min Cart Amount :
                    </label>
                    <Field
                      type="number"
                      className="my-input"
                      placeholder="Ex. $150"
                      name="minCartAmount"
                    />
                    <ErrorMessage
                      component="h4"
                      className="text-red-400 text-xs"
                      name="minCartAmount"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="w-full">
                    <label htmlFor="" className="my-label">
                      Start Date:
                    </label>

                    <DatePicker
                      className="my-input"
                      selected={startDate}
                      minDate={new Date()}
                      required
                      onChange={(date) => setStartDate(date)}
                      // name="startDate"
                      placeholderText="click to select date"
                    />
                  </div>

                  <div className="w-full">
                    <label htmlFor="" className="my-label">
                      Expire Date:
                    </label>

                    <DatePicker
                      className="my-input"
                      selected={expiryDate}
                      minDate={new Date()}
                      required
                      name="expiryDate"
                      onChange={(date) => setExpiryDate(date)}
                      placeholderText="click to select date"
                    />
                  </div>
                </div>
                <div className="mt-5">
                  <button className="btn--primary" type="submit">
                    Update Coupon
                  </button>
                </div>
              </div>
            </div>
          </Form>
        </Formik>
      )}
    </div>
  );
};

export default CouponUpdate;
