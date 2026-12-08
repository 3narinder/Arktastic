import _ from "lodash";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { viewMerchant } from "../../../../../redux/merchant/merchantActions";
import Loader from "../../../../Layout/Loader";
const MerchantView = ({ mid }) => {
  // hooks
  const dispatch = useDispatch();

  // STATE
  const [formErrors, setformErrors] = useState({});

  // const [brandName, setbrandName] = useState("");
  // const [brandType, setbrandType] = useState("lifestyle");
  // const [brandcutAmount, setbrandcutAmount] = useState("");

  const [name, setName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [mainContact, setMainContact] = useState("");
  const [internalContacts, setInternalContacts] = useState("");
  const [payoutPeriod, setpayoutPeriod] = useState(0);
  const [companyEmail, setCompanyEmail] = useState("");

  const merchantState = useSelector((state) => state.merchantState);
  const { merchant, search, loading } = merchantState;

  // VALIDATION
  // const handleValidation = () => {
  //   let errors = {};
  //   let formIsValid = true;

  //   //Name
  //   if (!brandName) {
  //     formIsValid = false;
  //     errors["brandname"] = "Brand Name Cannot be empty";
  //   }
  //   //price
  //   if (!brandcutAmount) {
  //     formIsValid = false;
  //     errors["brandcut"] = "Brand Cut Cannot be empty";
  //   }

  //   setformErrors(errors);
  //   return formIsValid;
  // };

  useEffect(() => {
    if (merchant) {
      setName(merchant && merchant.name);
      setCompanyName(merchant && merchant.companyName);
      setMainContact(merchant && merchant.mainContact);
      setInternalContacts(merchant && merchant.internalContacts);
      setpayoutPeriod(merchant && merchant.payoutPeriod);
      setCompanyEmail(merchant && merchant.companyEmail);
    } else {
      dispatch(viewMerchant(mid));
    }

    // if (brandName.length > 1) {
    //   dispatch(searchBrand(brandName));
    // } else {
    //   dispatch({ type: ADMIN_MERCHANT_SEARCH_BRAND_RESET });
    // }
  }, [merchant]);

  // const setbrandHandler = (brand) => {
  //   setbrandName(brand.name);
  //   setbrandType(brand.brandType);
  // };

  // const addBrandHandler = () => {
  //   if (handleValidation()) {
  //     let brand = {
  //       name: brandName,
  //       brandType,
  //       cutAmount: brandcutAmount,
  //     };
  //     setbrandName("");
  //     setbrandcutAmount("");
  //     setbrandType("lifestyle");
  //     dispatch(addBrand(mid, brand));
  //   }
  // };

  // const deleteBrandHandler = (id) => {
  //   if (window.confirm("Are you sure ?")) {
  //     dispatch(removeBrand(mid, id));
  //   }
  // };
  return (
    <div className="merchant-create">
      <div className="flex flex-col lg:flex-row ">
        <div className="lg:w-1/2 w-full px-1.5 mr-4">
          {loading ? (
            <Loader></Loader>
          ) : (
            <>
              <div className="mb-3">
                <label htmlFor="" className="my-label">
                  Name:
                </label>
                <input
                  type="text"
                  disabled={true}
                  className="my-input"
                  placeholder="Enter Merchant Name"
                  value={name}
                />
              </div>
              <div className="mb-3">
                <label htmlFor="" className="my-label">
                  Company Name:
                </label>
                <input
                  type="text"
                  disabled={true}
                  className="my-input"
                  placeholder="Enter Company Name"
                  value={companyName}
                />
              </div>

              <div className="mb-3">
                <label htmlFor="" className="my-label">
                  Email Address:
                </label>
                <input
                  type="text"
                  disabled={true}
                  className="my-input"
                  placeholder="Company Email Address"
                  value={companyEmail}
                />
              </div>
              <div className="mb-3">
                <label htmlFor="" className="my-label">
                  Payout period:
                </label>
                <input
                  type="text"
                  disabled={true}
                  className="my-input"
                  placeholder="Payout period"
                  value={payoutPeriod}
                />
              </div>

              <div className="mb-3">
                <label htmlFor="" className="my-label">
                  Office Contact Number:
                </label>
                <input
                  type="text"
                  disabled={true}
                  className="my-input"
                  placeholder="Contact Number"
                  value={mainContact}
                />
              </div>
              <div className="mb-3">
                <label htmlFor="" className="my-label">
                  Internal Contact Number:
                </label>
                <input
                  type="text"
                  disabled={true}
                  className="my-input"
                  placeholder="Contact Number"
                  value={internalContacts}
                />
              </div>
            </>
          )}
        </div>

        <div className="lg:w-1/2 w-full px-1.5">
          <div className="mt-1 pb-3">
            <h3 className="">Manage Brands</h3>
            <p className="text-sm text-zinc-500 mb-4">
              You can select brands from already added brands to this merchant.
            </p>
            <div className="mt-2 flex items-center">
              <Link className="mr-2" to={`/merchant/addbrands/${mid}`}>
                <button className="btn--primary">Add</button>
              </Link>
              <Link className="mr-2" target="_blank" to={`/merchant/listbrands/${mid}`}>
                <button className="btn--primary">List</button>
              </Link>
            </div>
          </div>
          <hr />
          <div className="mt-2">
            <h3>Manage Products</h3>
            <p className="text-sm text-zinc-500 mb-4">Approve / Modify Products of this merchant</p>
            <div className="mt-2">
              <Link className="mr-2" to={`/super/merchant/products?mid=${mid}`}>
                <button className="btn--primary">Manage Products</button>
              </Link>
            </div>
          </div>
        </div>
        {/* <div className="lg:w-1/2 w-full px-1.5">
          <h5 className="text-center">Add Brands</h5>

          <div className="mb-3 autocomplete">
            <div className="flex flex-col lg:flex-row"  style={{ width: "50%" }}>
              <div className="w-full lg:w-1/2 px-1"  >
                <label htmlFor="" className="my-label">
                  Type:
                </label>
                <select
                  
                  onChange={(e) => setbrandType(e.target.value)}
                  value={brandType}
                  className="autocomplete-input"
                  name="brandtype"
                  id=""
                >
                  <option value="lifestyle">Lifestyle</option>
                  <option value="luxury">luxury</option>
                </select>
              </div>
              <div className="w-full lg:w-1/2 px-1"  >
                <label htmlFor="" className="my-label">
                  Cut:
                </label>
                <input
                  type="text"
                  className="autocomplete-input"
                  placeholder="Enter Brand Name"
                  value={brandcutAmount}
                  onChange={(e) => setbrandcutAmount(e.target.value)}
                />
              </div>
            </div>
            <div className="flex flex-col lg:flex-row"  style={{ width: "50%" }}>
              <div className="col-md-12">
                <div className="autocomplete-rel">
                  <label htmlFor="" className="my-label">
                    Name:
                  </label>
                  <input
                    type="text"
                    className="autocomplete-input"
                    placeholder="Enter Brand Name"
                    value={brandName}
                    onChange={(e) => setbrandName(e.target.value)}
                    autoComplete="off"
                  />
                  <button onClick={addBrandHandler} className="btn autocomplete-btn">
                    ADD
                  </button>
                </div>

                {_.isEmpty(search) || brandName == search?.name ? null : (
                  <div onClick={() => setbrandHandler(search)} className="autocomplete-hint">
                    {search?.name}
                  </div>
                )}
                <div>
                  <p className="mr-2">{formErrors["brandname"]}</p> <p>{formErrors["brandcut"]}</p>
                </div>
              </div>
            </div>
          </div>
          <div className="brand-list">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>type</th>
                  <th>Cut</th>
                  <th>delete</th>
                </tr>
              </thead>
              <tbody>
                {merchant?.brands.map((brand) => (
                  <tr key={brand._id}>
                    <td>{brand.name}</td>
                    <td>{brand.brandType}</td>
                    <td>{brand.cutAmount}%</td>
                    <td
                      style={{ cursor: "pointer", fontSize: "16px" }}
                      onClick={() => deleteBrandHandler(brand._id)}
                    >
                      x
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div> */}
      </div>
    </div>
  );
};

export default MerchantView;
