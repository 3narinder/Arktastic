import { debounce } from "lodash";
import { useCallback, useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { debounceDelay } from "../../../../config/Reusable";
import { listCollections, searchCollections } from "../../../../redux/collection/collectionActions";
import { SimpleInputField } from "../../../reusable/InputField/InputField";

const CollectionActions = () => {
  const dispatch = useDispatch();
  const [query, setquery] = useState("");

  useEffect(() => {
    if (query.length > 1) {
      debounceSearch(query);
    } else {
      dispatch(listCollections());
    }
  }, [query]);

  const debounceSearch = useCallback(
    debounce((query) => {
      dispatch(searchCollections(query));
    }, debounceDelay)
  );

  return (
    <div className="h-16 ml-2 flex items-center pr-3 pl-2">
      <div className="mt-4 mr-2 w-full">
        <SimpleInputField
          placeholder="Search by Name or Type"
          onChange={(e) => setquery(e.target.value)}
          vale={query}
        />
      </div>

      <Link to={`/collection/create`} as="collection/create">
        <button className="btn--primary">Create new</button>
      </Link>
    </div>
  );
};

export default CollectionActions;
