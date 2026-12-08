import React from "react";
import { Link } from "react-router-dom";
import PermissionWrapper from "../../../../../config/PermissionWrapper";
import { Table } from "../../../../reusable/reuseableComponents/Table";
import TableData from "../../../../reusable/reuseableComponents/TableData";
import { RiEditBoxLine } from "react-icons/ri";
import { AiOutlineCloseSquare, AiOutlinePlus } from "react-icons/ai";

export default function CollectionTable({ collections, deleteHandler }) {
  return (
    <Table titles={["Image", "Name", "Type", ""]}>
      {collections?.length > 0 &&
        collections.map((collection) => (
          <TableData
            dataFields={["name", "collectionType", "tag"]}
            data={collection}
            type="collection"
          >
            <td className="flex mt-20">
              <PermissionWrapper allowance="W_COLLECTIONS">
                {collection.collectionType == "GROUP" ? (
                  <Link to={`/collection/view/${collection._id}`}>
                    <AiOutlinePlus className="mr-2" size={25} />
                  </Link>
                ) : null}
                <Link to={`/collection/update/${collection._id}`}>
                  <RiEditBoxLine className="mr-2" size={25} />
                </Link>
              </PermissionWrapper>
              <PermissionWrapper allowance="D_COLLECTIONS">
                <AiOutlineCloseSquare
                  className="text-red-400"
                  size={25}
                  onClick={() => deleteHandler(collection._id)}
                />
              </PermissionWrapper>
            </td>
          </TableData>
        ))}
    </Table>
  );
}
