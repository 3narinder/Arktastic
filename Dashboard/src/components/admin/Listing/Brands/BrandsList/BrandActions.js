import { useState, useEffect, useCallback } from "react";
import PermissionWrapper from "../../../../../config/PermissionWrapper";
import { debounce } from "lodash";
import { debounceDelay } from "../../../../../config/Reusable";
import { SearchInputField } from "../../../../reusable/InputField/InputField";
const BrandActions = ({ settype, setBrandKeyword }) => {
  const [brandSearch, setbrandSearch] = useState(null);

  // const handleSubmit = () => {
  //   //dispatch(refreshBrand());
  // };

  useEffect(() => {
    debounceBrandSearch(brandSearch);
  }, [brandSearch]);

  const debounceBrandSearch = useCallback(
    debounce((brand) => {
      setBrandKeyword(brand);
    }, debounceDelay),
    []
  );

  return (
    <PermissionWrapper allowance="W_BRANDS">
      <div className="flex items-center mb-4 mt-4">
        <div className="w-full">
          <SearchInputField
            placeholder="search by brand name"
            onChange={(e) => setbrandSearch(e.target.value)}
          />
        </div>
        <div className="w-3/12 flex items-center justify-end ml-3 mr-1">
          <a className="btn--primary block text-center" href="/brands/add">
            Add Brand
          </a>
          <div className="ml-2 block">
            <select
              className="btn--simple block text-center"
              name="type"
              label="type"
              onChange={(e) => settype(e.target.value)}
            >
              <option value="" disabled>
                Sort By
              </option>
              <option value="" selected>
                ALL
              </option>
              <option value="LIFESTYLE">LIFESTYLE</option>
              <option value="LUXURY">LUXURY</option>
            </select>
          </div>
        </div>
      </div>
    </PermissionWrapper>
  );
};

export default BrandActions;
