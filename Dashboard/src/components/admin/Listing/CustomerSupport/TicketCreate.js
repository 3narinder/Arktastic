import { useDispatch, useSelector } from "react-redux";

import { Formik, Form } from "formik";
import * as Yup from "yup";
import { InputField, SelectField } from "../../../reusable/InputField/InputField";
import AlertMsg from "../../../Layout/AlertMsg/AlertMsg";
import { useState } from "react";
import { AiFillLeftCircle, AiOutlineLoading } from "react-icons/ai";
import { Link } from "react-router-dom";
import axios from "axios";
import { BACK_URI } from "../../../../config/keys";

const TicektCreate = () => {
  const dispatch = useDispatch();

  const [error, seterror] = useState("");
  const [isLoading, setisLoading] = useState(false);

  const userState = useSelector((state) => state.userState);
  const { userInfo } = userState;

  // console.log(supports);

  const validationSchema = Yup.object({
    type: Yup.string().required("Please Select Type"),

    source: Yup.string().required("Please Select Source"),
    team: Yup.string().required("Please Select Team"),

    subject: Yup.string()
      .required("please Enter Subject")
      .min(5, "Add atleast 5 characters")
      .max(200, "200 characters are allowed"),
  });

  const onSubmitHandler = async (values) => {
    try {
      setisLoading(true);
      let body = {
        ...values,
        raisedBy: userInfo?.id,
      };
      const { data } = await axios.post(`${BACK_URI}/ticket`, body);
      data && setisLoading(false);
      data && window.location.reload();
    } catch (error) {
      setisLoading(false);
      seterror(error.response && error.response.data.msg ? error.response.data.msg : error.msg);
    }
  };

  return (
    <div className="bg-white h-screen pt-6">
      <div className="mb-4 pl-2">
        <Link to="/customer-support">
          <AiFillLeftCircle className="text-secondary cursor-pointer" size={24} />
        </Link>
      </div>

      <Formik
        initialValues={{
          type: "ISSUE",
          source: "DASHBOARD",
          team: "IT",
          subject: "",
          priority: "LOW",
        }}
        validationSchema={validationSchema}
        onSubmit={(values) => {
          onSubmitHandler(values);
        }}
      >
        {(formik) => (
          <>
            <Form>
              <div className="px-2">
                {error && <AlertMsg type="error" msg={error} />}
                <div className="w-full">
                  <InputField name="subject" label="Subject" />
                </div>
                <div>
                  <SelectField name="priority" label="Priority">
                    <option value="LOW">LOW</option>
                    <option value="MEDIUM">MEDIUM</option>
                    <option value="HIGH">HIGH</option>
                    <option value="CRITICAL">CRITICAL</option>
                  </SelectField>
                </div>

                <div className="flex gap-2 items-center md:flex-row flex-col">
                  <div className="w-full md:w-1/2">
                    <SelectField name="type" label="Type">
                      <option value="ISSUE">ISSUE</option>
                      <option value="MODIFICATION">MODIFICATION</option>
                      <option value="FEATURE">FEATURE</option>
                    </SelectField>
                  </div>
                  <div className="w-full md:w-1/2">
                    <SelectField name="team" label="Team">
                      <option value="IT">IT</option>
                      <option value="OPERATIONS">OPERATIONS</option>
                      <option value="MANAGEMENT">MANAGEMENT</option>
                      <option value="DESIGN">DESIGN</option>
                      <option value="MARKETING">MARKETING</option>
                      <option value="SUPPORT">SUPPORT</option>
                    </SelectField>
                  </div>
                </div>
                <div>
                  <button type="submit" className="btn--primary">
                    {isLoading ? <AiOutlineLoading /> : "Submit"}
                  </button>
                </div>
              </div>
            </Form>
          </>
        )}
      </Formik>
    </div>
  );
};

export default TicektCreate;
