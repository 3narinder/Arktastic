import { useEffect, lazy } from "react";
import { useDispatch, useSelector } from "react-redux";
import CollectionActions from "../CollectionActions";

import {
  listCollections,
  removeCollection,
} from "../../../../../redux/collection/collectionActions";
import Loader from "../../../../Layout/Loader";
import { ADMIN_COLLECTION_UPDATE_RESET } from "../../../../../redux/collection/collectionTypes";
import { IMAGES_UPLOAD_RESET } from "../../../../../redux/image/imageTypes";
const CollectionTable = lazy(() => import("./CollectionTable"));

const CollectionList = () => {
  // hooks
  const dispatch = useDispatch();
  const collectionState = useSelector((state) => state.collectionState);
  const { collections, loading, message } = collectionState;

  useEffect(() => {
    dispatch(listCollections());
    dispatch({ type: ADMIN_COLLECTION_UPDATE_RESET });
    dispatch({ type: IMAGES_UPLOAD_RESET });
  }, [message]);

  const deleteHandler = (id) => {
    if (window.confirm("Are you sure ?")) {
      dispatch(removeCollection(id));
    }
  };
  return (
    <>
      <CollectionActions />
      <div className="bg-white">
        {loading ? (
          <Loader />
        ) : (
          <>
            <CollectionTable deleteHandler={deleteHandler} collections={collections} />
          </>
        )}
      </div>
    </>
  );
};

export default CollectionList;
