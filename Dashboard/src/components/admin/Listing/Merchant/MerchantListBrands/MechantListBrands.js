import _ from "lodash";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  removeBrandfromMerchant,
  viewMerchant,
} from "../../../../../redux/merchant/merchantActions";
import Loader from "../../../../Layout/Loader";
import { Table } from "../../../../reusable/reuseableComponents/Table";
import TableData from "../../../../reusable/reuseableComponents/TableData";
import { AiOutlineCloseSquare } from "react-icons/ai";
import { Link } from "react-router-dom";

const MechantListBrands = ({ mid }) => {
  // hooks
  const dispatch = useDispatch();

  const merchantState = useSelector((state) => state.merchantState);
  const { merchant, loading, error } = merchantState;

  const [companyName, setCompanyName] = useState("");
  useEffect(() => {
    if (merchant) {
      setCompanyName(merchant && merchant.companyName);
    } else {
      dispatch(viewMerchant(mid));
    }
  }, [merchant]);

  const deleteBrandHandler = (id) => {
    if (window.confirm("Are you sure ?")) {
      dispatch(removeBrandfromMerchant(mid, id));
    }
  };
  return (
    <div className="p-4">
      <div className="flex items-center justify-between px-6 py-4 rounded-md bg-white mb-4">
        <h2 className="uppercase font-semibold text-zinc-600 text-center">{companyName}</h2>
        {error && <p className="text-red-400">{error}</p>}

        <div className="">
          <Link to={`/merchant/addbrands/${merchant?._id}`}>
            <button className="btn--primary">Add Brand</button>
          </Link>
        </div>
      </div>

      {loading ? (
        <div className="w-full h-full relative">
          <Loader />
        </div>
      ) : (
        merchant?.brands.length > 0 && (
          <Table titles={["name", "type", "cut"]}>
            {merchant.brands.map((brand) => (
              <TableData dataFields={["name", "brandType"]} data={brand.brandId}>
                <td className="px-4 py-4 whitespace-nowrap text-sm text-zinc-500">
                  {brand.cutAmount}
                </td>
                <td
                  style={{ cursor: "pointer", fontSize: "16px" }}
                  onClick={() => deleteBrandHandler(brand._id)}
                >
                  <AiOutlineCloseSquare size={20} className="text-red-600" />
                </td>
              </TableData>
            ))}
          </Table>
        )
      )}
    </div>
  );
};

export default MechantListBrands;
