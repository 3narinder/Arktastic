import React from "react";
import "react-perfect-scrollbar/dist/css/styles.css";
import { Link } from "react-router-dom";
import PermissionWrapper from "../../../../../config/PermissionWrapper";
import { Table } from "../../../../reusable/reuseableComponents/Table";
import TableData from "../../../../reusable/reuseableComponents/TableData";
import moment from "moment";
import { AiOutlineCloseSquare } from "react-icons/ai";
import { RiEditBoxLine } from "react-icons/ri";

export default function CouponTable({ couponsList, deleteHandler }) {
  return (
    <div className="">
      <Table
        titles={[
          "coupon type",
          "name",
          "message",
          "maximum discount",
          "cart amount",
          "discount",
          "start",
          "expiry",
        ]}
      >
        {couponsList?.length > 0 &&
          couponsList.map((coupon) => (
            <TableData
              dataFields={["couponType", "name", "message", "allowedMaxDiscount", "minCartAmount"]}
              data={coupon}
            >
              <td className="text-zinc-500">{`${
                coupon.discountPercentage
                  ? coupon.discountPercentage + " %"
                  : coupon.discountAmount + " $"
              }`}</td>
              <td className="text-zinc-500 text-sm">
                {moment(coupon.startDate).format("MMM D, YY")}
              </td>
              <td className="text-zinc-500 text-sm">
                {moment(coupon.expiryDate).format("MMM D, YY")}
              </td>
              <td className=" flex mt-6 items-center justify-center">
                <PermissionWrapper allowance="W_COUPONS">
                  <Link to={`/coupon/update/${coupon._id}`}>
                    <RiEditBoxLine size={24} className="text-zinc-400" />
                  </Link>
                </PermissionWrapper>
                <PermissionWrapper allowance="D_COUPONS">
                  <AiOutlineCloseSquare
                    size={23}
                    className="text-red-400"
                    onClick={() => deleteHandler(coupon._id)}
                  />
                </PermissionWrapper>
              </td>
            </TableData>
          ))}
      </Table>
    </div>
  );
}
