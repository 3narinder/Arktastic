import MetaComponent from "../../components/ReusableComponents/metacomponent/MetaComponent";
import { BACK_URI } from "../../config/keys";

const success = () => {
  return (
    <main>
      <MetaComponent noIndex />
      <div className="container mt-4">
        <div className="heading">Please wait while we are proccessing your order</div>
        <div className="para">You will get redirected automatically</div>
        <div className="mt-3">
          <h5 className="text-upper">Please do not close or refresh the page.</h5>
        </div>
      </div>
    </main>
  );
};

export async function getServerSideProps({ query }) {
  await fetch(
    `${BACK_URI}/api/payment/zip/completepayment?order_id=${query.order_id}&token=${query.token}&result=${query.result}&checkoutId=${query.checkoutId}&customerId=${query.customerId}`
  );
  // const data = await res.json();
  console.log(query.result);
  if (query.result === "approved") {
    return {
      redirect: {
        permanent: false,
        destination: `/completed?ott=${query.token}`,
      },
    };
  } else {
    return {
      redirect: {
        permanent: false,
        destination: `/cancel?session_id=${query.token}`,
      },
    };
  }
}

export default success;
