import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import {
  // deleteCustomer,
  getCustomerDetails,
  updateCustomerDetails,
} from "../../../../../redux/customer/customerActions";
import { InputField, SelectField } from "../../../../reusable/InputField/InputField";
import { Formik, Form } from "formik";
import Loader from "../../../../Layout/Loader";
import Moment from "react-moment";
const CustomerRead = ({ cid }) => {
  // console.log(cid);
  const navigate = useNavigate();
  const customerList = useSelector((state) => state.customerList);
  const { loading, customer, error, success, updated } = customerList;
  // const {address,user} = customer;customer?.
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(getCustomerDetails(cid));
  }, []);

  // const handleDelete = (id) => {
  //   var answer = window.confirm("This Action Can't Be Undone Are You Sure");
  //   if (answer) {
  //     dispatch(deleteCustomer(id));
  //     history.goBack();
  //   }
  // };

  const onSubmitHandler = (values) => {
    const data = {
      ...values,
    };
    dispatch(updateCustomerDetails(cid, data));
  };

  return (
    <div className="py-5 px-4 bg-white">
      <div className="flex">
        {error && <h1 className="text-xs text-red-400">{error}</h1>}
        {/* <button className="btn--primary ml-auto leading-5" onClick={() => handleDelete(customer?._id)}>
          delete customer
        </button> */}
      </div>
      <small>
        <p>* marked as changeable</p>
      </small>
      <Formik
        enableReinitialize={true}
        initialValues={{
          email: customer?.customer?.user?.email,
          firstName: customer?.customer?.user?.firstName,
          lastName: customer?.customer?.user?.lastName,
          street: customer?.customer?.address?.street,
          suburb: customer?.customer?.address?.suburb,
          state: customer?.customer?.address?.state,
          country: customer?.customer?.address?.country,
          zipcode: customer?.customer?.address?.zipcode,
          isBanned: customer?.customer?.user?.isBanned,
          isFirstTime: customer?.customer?.user?.isFirstTime,
        }}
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
                  <div className="flex flex-col lg:flex-row">
                    <div className="w-full lg:w-8/12 px-1">
                      <div className="mt-2">
                        <div className="mb-3">
                          <InputField label="email" type="email" name="email" disabled={true} />
                        </div>
                        <div className="mt-6 mb-2">
                          <p>General information</p>
                        </div>
                        <div className="mb-3">
                          <InputField label="First name" type="text" name="firstName" />
                        </div>
                        <div className="mb-3">
                          <InputField label="Last name" type="text" name="lastName" />
                        </div>
                        <div className="mb-2 mt-6">
                          <p>Configration</p>
                        </div>
                        <div className="mb-3">
                          <SelectField name="isBanned" label="Banned">
                            <option value="true">YES</option>
                            <option value="false">NO</option>
                          </SelectField>
                        </div>
                        <div className="mb-3">
                          <SelectField disabled={true} name="isFirstTime" label="first time">
                            {/* <option value="">Select Department</option> */}
                            <option value="true">YES</option>
                            <option value="false">NO</option>
                          </SelectField>
                        </div>
                        <div className="mt-6 mb-2">
                          <p>Address</p>
                        </div>
                        <div className="mb-3">
                          <InputField label="Street *" type="text" name="street" />
                        </div>
                        <div className="mb-3">
                          <InputField label="City/Suburb *" type="suburb" name="suburb" />
                        </div>
                        <div className="mb-3">
                          <InputField label="State *" type="text" name="state" />
                        </div>
                        <div className="mb-3">
                          <InputField label="Country *" type="text" name="country" />
                        </div>
                        <div className="mb-3">
                          <InputField label="Pincode *" type="text" name="zipcode" />
                        </div>
                      </div>
                    </div>
                    <div className="w-full lg:w-4/12 pl-2">
                      <div className="mt-4">
                        <p>Status</p>

                        <div className="flex justify-between mt-2 bg-zinc-100 mb-2 p-4 rounded">
                          <h3>Joined:</h3>{" "}
                          <h3>
                            <Moment format="DD-MM-YYYY">{customer?.user?.createdAt}</Moment>
                          </h3>
                        </div>
                        <div className="bg-zinc-100 mb-2 p-4 rounded">
                          <div className="flex justify-between mt-2 ">
                            <h3>Reviews:</h3> <h3>2</h3>
                          </div>
                          <span className="underline text-xs">See Reviews</span>
                        </div>
                        <div className="bg-zinc-100 mb-2 p-4 rounded">
                          <div className="flex justify-between mt-2 ">
                            <h3>Total Orders:</h3> <h3>{customer?.orders}</h3>
                          </div>
                          <span className="underline text-xs">See Orders</span>
                        </div>
                      </div>
                      <div className="mt-3">
                        <button type="submit" style={{ lineHeight: 2 }} className="btn--primary">
                          Save
                        </button>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </Form>
          </>
        )}
      </Formik>
    </div>
  );
};

export default CustomerRead;
