import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { findCustomerForProducts } from "../../redux/products/productActions";
import { Link, useParams } from "react-router-dom";
import { useSearchParams } from "react-router-dom";
import { useEffect } from "react";
import moment from "moment";
import Loader from "../../components/Layout/Loader";

const MProductCustomerList = () => {
  const params = useParams();
  const id = params.id;

  const [searchParams] = useSearchParams();
  let productName = searchParams.get("name");
  let productImage = searchParams.get("image");

  const productList = useSelector((state) => state.productList);

  const { customers, loading } = productList;
  const dispatch = useDispatch();

  const getProduct = () => {
    dispatch(findCustomerForProducts(id));
  };

  useEffect(() => {
    if (id) {
      getProduct();
    }
  }, [dispatch, id]);

  console.log(customers);
  return (
    <main className="py-2 align-middle inline-block min-w-full sm:px-1 lg:px-4">
      <div className=" bg-white p-4 flex items-center gap-3 rounded-md mb-4">
        <div className="h-10 w-10">
          <img className="w-auto h-auto" src={productImage} />
        </div>
        <div className=" capitalize text-sm font-semibold text-zinc-600 tracking-wide">
          {productName}
        </div>
      </div>

      {loading ? (
        <div className="relative w-full h-96">
          <Loader />
        </div>
      ) : (
        <>
          <div className="overflow-hidden">
            {customers?.length === 0 ? (
              <div className="capitalize text-center text-lg text-zinc-500">
                No order has been placed for this product.
              </div>
            ) : (
              <table className="divide-y divide-gray-200 min-w-full">
                <thead className="bg-white d product-table-header min-w-full">
                  <tr>
                    <th
                      scope="col"
                      className="px-4 py-3 whitespace-nowrap  text-xs text-center font-semibold text-zinc-500 capitalize tracking-wider"
                    >
                      No.
                    </th>

                    <th
                      scope="col"
                      className="px-4 py-3 whitespace-nowrap  text-xs text-center font-semibold text-zinc-500 capitalize tracking-wider"
                    >
                      name
                    </th>
                    <th
                      scope="col"
                      className="px-4 py-3 whitespace-nowrap  text-xs text-center font-semibold text-zinc-500 capitalize tracking-wider"
                    >
                      date
                    </th>
                    <th
                      scope="col"
                      className="px-4 py-3 whitespace-nowrap  text-xs text-center font-semibold text-zinc-500 capitalize tracking-wider"
                    >
                      street
                    </th>

                    <th
                      scope="col"
                      className="px-4 py-3 whitespace-nowrap  text-xs text-center font-semibold text-zinc-500 capitalize tracking-wider"
                    >
                      suburb
                    </th>

                    <th
                      scope="col"
                      className="px-4 py-3 whitespace-nowrap  text-xs text-center font-semibold text-zinc-500 capitalize tracking-wider"
                    >
                      state
                    </th>

                    <th
                      scope="col"
                      className="px-4 py-3 whitespace-nowrap  text-xs text-center font-semibold text-zinc-500 capitalize tracking-wider"
                    >
                      zip
                    </th>

                    <th
                      scope="col"
                      className="px-4 py-3 whitespace-nowrap  text-xs text-center font-semibold text-zinc-500 capitalize tracking-wider"
                    >
                      contact info.
                    </th>
                    <th
                      scope="col"
                      className="px-4 py-3 whitespace-nowrap  text-xs text-center font-semibold text-zinc-500 capitalize tracking-wider"
                    >
                      View order
                    </th>
                  </tr>
                </thead>

                <tbody className="bg-white divide-y divide-gray-200 text-center min-w-full">
                  {customers?.map((item, index) => (
                    <tr className="product-table ">
                      <td className="text-sm font-normal capitalize  text-zinc-600 px-2 py-2">
                        {index + 1}
                      </td>
                      <td className="text-sm font-normal capitalize  text-zinc-600">
                        {item?.customer
                          ? item?.customer?.user?.firstName + " " + item?.customer?.user?.lastName
                          : "__"}
                      </td>
                      <td className="text-sm font-normal capitalize  text-zinc-600">
                        {moment(item?.createdAt).format("LL")}
                      </td>
                      <td className="text-sm font-normal capitalize  text-zinc-600">
                        {item?.deliverAddress?.street}
                      </td>
                      <td className="text-sm font-normal capitalize  text-zinc-600">
                        {item?.deliverAddress?.suburb}
                      </td>
                      <td className="text-sm font-normal capitalize  text-zinc-600">
                        {item?.deliverAddress?.state}
                      </td>
                      <td className="text-sm font-normal capitalize  text-zinc-600">
                        {item?.deliverAddress?.zipcode}
                      </td>
                      <td className="text-sm font-normal capitalize  text-zinc-600 py-2">
                        <div className="mb-1">
                          {item?.deliverAddress?.phoneNumber?.countryCode}{" "}
                          {item?.deliverAddress?.phoneNumber?.number}
                        </div>

                        <div className="text-xs">{item?.customer?.user?.email}</div>
                      </td>

                      <Link to={`/admin/order/${item?._id}`} target="_blank">
                        <td className="text-xs text-blue-400 cursor-pointer hover:text-blue-500 tracking-wide font-semibold capitalize py-4">
                          View
                        </td>
                      </Link>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </>
      )}
    </main>
  );
};

export default MProductCustomerList;
