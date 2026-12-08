import _ from "lodash";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addBrandtoMerchant,
  // removeBrand,
  searchBrand,
  viewMerchant,
} from "../../../../../redux/merchant/merchantActions";
import { ADMIN_MERCHANT_SEARCH_BRAND_RESET } from "../../../../../redux/merchant/merchantTypes";

const MerchantAddBrands = ({ mid }) => {
  // hooks
  const dispatch = useDispatch();

  const merchantState = useSelector((state) => state.merchantState);
  const { merchant, search, error, loading } = merchantState;
  // STATE

  const [companyName, setCompanyName] = useState("");

  const [formErrors, setformErrors] = useState({});
  const [brandSlug, setbrandSlug] = useState("");
  const [brandSearch, setbrandSearch] = useState("");
  const [brandId, setbrandId] = useState("");
  const [brandcutAmount, setbrandcutAmount] = useState("");

  // VALIDATION
  const handleValidation = () => {
    let errors = {};
    let formIsValid = true;

    //Name
    if (!brandSlug) {
      formIsValid = false;
      errors["brandSlug"] = "Brand Name Cannot be empty";
    }
    //price
    // if (!brandcutAmount) {
    //   formIsValid = false;
    //   errors["brandcut"] = "Brand Cut Cannot be empty";
    // }

    setformErrors(errors);
    return formIsValid;
  };

  useEffect(() => {
    if (merchant) {
      setCompanyName(merchant && merchant.companyName);
    } else {
      dispatch(viewMerchant(mid));
    }

    if (brandSearch.length > 1) {
      dispatch(searchBrand(brandSearch));
    } else {
      dispatch({ type: ADMIN_MERCHANT_SEARCH_BRAND_RESET });
    }
  }, [merchant, mid, brandSearch]);

  const addBrandHandler = () => {
    if (handleValidation()) {
      let brand = {
        brandSlug,
        brandId,
        cutAmount: brandcutAmount,
      };
      setbrandSlug("");
      setbrandcutAmount("");
      setbrandId("");
      dispatch(addBrandtoMerchant(mid, brand));
      console.log(brand);
    }

    // console.log("added");
  };

  const setbrandHandler = (brand) => {
    setbrandSlug(brand.slug);
    setbrandSearch(brand.name);
    setbrandId(brand._id);
    dispatch({ type: ADMIN_MERCHANT_SEARCH_BRAND_RESET });
  };
  // const onAddCut = (e) => {
  //   const re = /^[0-9\b]+$/;
  //   if (e.target.value === "" || re.test(e.target.value)) {
  //     setbrandcutAmount(e.target.value);
  //   }
  // };

  return (
    <div className="m-4">
      <h2 s className="ml-1 uppercase mb-6 tracking-wide font-semibold text-zinc-600">
        {companyName}
      </h2>
      {error && <p className="text-red-400">{error}</p>}

      <div className="bg-white p-4 rounded-md">
        <div className="flex flex-col lg:flex-row">
          <div className="col-lg-12">
            <div className="mb-3 autocomplete-rel">
              <label htmlFor="" className="my-label">
                Search:
              </label>
              <input
                type="text"
                className="my-input"
                placeholder="Enter Brand Name"
                value={brandSearch}
                onChange={(e) => setbrandSearch(e.target.value)}
                autoComplete="off"
              />
            </div>
            {_.isEmpty(search) || brandSearch == search?.name ? null : (
              <div onClick={() => setbrandHandler(search)} className="autocomplete-hint">
                {search?.name}
              </div>
            )}
          </div>
        </div>

        {/* <div className="flex flex-col lg:flex-row">
          <div className="lg:w-1/2 w-full px-1.5">
            <div className="mb-3 autocomplete-rel">
              <label htmlFor="" className="my-label">
                slug:
              </label>
              <input
                type="text"
                className="my-input"
                placeholder="Enter Brand Name"
                value={brandSlug}
                onChange={(e) => setbrandSlug(e.target.value)}
                readOnly={true}
              />
              <p className="mr-2">{formErrors["brandSlug"]}</p>
            </div>
          </div>
          <div className="lg:w-1/2 w-full px-1.5">
            <div className="mb-3 autocomplete-rel">
              <label htmlFor="" className="my-label">
                Cut:
              </label>
              <input
                type="number"
                className="my-input"
                placeholder="Enter Brand Name"
                value={brandcutAmount}
                step=".01"
                min="0"
                onChange={(e) => setbrandcutAmount(e.target.value)}
              />
              <p>{formErrors["brandcut"]}</p>
            </div>
          </div>
        </div> */}
      </div>

      <div className="flex justify-content-end mt-6">
        <button onClick={addBrandHandler} className="btn--primary">
          ADD BRAND
        </button>
      </div>
    </div>
  );
};

export default MerchantAddBrands;
