import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/router";
import { returnRequest } from "../redux/profile/profile.actions";
import { getPerOrder } from "../redux/profile/profile.actions";
import Breadcrum from "../components/ReusableComponents/breadcrum/Breadcrum.component";
// Spinner
import dynamic from "next/dynamic";
import dayjs from "dayjs";

import Spinner from "../components/Layout/Spinner/Spinner";
import MetaComponent from "../components/ReusableComponents/metacomponent/MetaComponent";

const returnreq = () => {
  const router = useRouter();
  const dispatch = useDispatch();
  const { id, back } = router.query;

  const auth = useSelector((state) => state.auth);
  const { customerInfo } = auth;

  const profileState = useSelector((state) => state.profileState);
  const { perOrder, loading } = profileState;

  const [breadcrumObj] = useState([
    {
      id: 1,
      name: "order",
      link: `/order/shipment?orderid=${back}`,
    },
  ]);

  const [reason, setreason] = useState("");
  useEffect(() => {
    id && dispatch(getPerOrder(id));
  }, [id]);
  const handleSubmit = (e) => {
    e.preventDefault();

    if (id && reason) {
      dispatch(returnRequest(id, customerInfo.email, customerInfo.firstName, reason));
      setTimeout(() => {
        router.push({
          pathname: "/order/shipment",
          query: {
            orderid: back,
          },
        });
      }, 2500);
    }
  };

  return (
    <main>
      <MetaComponent title="Request for return" canonical="/returnreq">
        {" "}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org/",
              "@type": "Product",
              name: "Arktastic",
              image: "<logo url>",
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: "4.9",
                bestRating: "5",
                worstRating: "3",
                ratingCount: "200",
                reviewCount: "200",
              },
            }),
          }}
        />
      </MetaComponent>
      <div className="container">
        <Breadcrum breadcrumObj={breadcrumObj} current="Return request" />
        <h1 className="my-10 text-base text-justify w-9/12">
          As per our return policy, some items are not eligible for return as mentioned on the
          product description page. Innerwear and Earrings are non-returnable items unless
          defective. Skincare, Cosmetics, and Perfumes are non-returnable items unless faulty.
        </h1>

        <div className="mt-2">
          <a
            target="_blank"
            className="text-primary underline  md:text-base text-sm uppercase"
            href="/explore/returns"
          >
            <span>view details about returns and T&c</span>
          </a>
        </div>

        {/* <div className="mt-2">
          {perOrder &&
            perOrder &&
            perOrder.products.map((prod) => prod.product.returnPolicy.map((ret) => <li>{ret}</li>))}
        </div> */}
        {!perOrder || loading ? (
          <Spinner />
        ) : perOrder?.orderStatus === "Return Requested" ? (
          <h3 className="uppercase text-xl text-zinc-500 mt-4 text-center">
            Already requested for return
          </h3>
        ) : dayjs(perOrder?.returnEligibilityDate).diff(new Date(), "d") >= 0 ? (
          <>
            <h3 className="mt-4 font-default md:text-base text-sm ">Reference id: {id}</h3>
            {perOrder &&
              perOrder.products.map((prod) =>
                prod.product.returnPolicy.length > 0 ? (
                  <>
                    <div key={prod._id} className="flex flex-col mt-6">
                      <div className="mt-2">
                        {perOrder?.products.map((product) => (
                          <div key={product._id}>
                            <h2 className="md:text-base text-sm">
                              product name: {product.product.name}
                            </h2>
                            <h4 className="md:text-base text-sm">product size: {product.size}</h4>
                          </div>
                        ))}
                      </div>
                      <div className="mt-2">
                        <form onSubmit={handleSubmit}>
                          <div className="form-group">
                            <select
                              onChange={(e) => {
                                setreason(e.target.value);
                              }}
                              className="form-input my-4"
                            >
                              <option value="">Select reason</option>
                              {perOrder &&
                                perOrder.products.map(
                                  (prod) =>
                                    prod.product.returnPolicy.length > 0 &&
                                    prod.product.returnPolicy.map((ret) => (
                                      <option key={ret} value={ret}>
                                        {ret}
                                      </option>
                                    ))
                                )}
                            </select>
                          </div>
                          <button type="submit" className="btn--black mt-4">
                            Submit
                          </button>
                        </form>
                      </div>
                    </div>
                  </>
                ) : (
                  <div>This item is Non-returnable</div>
                )
              )}
          </>
        ) : (
          <div className="mt-6 text-center">
            <h1 className="uppercase text-xl text-zinc-500 mt-4 text-center">
              Your return period has expired.
            </h1>
          </div>
        )}
      </div>
    </main>
  );
};

export default returnreq;
