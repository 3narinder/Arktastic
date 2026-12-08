import { BACK_URI } from "../config/keys";

const success = () => {


  return (
    <main>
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
  const res = await fetch(
    `${BACK_URI}/api/payment/stripe/completepayment?session_id=${query.session_id}&token=${query.token}`
  );
  const data = await res.json();

  if (data.response === "done") {
    return {
      redirect: {
        permanent: false,
        destination: `/completed?ott=${query.token}`,
      },
    };
  }else{
    return {
      redirect: {
        permanent: false,
        destination: `/cancel?session_id=${query.session_id}`,
      },
    };
  };
}

export default success;
