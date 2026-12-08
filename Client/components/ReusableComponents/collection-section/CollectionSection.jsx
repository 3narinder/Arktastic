import { isEmpty } from "lodash";
import Link from "next/link";
import CollectionPoster from "./CollectionPoster";

const CollectionSection = ({ col, index }) => {
  const { collectionId, grid } = col;

  return (
    <div className={`px-1 ${grid}`}>
      {collectionId.collectionType === "GROUP" ? (
        <Link
          href={{
            pathname: "/products",
            query: {
              collection: collectionId.permalink,
              type: "all",
              page: 1,
            },
          }}
          prefetch={false}
          passHref
        >
          <a className="cursor-pointer">
            <CollectionPoster
              index={index}
              collectionId={collectionId}
              key={collectionId._id}
              grid={grid}
            />
          </a>
        </Link>
      ) : !isEmpty(collectionId?.productFilters) > 0 ? (
        <Link
          href={{
            pathname: `${collectionId.posterSettings?.targetLocation}`,
            query: {
              page: 1,
              ...collectionId.productFilters,
            },
          }}
          prefetch={false}
          passHref
        >
          <a className="cursor-pointer">
            <CollectionPoster index={index} collectionId={collectionId} grid={grid} />
          </a>
        </Link>
      ) : (
        <Link
          href={
            collectionId.posterSettings?.targetLocation?.length > 0
              ? collectionId.posterSettings?.targetLocation
              : "#"
          }
          passHref
          prefetch={false}
        >
          <a className="cursor-pointer">
            <CollectionPoster index={index} collectionId={collectionId} grid={grid} />
          </a>
        </Link>
      )}
    </div>
  );
};

export default CollectionSection;
