import TicketHead from "../components/TicketHead";
import {
  AiOutlineMail,
  AiOutlineUser,
  AiOutlineAccountBook,
  AiOutlineBorder,
  AiOutlineFileAdd,
  AiOutlineFile,
} from "react-icons/ai";
import moment from "moment";

const PanelCustomer = ({ customer, user, orders, error, selected, setselected }) => {
  return (
    <>
      <TicketHead name={user} />

      {!customer ? (
        <div className="text-center text-sm text-zinc-600 h-96">Customer Not Registered</div>
      ) : (
        <>
          <div className="p-4">
            <div className="h-56">
              <div className="flex items-center mb-2">
                <AiOutlineMail />
                <div className="text-sm text-zinc-600 ml-2">{user}</div>
              </div>
              {customer?.address && (
                <div className="flex items-center mb-2">
                  <AiOutlineAccountBook />
                  <div className="text-sm text-zinc-600 ml-2">
                    {customer?.address?.phoneNumber.countryCode +
                      " " +
                      customer?.address?.phoneNumber?.number}
                  </div>
                </div>
              )}
              {customer?.address && (
                <div className="flex items-center mb-2">
                  <AiOutlineFile />
                  <div className="text-xs text-zinc-600 ml-2">
                    {customer?.address?.street +
                      ", " +
                      customer?.address?.suburb +
                      ", " +
                      customer?.address?.zipcode +
                      ", " +
                      customer?.address?.state}
                  </div>
                </div>
              )}

              <div className="flex items-center mb-2">
                <AiOutlineUser />
                <div className="text-sm text-zinc-600 ml-2">
                  {customer?.user?.firstName + " " + customer?.user?.lastName || ""}
                </div>
              </div>
              <div className="flex items-center mb-2">
                <AiOutlineBorder />
                <div className="text-sm text-zinc-600 ml-2">
                  Total Orders: {customer?.purchaseCount}
                </div>
              </div>
              <div className="flex items-start mb-2">
                <AiOutlineFileAdd />

                <textarea
                  className="ml-2 border border-solid border-slate-200 text-xs p-3"
                  placeholder="Add User Notes"
                ></textarea>
              </div>
            </div>
          </div>
          <div className="min-h-[340px] max-h-[340px] overflow-y-auto w-full border-t">
            <TicketHead name="Information" />
            <div className="flex items-center border-b border-solid border-gray-200">
              <div
                onClick={() => setselected("wishlist")}
                className={`text-zinc-600 border-b-2 border-solid ${
                  selected === "wishlist" ? "border-primary" : "border-transparent"
                } px-4 py-1 cursor-pointer`}
              >
                <div className="text-inherit text-sm font-semibold">Wishlist</div>
              </div>
              <div
                onClick={() => setselected("orders")}
                className={`text-zinc-600 border-b-2 border-solid ${
                  selected === "orders" ? "border-primary" : "border-transparent"
                } px-4 py-1 cursor-pointer`}
              >
                <div className="text-inherit text-sm font-semibold">Orders</div>
              </div>
              <div
                onClick={() => setselected("cart")}
                className={`text-zinc-600 border-b-2 border-solid ${
                  selected === "cart" ? "border-primary" : "border-transparent"
                } px-4 py-1 cursor-pointer`}
              >
                <div className="text-inherit text-sm font-semibold">Cart</div>
              </div>
            </div>
            <div className="p-4">
              {selected === "wishlist" && (
                <>
                  <div className="mb-5 cursor-pointer">
                    {customer?.wishlist.length < 1 ? (
                      <div className="text-center text-sm text-zinc-600">No Products Found</div>
                    ) : (
                      customer?.wishlist?.map((prod) => (
                        <div className="flex">
                          <div className="w-8 h-8">
                            <img className="w-full h-full" src={prod?.images[0]?.url} />
                          </div>
                          <div className="w-full text-xs">{prod?.name}</div>
                        </div>
                      ))
                    )}
                  </div>
                </>
              )}

              {selected === "orders" && (
                <>
                  {!orders ? (
                    <div className="text-center text-sm text-zinc-600">No Orders Found</div>
                  ) : (
                    orders?.map((order) => (
                      <a target="_blank" href={`/admin/order/${order._id}`}>
                        <div
                          key={order?._id}
                          className="mb-5 cursor-pointer bg-zinc-50 p-2 rounded"
                        >
                          <div className="flex items-center justify-between">
                            <div className="text-primary text-xs">#${order?.invoiceID}</div>
                            <div className="text-zinc-500 text-xxs">
                              {moment(order?.createdAt).fromNow()}
                            </div>
                          </div>
                          <div className="py-1 text-xs text-zinc-600">
                            {order?.products.length} Products
                          </div>

                          <div className="text-xs">
                            {order?.pickupAddress?.street +
                              ", " +
                              order?.pickupAddress?.suburb +
                              ", " +
                              order?.pickupAddress?.zipcode +
                              ", " +
                              order?.pickupAddress?.state}
                          </div>
                        </div>
                      </a>
                    ))
                  )}
                </>
              )}

              {selected === "cart" && (
                <>
                  {customer?.cart?.products.length < 1 ? (
                    <div className="text-center text-sm text-zinc-600">No Products Found</div>
                  ) : (
                    <>
                      <div className="flex items-center justify-between text-xs text-zinc-700">
                        <div>Subtotal</div>
                        <div>${customer?.cart?.cartSubTotal}</div>
                      </div>
                      {customer?.cart?.coupon && (
                        <div className="flex items-center justify-between text-xs text-zinc-700">
                          <div>Coupon</div>
                          <div className="uppercase">{`${customer?.cart?.coupon} -(${customer?.cart?.discounted})`}</div>
                        </div>
                      )}

                      <div className="flex items-center justify-between text-xs text-zinc-700">
                        <div>Total</div>
                        <div className="uppercase">${customer?.cart?.cartTotal}</div>
                      </div>
                      <div className="mt-5">
                        {customer?.cart?.products?.map((prod) => (
                          <div
                            key={prod?.product?._id}
                            className="mb-5 cursor-pointer bg-zinc-50 p-2"
                          >
                            <div className="flex">
                              <div className="w-8 h-8">
                                <img
                                  className="w-full h-full"
                                  src={prod?.product?.images[0]?.url}
                                />
                              </div>
                              <div className="w-full text-xs">{prod?.product?.name}</div>
                            </div>
                            <div className="text-xxs text-secondary font-semibold pl-7">
                              ${prod?.price}
                            </div>
                          </div>
                        ))}
                      </div>
                    </>
                  )}
                </>
              )}
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default PanelCustomer;
