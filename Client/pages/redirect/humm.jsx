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
  let res = await fetch(
    `${BACK_URI}/api/payment/humm/completepayment?x_account_id=${query.x_account_id}&x_reference=${query.x_reference}&x_currency=${query.x_currency}&x_test=${query.x_test}&x_amount=${query.x_amount}&x_timestamp=${query.x_timestamp}&x_result=${query.x_result}&x_gateway_reference=${query.x_gateway_reference}&x_purchase_number=${query.x_purchase_number}&x_signature=${query.x_signature}`
  );
  const data = await res.json();

  if (query.x_result === "completed") {
    return {
      redirect: {
        permanent: false,
        destination: `/completed?ott=${Math.random() * 1000000}`,
      },
    };
  } else {
    return {
      redirect: {
        permanent: false,
        destination: `/cancel?session_id=${Math.random() * 1000000}`,
      },
    };
  }
}

export default success;
