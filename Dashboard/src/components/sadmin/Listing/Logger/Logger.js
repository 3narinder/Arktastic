import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import ReactPaginate from "react-paginate";
import { Link } from "react-router-dom";

import LoggerAction from "./LoggerAction";
import { listLogs } from "../../../../redux/admins/adminsActions";
import Loader from "../../../Layout/Loader";
import moment from "moment";
import { Table } from "../../../reusable/reuseableComponents/Table";
import TableData from "../../../reusable/reuseableComponents/TableData";

const Logger = () => {
  const dispatch = useDispatch();

  const [startDate, setStartDate] = useState(null);
  const [endDate, setendDate] = useState(null);
  const [perPage, setPerPage] = useState(30);
  const [currentPage, setCurrentPage] = useState(1);

  const adminState = useSelector((state) => state.adminState);
  const { logs, total, error, loading } = adminState;

  const pageCount = Math.ceil(total / perPage);
  // query
  function handlePageClick({ selected: selectedPage }) {
    setCurrentPage(selectedPage + 1);
  }

  useEffect(() => {
    dispatch(listLogs(perPage, currentPage, startDate, endDate));
  }, [startDate, endDate, currentPage]);

  console.log(logs);

  return (
    <div className="mb-4 mt-2">
      <LoggerAction
        startDate={startDate}
        setStartDate={setStartDate}
        setExpiryDate={setendDate}
        expiryDate={endDate}
      />

      <div className="bg-white container-fluid">
        <h4 className="p-2">
          Total found:<b> {total}</b>
        </h4>
        {loading ? (
          <Loader />
        ) : (
          <Table
            titles={["user", "roll", "entity", "action type", "time", "date"]}
          >
            {/* <div className="logs-item logs-heading">
              <div className="logs-item__account">
                <h5>USER</h5>
              </div>
              <div className="logs-item__entity">
                <h5>ENTITY</h5>
              </div>
              <div className="logs-item__date">
                <h5>ACTION TYPE</h5>
              </div>
              <div className="logs-item__date">
                <h5>TIME</h5>
              </div>
            </div> */}

            {logs &&
              logs?.map((log) => (
                <TableData data={log}>
                  <td className="text-sm text-zinc-500 py-2 pl-2">
                    {log?.adminId?.firstName}
                  </td>
                  <td className="text-sm  text-zinc-500 py-2 ">
                    {log?.adminId?.role === "ROLE_MERCHANT"
                      ? "Merchant"
                      : "Admin"}
                  </td>
                  {/* <td className="logs-item__entity">
                    {log.onModel == "Product" ? (
                      <Link
                        to={`${
                          log.onModel == "Product"
                            ? `/super/edit/${log.items[0]?._id}?mid=${log.items[0]?.merchant}`
                            : "#!"
                        }`}
                        target="_blank"
                      >
                        <h4>
                          {log?.onModel == "User"
                            ? log?.adminId?.firstName + " " + log?.adminId?.lastName
                            : log.onModel == "orderProduct"
                            ? log.items[0]._id
                            : log.items[0]?.name}
                        </h4>
                      </Link>
                    ) : (
                      <h4>
                        {log?.onModel == "User"
                          ? log?.adminId?.firstName + " " + log?.adminId?.lastName
                          : log.onModel == "orderProduct"
                          ? log.items[0]._id
                          : log.items[0]?.name}
                      </h4>
                    )}

                    <span>{log.items[0]?._id}</span>
                    {log.extras?.length > 0 && <h5>{log.extras[0]}</h5>}
                  </td> */}
                  <td className="text-sm  text-zinc-500 ">{log?.onModel}</td>
                  <td
                    className={`text-sm  text-zinc-500  ${log?.actionType
                      ?.toLowerCase()
                      ?.split(" ")
                      .join("-")}`}
                  >
                    {log?.actionType}
                  </td>
                  <td className="text-sm  text-zinc-500 pl-2">
                    <h5>{moment(log.createdAt).format("hh-mm a")}</h5>
                  </td>

                  <td className="text-sm  text-zinc-500 pl-2">
                    <h5>{moment(log.createdAt).format("DD-MM-YYYY")}</h5>
                  </td>
                </TableData>
              ))}
          </Table>
        )}
      </div>
      <ReactPaginate
        previousLabel={"previous"}
        nextLabel={"next"}
        breakLabel={"..."}
        breakClassName={"break-me"}
        pageCount={pageCount}
        marginPagesDisplayed={2}
        pageRangeDisplayed={5}
        onPageChange={handlePageClick}
        containerClassName={"pagination"}
        subContainerClassName={"pages pagination"}
        activeClassName={"active"}
        forcePage={currentPage - 1}
      />
    </div>
  );
};

export default Logger;
