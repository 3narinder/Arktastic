import dynamic from "next/dynamic";
import Image from "next/image";

import dayjs from "dayjs";

import Spinner from "../../Layout/Spinner/Spinner";
import Link from "next/link";

import { BsArrowRight } from "react-icons/bs";

const ProfileOrders = ({ settings, getLoading, customerInfo, succeeded, orders }) => {
  return (
    <>
      {settings === "orders" && (
        <div>
          <div className="mt-3">
            <div className="capitalize text-lg my-4 tracking-wider">Your orders</div>
            <hr className="my-4" />
          </div>
          {succeeded && <p className="text-primary text-upper">new order</p>}
          <div className="flex flex-col mt-3 child-mb-4">
            {getLoading ? (
              <Spinner />
            ) : orders?.length > 0 ? (
              orders.map((order) => (
                <div
                  className="py-3 grid grid-cols-2 overflow-hidden md:grid-cols-5 items-center text-center border rounded-sm hover:border-gray-100"
                  key={order._id}
                >
                  <div>
                    <span className="text-xs text-zinc-500 uppercase">#{order.invoiceID}</span>
                  </div>

                  <div className="flex items-center w-48  ">
                    {order.orderProducts?.map((orderproduct) =>
                      orderproduct.products?.map((prod, i) => (
                        <>
                          <Image
                            key={i}
                            src={prod.product.images[0] && prod.product.images[0].url}
                            alt={prod.product.name}
                            height={50}
                            width={50}
                            objectFit="contain"
                            priority
                          />
                        </>
                      ))
                    )}
                  </div>

                  <div>
                    <h4 className="md:text-base text-sm">Ordered on:</h4>
                    <span className="text-zinc-500 md:text-sm text-xs">
                      {dayjs(order?.createdAt).format("MMM D, YYYY")}
                    </span>
                  </div>

                  <div>
                    <h4 className="md:text-base text-sm">Total amount:</h4>
                    <h3 className="md:text-sm text-xs text-zinc-500">${order.totalAmount}</h3>
                  </div>

                  {/* <div className="bg-green-100 text-green-700 rounded-md h-5 flex items-center justify-center text-center font-medium md:text-sm text-xs w-28">
                    {order.orderProducts && order.orderProducts[0].orderStatus}
                  </div> */}

                  <div className="flex justify-center ">
                    <Link
                      href={{
                        pathname: "/order/shipment",
                        query: {
                          orderid: order._id,
                        },
                      }}
                    >
                      <div className="text-primary underline cursor-pointer text-sm">
                        View Details
                      </div>
                    </Link>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-lg-12">
                <h1 className="para text-center">No Orders Yet</h1>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default ProfileOrders;
