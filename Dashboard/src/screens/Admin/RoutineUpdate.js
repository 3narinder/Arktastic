import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { singleRoutine } from "../../redux/routine/routineAction.js";
import { useParams } from "react-router-dom"; // Import useParams
import { listProducts } from "../../redux/products/productActions.js";
import { useState } from "react";

const RoutineUpdate = () => {
  const dispatch = useDispatch();
  const { id } = useParams(); // Get the id from URL parameters

  const routineState = useSelector((state) => state.routineState);
  const { routine } = routineState;

  const productList = useSelector((state) => state.productList);
  const { loading, products, total } = productList;

  const [pagesize, setpagesize] = useState(30);
  const [search, setsearch] = useState("");
  const [pagenumber, setpagenumber] = useState(1);

  useEffect(() => {
    dispatch(singleRoutine(id)); // Dispatch the action with the id
    dispatch(
      listProducts(
        search.length > 0 && search,
        pagesize,
        pagenumber,
        null,
        null,
        null,
        null,
        null,
        null,
        null,
        null, //department
        null,
        null,
        null,
        null,
        null,
        null,
        null,
        null,
        null,
        null,
        null,
        null,
        id
      )
    );
  }, [dispatch, id]); // Make sure to include id as a dependency

  return (
    <div className="mt-16">
      {products?.map((product) => (
        <div key={product._id}>{product.name}</div>
      ))}
    </div>
  );
};

export default RoutineUpdate;
