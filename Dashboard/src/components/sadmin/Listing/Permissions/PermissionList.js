import { Link } from "react-router-dom";
import { useEffect } from "react";

import { useDispatch, useSelector } from "react-redux";
import { listAdmins } from "../../../../redux/admins/adminsActions";
import Loader from "../../../Layout/Loader";
import PermissionActions from "./PermissionActions";

import { FiUser, FiMail, FiShield, FiEdit3 } from "react-icons/fi";
const PermissionList = () => {
  const dispatch = useDispatch();

  const adminState = useSelector((state) => state.adminState);
  const { admins, error, loading } = adminState;

  useEffect(() => {
    dispatch(listAdmins());
  }, []);

  return (
    <>
      <PermissionActions />
      <div className="-fluid">
        <div className="permission">
          {loading ? (
            <Loader />
          ) : admins ? (
            admins?.map((singleAdmin) => (
              <>
                <div className="grid grid-cols-4 user mb-7 bg-white rounded-md shadow p-6 mx-7">
                  <div className="col-span-3 grid grid-cols-12 px-1 mt-2">
                    <div className="col-span-11 flex bg-zinc-100 py-2 px-4 flex-wrap gap-4">
                      <div>
                        <h5 className="capitalize text-zinc-500">products</h5>
                        <h5
                          className={`w-5 rounded-sm my-2 flex items-center justify-center ${
                            singleAdmin?.permissions?.includes("R_PRODUCTS")
                              ? "bg-blue-200 text-blue-800"
                              : "bg-zinc-300 text-zinc-400"
                          }`}
                        >
                          R
                        </h5>
                        <h5
                          className={`w-5 rounded-sm my-2 flex items-center justify-center ${
                            singleAdmin?.permissions?.includes("W_PRODUCTS")
                              ? "bg-blue-200 text-blue-800"
                              : "bg-zinc-300 text-zinc-400"
                          }`}
                        >
                          W
                        </h5>
                        <h5
                          className={`w-5 rounded-sm my-2 flex items-center justify-center ${
                            singleAdmin?.permissions?.includes("D_PRODUCTS")
                              ? "bg-blue-200 text-blue-800"
                              : "bg-zinc-300 text-zinc-400"
                          }`}
                        >
                          D
                        </h5>
                        <h5
                          className={`w-5 rounded-sm my-2 flex items-center justify-center ${
                            singleAdmin?.permissions?.includes("W_PRICING")
                              ? "bg-blue-200 text-blue-800"
                              : "bg-zinc-300 text-zinc-400"
                          }`}
                        >
                          P
                        </h5>
                      </div>
                      <div className="user__permissions__box">
                        <h5 className="capitalize text-zinc-500">collection</h5>
                        <h5
                          className={`w-5 rounded-sm my-2 flex items-center justify-center ${
                            singleAdmin?.permissions?.includes("R_COLLECTIONS")
                              ? "bg-blue-200 text-blue-800"
                              : "bg-zinc-300 text-zinc-400"
                          }`}
                        >
                          R
                        </h5>
                        <h5
                          className={`w-5 rounded-sm my-2 flex items-center justify-center ${
                            singleAdmin?.permissions?.includes("W_COLLECTIONS")
                              ? "bg-blue-200 text-blue-800"
                              : "bg-zinc-300 text-zinc-400"
                          }`}
                        >
                          W
                        </h5>
                        <h5
                          className={`w-5 rounded-sm my-2 flex items-center justify-center ${
                            singleAdmin?.permissions?.includes("D_COLLECTIONS")
                              ? "bg-blue-200 text-blue-800"
                              : "bg-zinc-300 text-zinc-400"
                          }`}
                        >
                          D
                        </h5>
                      </div>
                      <div className="user__permissions__box">
                        <h5 className="capitalize text-zinc-500">orders</h5>
                        <h5
                          className={`w-5 rounded-sm my-2 flex items-center justify-center ${
                            singleAdmin?.permissions?.includes("R_ORDERS")
                              ? "bg-blue-200 text-blue-800"
                              : "bg-zinc-300 text-zinc-400"
                          }`}
                        >
                          R
                        </h5>
                        <h5
                          className={`w-5 rounded-sm my-2 flex items-center justify-center ${
                            singleAdmin?.permissions?.includes("W_ORDERS")
                              ? "bg-blue-200 text-blue-800"
                              : "bg-zinc-300 text-zinc-400"
                          }`}
                        >
                          W
                        </h5>
                        <h5
                          className={`w-5 rounded-sm my-2 flex items-center justify-center ${
                            singleAdmin?.permissions?.includes("D_ORDERS")
                              ? "bg-blue-200 text-blue-800"
                              : "bg-zinc-300 text-zinc-400"
                          }`}
                        >
                          D
                        </h5>
                      </div>
                      <div className="user__permissions__box">
                        <h5 className="capitalize text-zinc-500">brands</h5>
                        <h5
                          className={`w-5 rounded-sm my-2 flex items-center justify-center ${
                            singleAdmin?.permissions?.includes("R_BRANDS")
                              ? "bg-blue-200 text-blue-800"
                              : "bg-zinc-300 text-zinc-400"
                          }`}
                        >
                          R
                        </h5>
                        <h5
                          className={`w-5 rounded-sm my-2 flex items-center justify-center ${
                            singleAdmin?.permissions?.includes("W_BRANDS")
                              ? "bg-blue-200 text-blue-800"
                              : "bg-zinc-300 text-zinc-400"
                          }`}
                        >
                          W
                        </h5>
                        <h5
                          className={`w-5 rounded-sm my-2 flex items-center justify-center ${
                            singleAdmin?.permissions?.includes("D_BRANDS")
                              ? "bg-blue-200 text-blue-800"
                              : "bg-zinc-300 text-zinc-400"
                          }`}
                        >
                          D
                        </h5>
                      </div>
                      <div className="user__permissions__box">
                        <h5 className="capitalize text-zinc-500">dashboard</h5>
                        <h5
                          className={`w-5 rounded-sm my-2 flex items-center justify-center ${
                            singleAdmin?.permissions?.includes("R_DASHBOARD")
                              ? "bg-blue-200 text-blue-800"
                              : "bg-zinc-300 text-zinc-400"
                          }`}
                        >
                          R
                        </h5>
                      </div>
                      <div className="user__permissions__box">
                        <h5 className="capitalize text-zinc-500">merchant</h5>
                        <h5
                          className={`w-5 rounded-sm my-2 flex items-center justify-center ${
                            singleAdmin?.permissions?.includes("R_MERCHANTS")
                              ? "bg-blue-200 text-blue-800"
                              : "bg-zinc-300 text-zinc-400"
                          }`}
                        >
                          R
                        </h5>
                        <h5
                          className={`w-5 rounded-sm my-2 flex items-center justify-center ${
                            singleAdmin?.permissions?.includes("W_MERCHANTS")
                              ? "bg-blue-200 text-blue-800"
                              : "bg-zinc-300 text-zinc-400"
                          }`}
                        >
                          W
                        </h5>
                      </div>
                      <div className="user__permissions__box">
                        <h5 className="capitalize text-zinc-500">coupons</h5>
                        <h5
                          className={`w-5 rounded-sm my-2 flex items-center justify-center ${
                            singleAdmin?.permissions?.includes("R_COUPONS")
                              ? "bg-blue-200 text-blue-800"
                              : "bg-zinc-300 text-zinc-400"
                          }`}
                        >
                          R
                        </h5>
                        <h5
                          className={`w-5 rounded-sm my-2 flex items-center justify-center ${
                            singleAdmin?.permissions?.includes("W_COUPONS")
                              ? "bg-blue-200 text-blue-800"
                              : "bg-zinc-300 text-zinc-400"
                          }`}
                        >
                          W
                        </h5>
                        <h5
                          className={`w-5 rounded-sm my-2 flex items-center justify-center ${
                            singleAdmin?.permissions?.includes("D_COUPONS")
                              ? "bg-blue-200 text-blue-800"
                              : "bg-zinc-300 text-zinc-400"
                          }`}
                        >
                          D
                        </h5>
                      </div>
                      <div className="user__permissions__box">
                        <h5 className="capitalize text-zinc-500">customers</h5>
                        <h5
                          className={`w-5 rounded-sm my-2 flex items-center justify-center ${
                            singleAdmin?.permissions?.includes("R_CUSTOMERS")
                              ? "bg-blue-200 text-blue-800"
                              : "bg-zinc-300 text-zinc-400"
                          }`}
                        >
                          R
                        </h5>
                        <h5
                          className={`w-5 rounded-sm my-2 flex items-center justify-center ${
                            singleAdmin?.permissions?.includes("W_CUSTOMERS")
                              ? "bg-blue-200 text-blue-800"
                              : "bg-zinc-300 text-zinc-400"
                          }`}
                        >
                          W
                        </h5>
                        <h5
                          className={`w-5 rounded-sm my-2 flex items-center justify-center ${
                            singleAdmin?.permissions?.includes("D_CUSTOMERS")
                              ? "bg-blue-200 text-blue-800"
                              : "bg-zinc-300 text-zinc-400"
                          }`}
                        >
                          D
                        </h5>
                      </div>
                      <div className="user__permissions__box">
                        <h5 className="capitalize text-zinc-500">tags</h5>

                        <h5
                          className={`w-5 rounded-sm my-2 flex items-center justify-center ${
                            singleAdmin?.permissions?.includes("W_TAGS")
                              ? "bg-blue-200 text-blue-800"
                              : "bg-zinc-300 text-zinc-400"
                          }`}
                        >
                          W
                        </h5>
                      </div>
                      <div className="user__permissions__box">
                        <h5 className="capitalize text-zinc-500">pages</h5>

                        <h5
                          className={`w-5 rounded-sm my-2 flex items-center justify-center ${
                            singleAdmin?.permissions?.includes("W_PAGES")
                              ? "bg-blue-200 text-blue-800"
                              : "bg-zinc-300 text-zinc-400"
                          }`}
                        >
                          W
                        </h5>
                      </div>
                      <div className="user__permissions__box">
                        <h5 className="capitalize text-zinc-500">tickets</h5>
                        <h5
                          className={`w-5 rounded-sm my-2 flex items-center justify-center ${
                            singleAdmin?.permissions?.includes("R_TICKETS")
                              ? "bg-blue-200 text-blue-800"
                              : "bg-zinc-300 text-zinc-400"
                          }`}
                        >
                          R
                        </h5>
                        <h5
                          className={`w-5 rounded-sm my-2 flex items-center justify-center ${
                            singleAdmin?.permissions?.includes("W_TICKETS")
                              ? "bg-blue-200 text-blue-800"
                              : "bg-zinc-300 text-zinc-400"
                          }`}
                        >
                          W
                        </h5>
                      </div>
                      <div className="user__permissions__box">
                        <h5 className="capitalize text-zinc-500">categories</h5>
                        <h5
                          className={`w-5 rounded-sm my-2 flex items-center justify-center ${
                            singleAdmin?.permissions?.includes("R_CATEGORIES")
                              ? "bg-blue-200 text-blue-800"
                              : "bg-zinc-300 text-zinc-400"
                          }`}
                        >
                          R
                        </h5>
                        <h5
                          className={`w-5 rounded-sm my-2 flex items-center justify-center ${
                            singleAdmin?.permissions?.includes("W_CATEGORIES")
                              ? "bg-blue-200 text-blue-800"
                              : "bg-zinc-300 text-zinc-400"
                          }`}
                        >
                          W
                        </h5>
                        <h5
                          className={`w-5 rounded-sm my-2 flex items-center justify-center ${
                            singleAdmin?.permissions?.includes("D_CATEGORIES")
                              ? "bg-blue-200 text-blue-800"
                              : "bg-zinc-300 text-zinc-400"
                          }`}
                        >
                          D
                        </h5>
                      </div>
                      <div className="user__permissions__box">
                        <h5 className="capitalize text-zinc-500">seo</h5>
                        <h5
                          className={`w-5 rounded-sm my-2 flex items-center justify-center ${
                            singleAdmin?.permissions?.includes("R_SEO")
                              ? "bg-blue-200 text-blue-800"
                              : "bg-zinc-300 text-zinc-400"
                          }`}
                        >
                          S
                        </h5>
                      </div>
                      <div className="user__permissions__box">
                        <h5 className="capitalize text-zinc-500">mails</h5>
                        <h5
                          className={`w-5 rounded-sm my-2 flex items-center justify-center ${
                            singleAdmin?.permissions?.includes("W_MAILS")
                              ? "bg-blue-200 text-blue-800"
                              : "bg-zinc-300 text-zinc-400"
                          }`}
                        >
                          W
                        </h5>
                      </div>
                      <div className="user__permissions__box">
                        <h5 className="capitalize text-zinc-500">enquiry</h5>
                        <h5
                          className={`w-5 rounded-sm my-2 flex items-center justify-center ${
                            singleAdmin?.permissions?.includes("R_ENQUIRIES")
                              ? "bg-blue-200 text-blue-800"
                              : "bg-zinc-300 text-zinc-400"
                          }`}
                        >
                          R
                        </h5>
                      </div>
                      <div className="user__permissions__box">
                        <h5 className="capitalize text-zinc-500">payouts</h5>
                        <h5
                          className={`w-5 rounded-sm my-2 flex items-center justify-center ${
                            singleAdmin?.permissions?.includes("R_PAYOUTS")
                              ? "bg-blue-200 text-blue-800"
                              : "bg-zinc-300 text-zinc-400"
                          }`}
                        >
                          R
                        </h5>
                        <h5
                          className={`w-5 rounded-sm my-2 flex items-center justify-center ${
                            singleAdmin?.permissions?.includes("W_PAYOUTS")
                              ? "bg-blue-200 text-blue-800"
                              : "bg-zinc-300 text-zinc-400"
                          }`}
                        >
                          W
                        </h5>
                      </div>
                    </div>
                  </div>
                  <div>
                    <div className="flex flex-col items-start justify-between">
                      <div className="flex flex-col items-start w-full mt-2">
                        <h4 className="flex items-center mb-3">
                          <FiUser className="mr-2 text-zinc-500" size={20} />
                          {singleAdmin?.user.firstName + " " + singleAdmin?.user.lastName}
                        </h4>
                        <h4 className="flex items-center mb-3 email">
                          <FiMail className="mr-2 text-zinc-500" size={20} />
                          {singleAdmin?.user.email}
                        </h4>
                        <h5 className="flex items-center mb-3">
                          <FiShield className="mr-2 text-zinc-500" size={16} />
                          Admin
                        </h5>
                      </div>
                      <div className="mt-10 btn bg-green-100 w-9/12 text-green-700">
                        <Link to={`/super/admin/permission/${singleAdmin?._id}`}>
                          <div className="flex items-center">
                            <FiEdit3 size={25} className="mr-2" /> update permission
                          </div>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            ))
          ) : (
            <h2 className="No Admin Found"></h2>
          )}
        </div>
      </div>
    </>
  );
};

export default PermissionList;
