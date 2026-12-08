import { useEffect, useState ,lazy} from "react";
import { useDispatch, useSelector } from "react-redux";

import { listbrands } from "../../../../../redux/brand/brandActions";
// import { ADMIN_COLLECTION_UPDATE_RESET } from "../../../../../redux/collection/collectionTypes";
import { IMAGES_UPLOAD_RESET } from "../../../../../redux/image/imageTypes";
import ReactPaginate from "react-paginate";
import BrandActions from "./BrandActions";

const  BrandsTable = lazy(()=>import("./BrandsTable"));

const BrandsList = () => {
  // hooks
  const dispatch = useDispatch();

  // states
  const [sortby, setsortby] = useState("name");
  const [sortdirection, setsortdirection] = useState("asc");
  const [pagenumber, setpagenumber] = useState(1);

  //states for BrandActions
  const [brandKeyword, setBrandKeyword] = useState("");
  const [type, settype] = useState("");

  // global states
  const brandState = useSelector((state) => state.brandState);
  const { brandslist, totalBrandCount, loading } = brandState;
  
  useEffect(() => {
    // console.log("BRANDS,type",brandKeyword,type)
    dispatch(listbrands(type,brandKeyword,sortby, pagenumber, sortdirection));
    dispatch({type: IMAGES_UPLOAD_RESET});
  }, [dispatch,pagenumber, sortby,brandKeyword,type]);

  function handlePageClick({ selected: selectedPage }) {
    setpagenumber(selectedPage + 1);
  }

  return (
    <>
      <div className="bg-white pb-5">
        <BrandActions 
          setBrandKeyword={setBrandKeyword}
          settype={settype}
       />
        <BrandsTable brandslist={brandslist} />
       
        <ReactPaginate
          previousLabel={"previous"}
          nextLabel={"next"}
          breakLabel={"..."}
          breakClassName={"break-me"}
          pageCount={totalBrandCount / 50}
          marginPagesDisplayed={2}
          pageRangeDisplayed={5}
          onPageChange={handlePageClick}
          containerClassName={"pagination"}
          subContainerClassName={"pages pagination"}
          activeClassName={"active"}
          forcePage={pagenumber - 1}
        />
      </div>
    </>
  );
};

export default BrandsList;
