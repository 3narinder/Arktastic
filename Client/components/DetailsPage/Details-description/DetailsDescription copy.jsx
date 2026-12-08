import { useState } from "react";
import ReactHtmlParser from "react-html-parser";
import { IoRemove, IoAdd } from "react-icons/io5";
import DetailsReview from "../Details-reviews/DetailsReview";

const DetailsDescription = ({ profile, singleProduct }) => {
  const [accordionPanel, setaccordionPanel] = useState("detail");
  return (
    <div className="mt-4 md:mt-16 mb-9 no-tap">
      <div className="flex flex-wrap items-center border-b mb-4 cursor-pointer">
        <h3
          className={`mr-6 pt-4 pb-2 cursor-pointer font-medium  md:text-base md:text-sm text-xs ${
            accordionPanel === "detail"
              ? "border-b-2  border-red-400 text-red-400"
              : "border-b-2  border-transparent"
          }`}
          onClick={() => setaccordionPanel("detail")}
        >
          Description
        </h3>
        <h3
          className={`mr-6 pt-4 pb-2 cursor-pointer font-medium  md:text-base md:text-sm text-xs ${
            accordionPanel === "spec"
              ? "border-b-2  border-red-400 text-red-400"
              : "border-b-2  border-transparent"
          }`}
          onClick={() => setaccordionPanel("spec")}
        >
          Specifications
        </h3>
        <h3
          className={`mr-6 pt-4 pb-2 cursor-pointer font-medium  md:text-base md:text-sm text-xs ${
            accordionPanel === "info"
              ? "border-b-2  border-red-400 text-red-400"
              : "border-b-2  border-transparent"
          }`}
          onClick={() => setaccordionPanel("info")}
        >
          Shipping & Returns
        </h3>
        <h3
          className={` pt-4 pb-2 cursor-pointer font-medium  md:text-base md:text-sm text-xs ${
            accordionPanel === "review"
              ? "border-b-2  border-red-400 text-red-400"
              : "border-b-2  border-transparent"
          }`}
          onClick={() => setaccordionPanel("review")}
        >
          Reviews <span className="text-xxs">({singleProduct.numReviews})</span>
        </h3>
      </div>

      {accordionPanel === "detail" && (
        <div className="detail-font">
          <>{ReactHtmlParser(singleProduct?.description)}</>
        </div>
      )}

      {accordionPanel === "spec" && (
        <div>
          <ul className="detail-font">
            {singleProduct.color && (
              <li>
                <span className="__600">Color: </span> <span>{singleProduct.color}</span>
              </li>
            )}
            {singleProduct?.weight && singleProduct.weight != 0 ? (
              <li>
                <span className="__600">Weight: </span> <span>{singleProduct.weight}gm</span>
              </li>
            ) : null}
            <li>
              <span className="__600">Sizes: </span> <span>{singleProduct.size_names}</span>
            </li>
            {singleProduct?.articleAttributes &&
              Object.keys(singleProduct.articleAttributes).map(
                (key) =>
                  singleProduct.articleAttributes[key] && (
                    <li key={singleProduct._id}>
                      <span className="__600">{key}: </span>
                      <span>{singleProduct.articleAttributes[key]}</span>
                    </li>
                  )
              )}
          </ul>
        </div>
      )}

      {accordionPanel === "info" && (
        <div>
          <div className="mt-2">
            <h2 className="__500">Shipping</h2>
            <p>
              Currently we are shipping orders in australia &amp; New Zealand only going
              international soon.
            </p>
          </div>
          <div className="mt-2">
            <h2 className="__500">Returns</h2>
            <div>
              <h4>
                If you are not satisfied with your purchase you can return it to us within{" "}
                {singleProduct?.merchant.returnPeriod} days.
              </h4>
              <h5 className="mt-2">
                You can <b>return</b> this product in these scenario:
              </h5>
              <ul className="mt-2 mb-2">
                {singleProduct?.returnPolicy.length > 0
                  ? singleProduct?.returnPolicy.map((ret) => (
                      <ol
                        style={{ listStyle: "initial" }}
                        key={ret}
                        className="__400 text-default text-upper pl-3"
                      >
                        {ret === "CHANGEOFMIND" ? (
                          <li>Change of mind</li>
                        ) : ret === "WRONGSIZE" ? (
                          <li>Got Wrong size</li>
                        ) : (
                          <li>Received Defected Item</li>
                        )}
                      </ol>
                    ))
                  : "This item cannot be returned"}
              </ul>
              <a href="/explore/returns" target="_blank" className="text-red-400">
                More Info
              </a>
            </div>
          </div>
          <div className="mt-2">
            <h2 className="__500">Need Assistance?</h2>
            <p>
              Email us at{" "}
              <a
                className="underline text-primary"
                href="https://mail.google.com/mail/?view=cm&fs=1&tf=1&to=support@arktastic.com"
              >
                support@arktastic.com
              </a>
              .
            </p>
          </div>
        </div>
      )}

      {accordionPanel == "review" && <DetailsReview profile={profile} product={singleProduct} />}
      <hr className="my-5" />
    </div>
  );
};

export default DetailsDescription;
