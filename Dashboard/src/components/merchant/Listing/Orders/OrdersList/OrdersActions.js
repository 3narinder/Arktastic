import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { withRouter } from "../../../../../middleware/withRouter";

const OrdersActions = ({ location }) => {
  const navigate = useNavigate();

  const [type, settype] = useState("all");

  // let query = new URLSearchParams(location.search);
  // const mid = query.get("mid");

  useEffect(() => {
    navigate({
      pathname: "/orders",
      search: "type=" + type,
    });
  }, [type]);

  return (
    // style={{margin : "0 10px"}}
    //section-title
    // <div className="mt-2 mb-4 row ">
    //   <select
    //     onChange={(e) => settype(e.target.value)}
    //     value={type}
    //     name="type"
    //     id=""
    //     className="btn--simple "
    //   >
    //     <option value="all">All Orders</option>
    //     <option value="accepted">Accepted</option>
    //     <option value="Shipment Booked">Shipment Booked</option>
    //     <option value="Delivered">Delivered</option>
    //     <option value="refunded">Refunded</option>
    //     <option value="canceled">Canceled</option>
    //   </select>
    // </div>
    <nav className="flex flex-row flex-wrap capitalize  ">
      <li
        className={`${
          type === "all" && "border-b-2 "
        }border-green-500  text-zinc-600 py-4 px-6 block hover:text-green-500  focus:outline-none   font-medium text-sm `}
        onClick={() => settype("all")}
      >
        all
      </li>

      <li
        className={`${
          type === "accepted" && "border-b-2 "
        }border-green-500  text-zinc-600 py-4 px-6 block hover:text-green-500  focus:outline-none   font-medium text-sm `}
        onClick={() => settype("accepted")}
      >
        Accepted
      </li>

      <li
        className={`${
          type === "Shipment Booked" && "border-b-2 "
        }border-green-500  text-zinc-600 py-4 px-6 block hover:text-green-500  focus:outline-none   font-medium text-sm `}
        onClick={() => settype("Shipment Booked")}
      >
        Shipment Booked
      </li>
      <li
        className={`${
          type === "Delivered" && "border-b-2 "
        }border-green-500  text-zinc-600 py-4 px-6 block hover:text-green-500  focus:outline-none   font-medium text-sm `}
        onClick={() => settype("Delivered")}
      >
        Delivered
      </li>
      <li
        className={`${
          type === "refunded" && "border-b-2 "
        }border-green-500  text-zinc-600 py-4 px-6 block hover:text-green-500  focus:outline-none   font-medium text-sm `}
        onClick={() => settype("refunded")}
      >
        Refunded
      </li>
      <li
        className={`${
          type === "canceled" && "border-b-2 "
        }border-green-500  text-zinc-600 py-4 px-6 block hover:text-green-500  focus:outline-none   font-medium text-sm `}
        onClick={() => settype("canceled")}
      >
        Canceled
      </li>
    </nav>
  );
};

export default withRouter(OrdersActions);
