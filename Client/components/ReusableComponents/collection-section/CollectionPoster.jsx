import React from "react";
import Image from "next/image";
const CollectionPoster = ({ collectionId, index }) => {
  return (
    <>
      <Image
        src={collectionId?.poster}
        width={
          collectionId.posterSettings?.posterDim?.width
            ? collectionId.posterSettings?.posterDim?.width
            : 800
        }
        height={
          collectionId.posterSettings?.posterDim?.height
            ? collectionId.posterSettings?.posterDim?.height
            : 800
        }
        alt={collectionId?.name}
        priority={index == 0 || index == 1 ? "true" : "false"}
      />

      {collectionId?.posterSettings?.posterTitle.length > 3 && (
        <h3 className="capitalize md:text-base md:text-base text-sm">
          {collectionId?.posterSettings?.posterTitle}
        </h3>
      )}
      {collectionId?.posterSettings?.posterDescription.length > 3 && (
        <p className="md:md:text-sm text-xs text-xxs text-zinc-600">
          {collectionId?.posterSettings?.posterDescription}
        </p>
      )}
    </>
  );
};

export default CollectionPoster;
