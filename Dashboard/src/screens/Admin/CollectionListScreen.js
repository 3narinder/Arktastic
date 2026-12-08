import React from "react";
import CollectionList from "../../components/admin/Listing/Collection/CollectionList/CollectionList";
import PermissionWrapper from "../../config/PermissionWrapper";
import { useParams } from "react-router-dom";

const CollectionListScreen = () => {
  return (
    <PermissionWrapper allowance="R_COLLECTIONS" showText>
      <main>
        <CollectionList />
      </main>
    </PermissionWrapper>
  );
};

export default CollectionListScreen;
