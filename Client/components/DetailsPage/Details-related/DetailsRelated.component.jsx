import { useEffect, useState } from "react";
import axios from "axios";
import { BACK_URI } from "../../../config/keys";
import Card from "../../ReusableComponents/single-card/card.components";

const DetailsRelated = ({ category, brand, id }) => {
  const [list, setlist] = useState([]);
  useEffect(() => {
    getData();
  }, []);
  const getData = async () => {
    const { data } = await axios.get(
      `${BACK_URI}/api/product/related?category=${category}&brand=${brand}&id=${id}`
    );
    setlist(data);
  };
  return (
    <>
      {list.length > 0 && (
        <div className="font-medium ml-2">Related Products</div>
      )}
      <div className="grid grid-cols-2 md:grid-cols-6 mt-2 ">
        {list?.map((product) => (
          <div key={product._id} className="col-md-2 p-2">
            <Card singleProduct={product} />
          </div>
        ))}
      </div>
    </>
  );
};

export default DetailsRelated;
