import { useEffect, useState } from "react";
import MerchantCreate from "../../components/admin/Listing/Merchant/MerchantCreate/MerchantCreate";
import Back from "../../components/reusable/Back/Back";
import PermissionWrapper from "../../config/PermissionWrapper";
import { useParams } from "react-router-dom";

const MerchantCreateScreen = ({ location, history }) => {
  // const [redirectTrigger, setNavigateTrigger] = useState(false);
  // const redirect = location.search ? location.search.split("=")[1] : "/merchant/list";

  // const redirectToListHandler = (e) => {
  //   setNavigateTrigger(e);
  // };

  // useEffect(() => {
  // if (redirectTrigger == true) {
  //   history && navigate(redirect);
  // }
  // return () => {
  //   setNavigateTrigger(false);
  // };
  // }, [redirectTrigger, history, redirect]);

  return (
    <PermissionWrapper allowance="W_MERCHANTS" showText>
      <main>
        <Back to="/" />
        {/* <MerchantCreate AddedMerchant={redirectToListHandler} /> */}
        <MerchantCreate />
      </main>
    </PermissionWrapper>
  );
};

export default MerchantCreateScreen;
