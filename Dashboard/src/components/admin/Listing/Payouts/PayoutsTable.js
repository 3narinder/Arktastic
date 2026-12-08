/* eslint-disable react/jsx-no-target-blank */

import { Link } from "react-router-dom";
import moment from "moment";
import PermissionWrapper from "../../../../config/PermissionWrapper";
import { Table } from "../../../reusable/reuseableComponents/Table";
import TableData from "../../../reusable/reuseableComponents/TableData";
import { RiEditBoxLine } from "react-icons/ri";

const PayoutsTable = ({ orderProducts, role }) => {
  return (
    <>
      <Table
        titles={[
          "due date",
          "status",
          "payout amount",
          "merchant",
          "agent",
          "deliverydate",
          "returndate",
        ]}
      >
        {orderProducts?.length > 0 &&
          orderProducts?.map((order) => (
            <TableData data={order}>
              <td className="px-6 py-5  text-sm text-zinc-500">
                {order.returnEligibilityDate
                  ? moment(order.returnEligibilityDate).add(1, "day").format("ll")
                  : "--"}
              </td>
              <td className="px-6 py-4  capitalize text-center">
                <span
                  className={`status text-center whitespace-nowrap ${
                    order.isPaid ? "status-green" : "status-red"
                  }`}
                >
                  {order.isPaid
                    ? "paid"
                    : moment().isAfter(order.returnEligibilityDate)
                    ? "pending"
                    : "not eligible"}
                </span>
              </td>
              <td className="px-6 py-5  text-sm text-zinc-500">
                {(
                  order?.payoutAmounts?.rawTotal -
                  (order?.payoutAmounts?.importDuty + order?.payoutAmounts?.delivery)
                ).toFixed(2)}
              </td>
              <td className="px-6 py-5  text-sm text-zinc-500">{order.merchant.name}</td>
              <td className="px-6 py-5  text-sm text-zinc-500">{order.deliveryAgent || "--"}</td>
              <td className="px-6 py-5  text-sm text-zinc-500">
                {order.deliveryDate ? moment(order?.deliveryDate).format("ll") : "Not Available"}
              </td>
              <td className="px-6 py-5  text-sm text-zinc-500">
                {order.returnEligibilityDate
                  ? moment(order.returnEligibilityDate).format("ll")
                  : "Not Available"}
              </td>

              <td className="mx-auto my-auto">
                <PermissionWrapper allowance="W_PAYOUTS">
                  <Link to={`/payouts/update/${order._id}`}>
                    <RiEditBoxLine size={20} />
                  </Link>
                </PermissionWrapper>
              </td>
            </TableData>
          ))}
      </Table>
    </>
  );
};

export default PayoutsTable;
