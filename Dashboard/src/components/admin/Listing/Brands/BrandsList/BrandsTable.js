import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import PermissionWrapper from "../../../../../config/PermissionWrapper";
import { deleteBrandFromAll } from "../../../../../redux/brand/brandActions";
import Loader from "../../../../Layout/Loader";
import { Table } from "../../../../reusable/reuseableComponents/Table";
import TableData from "../../../../reusable/reuseableComponents/TableData";
import { RiEditBoxLine } from "react-icons/ri";
import { AiOutlineCloseSquare } from "react-icons/ai";

export default function BrandsTable({ brandslist }) {
  const dispatch = useDispatch();

  const brandState = useSelector((state) => state.brandState);
  const { error, deletedBrand, loading } = brandState;

  const deleteHandler = (id) => {
    if (window.confirm("are you sure ?")) {
      dispatch(deleteBrandFromAll(id));
    }
  };
  return (
    <div className="mt-2">
      <Table titles={["brand name", "active", "Action"]}>
        {loading ? (
          <Loader />
        ) : (
          brandslist?.length > 0 &&
          brandslist.map((brand, index) => (
            <>
              <TableData
                dataFields={["name", "isActive"]}
                statusFields={["isActive"]}
                srNo={index + 1}
                data={brand}
                key={index}
              >
                {/* <td className="px-2 py-2 w-96">
                  {brand.brandCategories.map((cat) => (
                    <span
                      key={cat}
                      className="px-2 mr-3 mb-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-zinc-100 text-zinc-500"
                    >
                      {cat}
                    </span>
                  ))}
                </td> */}
                <td className="flex mt-3 justify-start">
                  <PermissionWrapper allowance="W_BRANDS">
                    <Link to={`/brands/update/${brand._id}`}>
                      <RiEditBoxLine className="mr-2" size={20} />
                    </Link>
                  </PermissionWrapper>
                  <PermissionWrapper allowance="D_BRANDS">
                    <AiOutlineCloseSquare
                      className="text-red-300"
                      size={20}
                      onClick={() => deleteHandler(brand._id)}
                    />
                  </PermissionWrapper>
                </td>
              </TableData>
            </>
          ))
        )}
      </Table>
    </div>
  );
}
