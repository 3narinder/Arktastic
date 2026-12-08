import _ from "lodash";
import { useEffect, useState } from "react";
import { FiX } from "react-icons/fi";
import { useDispatch, useSelector } from "react-redux";
import {
  removeBrandfromMerchant,
  viewMerchant,
} from "../../../../../redux/merchant/merchantActions";
import Loader from "../../../../Layout/Loader";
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
    <div className="bg-white p-4">
      <h2 style={{ textTransform: "uppercase" }} className="text-center">
        {companyName}
      </h2>
      {error && <p className="text-red-400">{error}</p>}
      <hr />
      {loading ? (
        <div className="w-full h-full relative">
          <Loader />
        </div>
      ) : (
        merchant?.brands.length > 0 && (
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
                    <td>{brand?.brandId.name}</td>
                    <td>{brand?.brandId.brandType}</td>
                    <td>{brand?.cutAmount}%</td>
                    <td
                      style={{ cursor: "pointer", fontSize: "16px" }}
                      onClick={() => deleteBrandHandler(brand._id)}
                    >
                      <FiX size={16} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )
      )}
    </div>
  );
};

export default MechantListBrands;
