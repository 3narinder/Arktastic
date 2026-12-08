import React, { useEffect } from "react";
// import InvoiceActions from "./InvoiceRead/InvoiceActions";
// import InvoiceRead from "./InvoiceRead/InvoiceRead";
// redux
import { useDispatch, useSelector } from "react-redux";

import { orderReadMerchant } from "../../../../redux/orders/ordersActions";

const Invoice = ({ oid, noui }) => {
  // Hooks
  const dispatch = useDispatch();
  // Selector
  const orderList = useSelector((state) => state.orderList);
  const { error, loading, singleOrder, message } = orderList;

  useEffect(() => {
    dispatch(orderReadMerchant(oid));
  }, [dispatch]);

  return (
    <div className="invoice__box">
      {/* {noui ? null : (
        <div className="no-print">
          <InvoiceActions singleOrder={singleOrder} />
        </div>
      )} */}
    </div>
  );
};

export default Invoice;
