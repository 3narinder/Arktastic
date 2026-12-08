import { Table } from "../../../../components/reusable/reuseableComponents/Table";
import TableData from "../../../../components/reusable/reuseableComponents/TableData";
import MySelect from "../../../../components/reusable/reuseableComponents/MySelect";
import { RiCoupon2Line } from "react-icons/ri";
import { BsBag, BsCart, BsCheck2All } from "react-icons/bs";
import moment from "moment";
import { TbArrowDown, TbArrowsDownUp, TbArrowUp } from "react-icons/tb";
const ReportProductTable = ({ list, pagenumber }) => {
  return (
    <Table titles={["#", "name", "views", "sold", "date", "stock"]}>
      {list?.map((it, i) => (
        <TableData index={pagenumber == 1 ? i + 1 : 30 * (pagenumber - 1) + i + 1}>
          <td className="px-6 py-5 text-sm text-zinc-500">{it?.name}</td>

          <td className="px-6 py-5 text-sm text-zinc-500">
            <div className="flex items-center">
              <div className="mr-2">{it?.metrics?.count}</div>
              <div className="">
                {it?.metrics?.count == it?.previous?.count ? (
                  <div className="flex items-center justify-center mr-2">
                    <TbArrowsDownUp size={18} className="text-yellow-500" />
                  </div>
                ) : (it?.metrics?.count || 0) - (it?.previous?.count || 0) > 0 ? (
                  <div className="flex items-center justify-center">
                    <TbArrowUp size={18} className="text-teal-600" />
                    <span className="ml-1 text-xxs text-zinc-600">+</span>
                  </div>
                ) : (
                  <div className="flex items-center justify-center">
                    <TbArrowDown size={18} className="text-red-500" />
                    <span className="ml-1 text-xs text-zinc-500">-</span>
                  </div>
                )}
              </div>
              <div className="text-xs text-zinc-500">
                {(it?.metrics?.count || 0) - (it?.previous?.count || 0)}
              </div>
            </div>
          </td>
          <td className="px-6 py-5 text-sm text-zinc-500">{it?.metrics?.sold || 0}</td>
          <td className="px-6 py-5 text-sm text-zinc-">
            {moment(it.createdAt).format("DD/MM/YYYY")}
          </td>
          <td className="px-6 py-5  text-sm text-zinc-500">{it?.metaData.stock}</td>
        </TableData>
      ))}
    </Table>
  );
};

export default ReportProductTable;
