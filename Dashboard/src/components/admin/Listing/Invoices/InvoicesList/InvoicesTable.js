import moment from "moment";
import { Link } from "react-router-dom";
import { Table } from "../../../../reusable/reuseableComponents/Table";
import TableData from "../../../../reusable/reuseableComponents/TableData";
import PermissionWrapper from "../../../../../config/PermissionWrapper";
import Loader from "../../../../Layout/Loader";

import React from "react";

const InvoicesTable = ({ invoices }) => {
  return (
    <div className="mt-4">
      <Table titles={["#", "items", "merchant", "price", "status", "paid", "ordered"]}>
        {!invoices ? (
          <Loader />
        ) : (
          invoices?.length > 0 &&
          invoices.map((order, index) => (
            <>
              <TableData
                dataFields={["order.merchant.name", "price", "orderStatus", "isPaid"]}
                statusFields={["orderStatus", "isPaid"]}
                index={index + 1}
                data={order}
                type="invoices"
              >
                <td className="px-6 py-5  text-sm text-zinc-500">
                  {moment(order.createdAt).format("ll")}
                </td>
                <td className="m-auto">
                  <PermissionWrapper allowance="W_ORDERS">
                    <a href={order?.order?.invoice} target="_blank">
                      <span className="text-primary">{order?.order?.invoice ? "View" : "--"}</span>
                    </a>
                  </PermissionWrapper>
                </td>
              </TableData>
            </>
          ))
        )}
      </Table>
    </div>
  );
};

export default InvoicesTable;
