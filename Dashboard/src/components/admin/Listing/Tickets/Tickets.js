/* eslint-disable no-script-url */
/* eslint-disable jsx-a11y/anchor-is-valid */
import React, { useEffect, useState } from "react";
import Loader from "../../../Layout/Loader";
// import Avatar from "@material-ui/core/Avatar";

import { useDispatch, useSelector } from "react-redux";
import { getAllTickets, assignTicket } from "../../../../redux/Ticket/ticketActions";
import { Link } from "react-router-dom";
import { Table } from "../../../../components/reusable/reuseableComponents/Table";
import TableData from "../../../../components/reusable/reuseableComponents/TableData";
import { FiCheckCircle, FiFilter, FiMessageSquare, FiSearch } from "react-icons/fi";
const Tickets = () => {
  const dispatch = useDispatch();
  const ticket = useSelector((state) => state.ticket);
  const { loading, tickets, error, assigned } = ticket;

  useEffect(() => {
    dispatch(getAllTickets());
  }, [dispatch]);

  return (
    <>
      <div className="tickets">
        <header className="tickets__heading flex justify-between items-center">
          <h2 className="uppercase mx-auto my-3 font-semibold text-zinc-500">Tickets</h2>
        </header>

        <section>
          <Table titles={["#", "subject", "status", "assignedTo", "RaisedBy"]}>
            {tickets?.length > 0 &&
              tickets.map((ticket, index) => (
                <TableData data={ticket} index={index + 1}>
                  <td className="px-6 py-5  text-sm text-zinc-500">{ticket.subject}</td>
                  <td className="px-6 py-4 whitespace-nowrap capitalize">
                    <span
                      className={`status ${
                        ticket.status === "OPEN"
                          ? "status-red"
                          : ticket.status === "PENDING"
                          ? "status-yellow"
                          : "status-green"
                      }`}
                    >
                      {ticket.status}
                    </span>
                  </td>
                  <td className="px-6 py-5  text-sm text-zinc-500">
                    {ticket?.assignTo?.firstName || "--"}
                  </td>
                  <td className="px-6 py-5  text-sm text-zinc-500">{ticket.merchant.name}</td>
                  <td className="px-6 py-5  text-sm text-zinc-500">
                    {ticket.assignTo ? (
                      <FiCheckCircle
                        size={21}
                        className="ticketstable__icons"
                        style={{ color: "#AAAAAA", cursor: "not-allowed" }}
                      />
                    ) : (
                      <FiCheckCircle
                        size={21}
                        className="ticketstable__icons"
                        onClick={() => dispatch(assignTicket(ticket._id))}
                        style={{ color: "rgb(52,198,52)" }}
                      />
                    )}
                  </td>
                  <td className="px-6 py-5  text-sm text-zinc-500">
                    <Link to={`/tickets/chat/${ticket._id}`}>
                      <FiMessageSquare size={21} className="ticketstable__icons" />
                    </Link>
                  </td>
                </TableData>
              ))}
          </Table>
        </section>
      </div>
    </>
  );
};

export default Tickets;
