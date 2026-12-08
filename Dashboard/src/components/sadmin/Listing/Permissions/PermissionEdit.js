import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { updatePermissions, viewAdmin } from "../../../../redux/admins/adminsActions";

import Loader from "../../../Layout/Loader";

const PermissionEdit = ({ pid }) => {
  const dispatch = useDispatch();

  const adminState = useSelector((state) => state.adminState);
  const { admin, error, loading } = adminState;

  useEffect(() => {
    dispatch(viewAdmin(pid));
  }, [dispatch]);

  const handleChange = () => {
    const values = Array.from(document.querySelectorAll('input[type="checkbox"]'))
      .filter((checkbox) => checkbox.checked)
      .map((checkbox) => checkbox.name);

    dispatch(updatePermissions(pid, values));

    setTimeout(() => {
      window.location.reload();
    }, 1500);
  };

  return (
    <div>
      {loading ? (
        <div className="w-full h-full relative">
          <Loader />
        </div>
      ) : (
        <section className=" mx-auto p-6 font-sans">
          <button
            className="btn bg-blue-200 text-blue-700 font-medium t ml-auto mb-2"
            onClick={handleChange}
            style={{ lineHeight: 2 }}
          >
            Update Permission
          </button>
          <div className="w-full mb-8 overflow-hidden rounded-lg shadow-lg">
            <div className="w-full overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="text-md font-mono tracking-wide text-left text-zinc-700 bg-zinc-50 uppercase border-b border-gray-600">
                    <th className="px-4 py-3">Name</th>
                    <th className="px-4 py-3">Read</th>
                    <th className="px-4 py-3">Write</th>
                    <th className="px-4 py-3">Delete</th>
                    <th className="px-4 py-3">Special</th>
                  </tr>
                </thead>
                <tbody className="bg-white">
                  {/* products */}
                  <tr className="text-zinc-700">
                    <td className="px-4 py-3 border">
                      <div className="flex items-center text-sm">
                        <div>
                          <p className="font-semibold text-black">Products</p>
                          <p className="text-xs text-zinc-600">permission</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-ms font-semibold border">
                      {" "}
                      <input
                        type="checkbox"
                        defaultChecked={admin && admin.permissions?.includes("R_PRODUCTS")}
                        className="style4 h-5 w-5"
                        name="R_PRODUCTS"
                      />
                    </td>
                    <td className="px-4 py-3 text-xs border">
                      <input
                        type="checkbox"
                        defaultChecked={admin && admin.permissions?.includes("W_PRODUCTS") && true}
                        className="style4 h-5 w-5"
                        name="W_PRODUCTS"
                      />
                    </td>
                    <td className="px-4 py-3 text-sm border">
                      {" "}
                      <input
                        type="checkbox"
                        defaultChecked={admin && admin.permissions?.includes("D_PRODUCTS") && true}
                        className="style4 h-5 w-5"
                        name="D_PRODUCTS"
                      />
                    </td>
                    <td className="px-4 py-3 text-sm border">
                      {" "}
                      <input
                        type="checkbox"
                        defaultChecked={admin && admin.permissions?.includes("W_PRICING") && true}
                        className="style4 h-5 w-5"
                        name="W_PRICING"
                      />
                    </td>
                  </tr>

                  {/* collections */}
                  <tr className="text-zinc-700">
                    <td className="px-4 py-3 border">
                      <div className="flex items-center text-sm">
                        <div>
                          <p className="font-semibold text-black">Collections</p>
                          <p className="text-xs text-zinc-600">permission</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-ms font-semibold border">
                      <input
                        type="checkbox"
                        defaultChecked={
                          admin && admin.permissions?.includes("W_COLLECTIONS") && true
                        }
                        className="style4 h-5 w-5"
                        name="W_COLLECTIONS"
                      />
                    </td>
                    <td className="px-4 py-3 text-xs border">
                      <input
                        type="checkbox"
                        defaultChecked={
                          admin && admin.permissions?.includes("D_COLLECTIONS") && true
                        }
                        className="style4 h-5 w-5"
                        name="D_COLLECTIONS"
                      />
                    </td>
                    <td className="px-4 py-3 text-sm border">
                      <input
                        type="checkbox"
                        defaultChecked={
                          admin && admin.permissions?.includes("R_CATEGORIES") && true
                        }
                        className="style4 h-5 w-5"
                        name="R_CATEGORIES"
                      />
                    </td>
                    <td className="px-4 py-3 text-sm border"></td>
                  </tr>

                  {/* Categories*/}
                  <tr className="text-zinc-700">
                    <td className="px-4 py-3 border">
                      <div className="flex items-center text-sm">
                        <div>
                          <p className="font-semibold text-black">Categories</p>
                          <p className="text-xs text-zinc-600">permission</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-ms font-semibold border">
                      <input
                        type="checkbox"
                        defaultChecked={
                          admin && admin.permissions?.includes("R_CATEGORIES") && true
                        }
                        className="style4 h-5 w-5"
                        name="R_CATEGORIES"
                      />
                    </td>
                    <td className="px-4 py-3 text-ms font-semibold border">
                      <input
                        type="checkbox"
                        defaultChecked={
                          admin && admin.permissions?.includes("W_CATEGORIES") && true
                        }
                        className="style4 h-5 w-5"
                        name="W_CATEGORIES"
                      />
                    </td>
                    <td className="px-4 py-3 text-xs border">
                      <input
                        type="checkbox"
                        defaultChecked={
                          admin && admin.permissions?.includes("D_CATEGORIES") && true
                        }
                        className="style4 h-5 w-5"
                        name="D_CATEGORIES"
                      />
                    </td>
                    <td className="px-4 py-3 text-sm border"></td>
                  </tr>

                  {/* Orders */}
                  <tr className="text-zinc-700">
                    <td className="px-4 py-3 border">
                      <div className="flex items-center text-sm">
                        <div>
                          <p className="font-semibold text-black">Orders</p>
                          <p className="text-xs text-zinc-600">permission</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-ms font-semibold border">
                      <input
                        type="checkbox"
                        defaultChecked={admin && admin.permissions?.includes("R_ORDERS") && true}
                        className="style4 h-5 w-5"
                        name="R_ORDERS"
                      />
                    </td>
                    <td className="px-4 py-3 text-ms font-semibold border">
                      <input
                        type="checkbox"
                        defaultChecked={admin && admin.permissions?.includes("W_ORDERS") && true}
                        className="style4 h-5 w-5"
                        name="W_ORDERS"
                      />
                    </td>
                    <td className="px-4 py-3 text-xs border">
                      <input
                        type="checkbox"
                        defaultChecked={admin && admin.permissions?.includes("D_ORDERS") && true}
                        className="style4 h-5 w-5"
                        name="D_ORDERS"
                      />
                    </td>
                    <td className="px-4 py-3 text-sm border"></td>
                  </tr>
                  {/* Brands */}
                  <tr className="text-zinc-700">
                    <td className="px-4 py-3 border">
                      <div className="flex items-center text-sm">
                        <div>
                          <p className="font-semibold text-black">Brands</p>
                          <p className="text-xs text-zinc-600">permission</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-ms font-semibold border">
                      <input
                        type="checkbox"
                        defaultChecked={admin && admin.permissions?.includes("R_BRANDS") && true}
                        className="style4 h-5 w-5"
                        name="R_BRANDS"
                      />
                    </td>
                    <td className="px-4 py-3 text-ms font-semibold border">
                      <input
                        type="checkbox"
                        defaultChecked={admin && admin.permissions?.includes("W_BRANDS") && true}
                        className="style4 h-5 w-5"
                        name="W_BRANDS"
                      />
                    </td>
                    <td className="px-4 py-3 text-xs border">
                      <input
                        type="checkbox"
                        defaultChecked={admin && admin.permissions?.includes("D_BRANDS") && true}
                        className="style4 h-5 w-5"
                        name="D_BRANDS"
                      />
                    </td>
                    <td className="px-4 py-3 text-sm border"></td>
                  </tr>

                  {/* dashboard */}
                  <tr className="text-zinc-700">
                    <td className="px-4 py-3 border">
                      <div className="flex items-center text-sm">
                        <div>
                          <p className="font-semibold text-black">Dashboard</p>
                          <p className="text-xs text-zinc-600">permission</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-ms font-semibold border">
                      <input
                        type="checkbox"
                        defaultChecked={admin && admin.permissions?.includes("R_DASHBOARD") && true}
                        className="style4 h-5 w-5"
                        name="R_DASHBOARD"
                      />
                    </td>
                    <td className="px-4 py-3 text-ms font-semibold border">
                      <input
                        type="checkbox"
                        defaultChecked={admin && admin.permissions?.includes("R_DASHBOARD") && true}
                        className="style4 h-5 w-5"
                        name="R_DASHBOARD"
                      />
                    </td>
                    <td className="px-4 py-3 text-xs border">
                      <input
                        type="checkbox"
                        defaultChecked={admin && admin.permissions?.includes("W_MERCHANTS") && true}
                        className="style4 h-5 w-5"
                        name="W_MERCHANTS"
                      />
                    </td>
                    <td className="px-4 py-3 text-sm border"></td>
                  </tr>

                  {/* Coupons */}
                  <tr className="text-zinc-700">
                    <td className="px-4 py-3 border">
                      <div className="flex items-center text-sm">
                        <div>
                          <p className="font-semibold text-black">Coupons</p>
                          <p className="text-xs text-zinc-600">permission</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-ms font-semibold border">
                      <input
                        type="checkbox"
                        defaultChecked={admin && admin.permissions?.includes("R_COUPONS") && true}
                        className="style4 h-5 w-5"
                        name="R_COUPONS"
                      />
                    </td>
                    <td className="px-4 py-3 text-ms font-semibold border">
                      <input
                        type="checkbox"
                        defaultChecked={admin && admin.permissions?.includes("W_COUPONS") && true}
                        className="style4 h-5 w-5"
                        name="W_COUPONS"
                      />
                    </td>
                    <td className="px-4 py-3 text-xs border">
                      <input
                        type="checkbox"
                        defaultChecked={admin && admin.permissions?.includes("D_COUPONS") && true}
                        className="style4 h-5 w-5"
                        name="D_COUPONS"
                      />
                    </td>
                    <td className="px-4 py-3 text-sm border"></td>
                  </tr>

                  {/* Customers */}
                  <tr className="text-zinc-700">
                    <td className="px-4 py-3 border">
                      <div className="flex items-center text-sm">
                        <div>
                          <p className="font-semibold text-black">Customers</p>
                          <p className="text-xs text-zinc-600">permission</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-ms font-semibold border">
                      <input
                        type="checkbox"
                        defaultChecked={admin && admin.permissions?.includes("R_CUSTOMERS") && true}
                        className="style4 h-5 w-5"
                        name="R_CUSTOMERS"
                      />
                    </td>
                    <td className="px-4 py-3 text-ms font-semibold border">
                      <input
                        type="checkbox"
                        defaultChecked={admin && admin.permissions?.includes("W_CUSTOMERS") && true}
                        className="style4 h-5 w-5"
                        name="W_CUSTOMERS"
                      />
                    </td>
                    <td className="px-4 py-3 text-xs border">
                      <input
                        type="checkbox"
                        defaultChecked={admin && admin.permissions?.includes("D_CUSTOMERS") && true}
                        className="style4 h-5 w-5"
                        name="D_CUSTOMERS"
                      />
                    </td>
                    <td className="px-4 py-3 text-sm border"></td>
                  </tr>

                  {/* SEO */}
                  <tr className="text-zinc-700">
                    <td className="px-4 py-3 border">
                      <div className="flex items-center text-sm">
                        <div>
                          <p className="font-semibold text-black">SEO</p>
                          <p className="text-xs text-zinc-600">permission</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-ms font-semibold border">
                      <input
                        type="checkbox"
                        defaultChecked={admin && admin.permissions?.includes("R_SEO") && true}
                        className="style4 h-5 w-5"
                        name="R_SEO"
                      />
                    </td>
                    <td className="px-4 py-3 text-ms font-semibold border"></td>
                    <td className="px-4 py-3 text-xs border"></td>
                    <td className="px-4 py-3 text-sm border"></td>
                  </tr>

                  {/* Tags */}
                  <tr className="text-zinc-700">
                    <td className="px-4 py-3 border">
                      <div className="flex items-center text-sm">
                        <div>
                          <p className="font-semibold text-black">Tags</p>
                          <p className="text-xs text-zinc-600">permission</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-ms font-semibold border">
                      <input
                        type="checkbox"
                        defaultChecked={admin && admin.permissions?.includes("W_TAGS") && true}
                        className="style4 h-5 w-5"
                        name="W_TAGS"
                      />
                    </td>
                    <td className="px-4 py-3 text-ms font-semibold border"></td>
                    <td className="px-4 py-3 text-xs border"></td>
                    <td className="px-4 py-3 text-sm border"></td>
                  </tr>

                  {/* Mails */}
                  <tr className="text-zinc-700">
                    <td className="px-4 py-3 border">
                      <div className="flex items-center text-sm">
                        <div>
                          <p className="font-semibold text-black">Mails</p>
                          <p className="text-xs text-zinc-600">permission</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-ms font-semibold border"></td>
                    <td className="px-4 py-3 text-ms font-semibold border">
                      <input
                        type="checkbox"
                        defaultChecked={admin && admin.permissions?.includes("W_MAILS") && true}
                        className="style4 h-5 w-5"
                        name="W_MAILS"
                      />
                    </td>
                    <td className="px-4 py-3 text-xs border"></td>
                    <td className="px-4 py-3 text-sm border"></td>
                  </tr>

                  {/* Pages */}
                  <tr className="text-zinc-700">
                    <td className="px-4 py-3 border">
                      <div className="flex items-center text-sm">
                        <div>
                          <p className="font-semibold text-black">Pages</p>
                          <p className="text-xs text-zinc-600">permission</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-ms font-semibold border">
                      <input
                        type="checkbox"
                        defaultChecked={admin && admin.permissions?.includes("R_PAGES") && true}
                        className="style4 h-5 w-5"
                        name="R_PAGES"
                      />
                    </td>
                    <td className="px-4 py-3 text-ms font-semibold border">
                      <input
                        type="checkbox"
                        defaultChecked={admin && admin.permissions?.includes("W_PAGES") && true}
                        className="style4 h-5 w-5"
                        name="W_PAGES"
                      />
                    </td>
                    <td className="px-4 py-3 text-xs border"></td>
                    <td className="px-4 py-3 text-sm border">
                      <input
                        type="checkbox"
                        defaultChecked={
                          admin && admin.permissions?.includes("W_PAGES_CATALOG") && true
                        }
                        className="style4 h-5 w-5"
                        name="W_PAGES_CATALOG"
                      />
                    </td>
                  </tr>

                  {/* Ticket */}
                  <tr className="text-zinc-700">
                    <td className="px-4 py-3 border">
                      <div className="flex items-center text-sm">
                        <div>
                          <p className="font-semibold text-black">Tickets</p>
                          <p className="text-xs text-zinc-600">permission</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-ms font-semibold border">
                      <input
                        type="checkbox"
                        defaultChecked={admin && admin.permissions?.includes("R_TICKETS") && true}
                        className="style4 h-5 w-5"
                        name="R_TICKETS"
                      />
                    </td>
                    <td className="px-4 py-3 text-ms font-semibold border">
                      <input
                        type="checkbox"
                        defaultChecked={admin && admin.permissions?.includes("W_TICKETS") && true}
                        className="style4 h-5 w-5"
                        name="W_TICKETS"
                      />
                    </td>
                    <td className="px-4 py-3 text-xs border"></td>
                    <td className="px-4 py-3 text-sm border"></td>
                  </tr>

                  {/* Payouts */}
                  <tr className="text-zinc-700">
                    <td className="px-4 py-3 border">
                      <div className="flex items-center text-sm">
                        <div>
                          <p className="font-semibold text-black">Payouts</p>
                          <p className="text-xs text-zinc-600">permission</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-ms font-semibold border">
                      <input
                        type="checkbox"
                        defaultChecked={admin && admin.permissions?.includes("R_PAYOUTS") && true}
                        className="style4 h-5 w-5"
                        name="R_PAYOUTS"
                      />
                    </td>
                    <td className="px-4 py-3 text-ms font-semibold border">
                      <input
                        type="checkbox"
                        defaultChecked={admin && admin.permissions?.includes("W_PAYOUTS") && true}
                        className="style4 h-5 w-5"
                        name="W_PAYOUTS"
                      />
                    </td>
                    <td className="px-4 py-3 text-xs border"></td>
                    <td className="px-4 py-3 text-sm border"></td>
                  </tr>

                  {/* Merchants */}
                  <tr className="text-zinc-700">
                    <td className="px-4 py-3 border">
                      <div className="flex items-center text-sm">
                        <div>
                          <p className="font-semibold text-black">Merchant</p>
                          <p className="text-xs text-zinc-600">permission</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-ms font-semibold border">
                      <input
                        type="checkbox"
                        defaultChecked={admin && admin.permissions?.includes("R_MERCHANTS") && true}
                        className="style4 h-5 w-5"
                        name="R_MERCHANTS"
                      />
                    </td>
                    <td className="px-4 py-3 text-ms font-semibold border"></td>
                    <td className="px-4 py-3 text-xs border"></td>
                    <td className="px-4 py-3 text-sm border"></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default PermissionEdit;
