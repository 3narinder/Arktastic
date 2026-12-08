import { lazy, useState } from "react";
import { Link } from "react-router-dom";
import { useLocation } from "react-router-dom";
import { useDispatch } from "react-redux";
import { customProductExport } from "../../../redux/products/productActions";
import { BiExport, BiSend } from "react-icons/bi";

const MyModal = lazy(() => import("../reuseableComponents/MyModal"));

const ProductHeaderAdmin = ({ merchant, status }) => {
  const location = useLocation();
  const dispatch = useDispatch();
  const [openModal, setopenModal] = useState(false);
  const [stock, setstock] = useState(false);
  console.log(stock);
  const productFields = [
    "id",
    "name",
    "description",
    "price",
    "mrp",
    "rawPrice",
    "origionalPrice",
    "images",
    "brand",
    "color",
    "gtin",
    "productSku",
    "isDraftReason",
  ];

  const handleExport = () => {
    const values = Array.from(document.querySelectorAll(".fieldsname"))
      .filter((checkbox) => checkbox.checked)
      .map((checkbox) => checkbox.name);
    let q = location.search;
    if (stock) {
      q += "&stock=true";
    }
    console.log(q);

    dispatch(customProductExport(q, { fields: values }));
  };

  const selectAll = () => {
    var checkboxes = document.querySelectorAll(".fieldsname");
    for (var i = 0; i < checkboxes.length; i++) {
      checkboxes[i].checked ? (checkboxes[i].checked = false) : (checkboxes[i].checked = true);
      //  checkboxes[i].checked = true;
    }
  };

  return (
    <>
      <nav className="flex items-center flex-wrap w-screen md:w-auto justify-between  capitalize">
        <div className="flex flex-row order-2 md:order-1">
          <Link to={`/merchant/products?mid=${merchant?._id}&status=all`}>
            <li
              className={`${
                (status === "all" || !status) && "border-b-2 "
              }text-zinc-600 text-xs border-green-500 py-4 px-6 block hover:text-green-500  focus:outline-none   font-medium 
            `}
            >
              all
            </li>
          </Link>
          <Link to={`/merchant/products?mid=${merchant?._id}&status=active`}>
            <li
              className={`${
                status === "active" && "border-b-2 "
              }border-green-500  text-zinc-600 text-xs py-4 px-6 block hover:text-green-500  focus:outline-none   font-medium `}
            >
              active
            </li>
          </Link>
          <Link to={`/merchant/products?mid=${merchant?._id}&status=draft`}>
            <li
              className={`${
                status === "draft" && "border-b-2 "
              }border-green-500  text-zinc-600 text-xs py-4 px-6 block hover:text-green-500  focus:outline-none   font-medium `}
            >
              draft
            </li>
          </Link>
        </div>
        <button
          className="btn--secondary order-1 md:order-2 mt-2 md:mr-2 h-10"
          onClick={() => setopenModal(true)}
        >
          export products <BiExport className="ml-2" size={22} />
        </button>
      </nav>
      <MyModal isOpen={openModal} setIsOpen={setopenModal}>
        <div className="p-3">
          <div className="flex flex-col justify-center h-auto w-96">
            <div className="flex justify-between">
              <h5 className="text-left text-zinc-500 mb-5 text-sm capitalize">
                Please select product fields for export :{" "}
              </h5>

              <div className="relative inline-block w-10 mr-2 align-middle select-none transition duration-200 ease-in">
                <input
                  type="checkbox"
                  name="all"
                  id="toggle-all"
                  onClick={selectAll}
                  className="toggle-checkbox select-all absolute block w-6 h-6 rounded-full bg-white border-4 appearance-none cursor-pointer"
                />
                <label
                  for="toggle-all"
                  className="toggle-label  block overflow-hidden h-6 rounded-full bg-zinc-300 cursor-pointer"
                ></label>
                {/* <label
                  for="toggle"
                  className="text-xs whitespace-nowrap text-center text-zinc-500 uppercase"
                >
                  All
                </label> */}
              </div>

              {/* stock button */}
              <div className="">
                <button
                  onClick={(e) => setstock(!stock)}
                  className={`${
                    stock == true ? "bg-blue-400" : "bg-zinc-300"
                  } px-1.5 py-0.5 rounded-md text-white text-sm`}
                >
                  in stock
                </button>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-9 w-full">
              {productFields.map((key, index) => (
                <div
                  key={key}
                  className="relative inline-block w-12 mr-2 align-middle select-none transition duration-200 ease-in"
                >
                  <input
                    type="checkbox"
                    name={key}
                    id={`toggle-${index}`}
                    className="toggle-checkbox fieldsname absolute block w-6 h-6 rounded-full bg-white border-4 appearance-none cursor-pointer"
                  />
                  <label
                    for={`toggle-${index}`}
                    className="toggle-label block overflow-hidden h-6 rounded-full bg-zinc-300 cursor-pointer"
                  ></label>
                  <label for="toggle" className="text-xs text-center text-zinc-500 uppercase">
                    {key}
                  </label>
                </div>
              ))}

              <div className="relative inline-block w-12 mr-2 align-middle select-none transition duration-200 ease-in">
                <input
                  type="checkbox"
                  name="isActive"
                  id={`toggle`}
                  className="toggle-checkbox fieldsname absolute block w-6 h-6 rounded-full bg-white border-4 appearance-none cursor-pointer"
                />
                <label
                  for={`toggle`}
                  className="toggle-label block overflow-hidden h-6 rounded-full bg-zinc-300 cursor-pointer"
                ></label>
                <label for="toggle" className="text-xs text-center text-zinc-500 uppercase">
                  Availability
                </label>
              </div>
            </div>
          </div>
          <button className="btn btn--primary mt-5" onClick={handleExport}>
            Receive Export <BiSend size={22} className="ml-2" />
          </button>
        </div>
      </MyModal>
    </>
  );
};

export default ProductHeaderAdmin;
