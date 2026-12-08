import ReactHtmlParser from "react-html-parser";
import dynamic from "next/dynamic";
import { TbPoint } from "react-icons/tb";
const DetailsReview = dynamic(() => import("../Details-reviews/DetailsReview"), { ssr: false });

export const accessoriesDescriptionTemplate = (
  singleProduct,
  accordionPanel,
  setaccordionPanel,
  profile
) => {
  return (
    <>
      <div className="flex flex-wrap items-center justify-center border-b mb-4 cursor-pointer ">
        <h3
          className={`mr-6 pt-4 pb-2 cursor-pointer font-semibold text-zinc-600 text-base ${
            accordionPanel === "detail"
              ? "border-b-2  border-slate-700 text-zinc-600"
              : "border-b-2  border-transparent"
          }`}
          onClick={() => setaccordionPanel("detail")}
        >
          Product Details
        </h3>

        <h3
          className={` pt-4 pb-2 cursor-pointer font-semibold text-zinc-600 text-base ${
            accordionPanel === "review"
              ? "border-b-2  border-slate-700 text-zinc-600"
              : "border-b-2  border-transparent"
          }`}
          onClick={() => setaccordionPanel("review")}
        >
          Customer Reviews ({singleProduct?.numReviews})
        </h3>
      </div>

      {accordionPanel === "detail" && (
        <div className="min-h-specs">
          <h5 className="font-semibold">Description</h5>
          <div className="unset-tailwind detail-font ">
            <>{ReactHtmlParser(singleProduct?.description)}</>
          </div>
          <div className="flex flex-col md:flex-row mt-12">
            {singleProduct?.specsFields && Object.keys(singleProduct?.specsFields).length > 0 && (
              <div className="md:w-6/12 w-full">
                <h5 className="font-semibold mt-6">Specifications</h5>
                <ul className="unset-tailwind detail-font">
                  {singleProduct?.specsFields &&
                    Object.keys(singleProduct?.specsFields).length > 0 &&
                    Object.keys(singleProduct?.specsFields).map((key) => (
                      <>
                        {singleProduct?.specsFields[key].length > 0 && (
                          <div className="border-b border-solid border-gray-100 flex items-center py-4">
                            <span className="w-4/12 font-medium bg-white">
                              {key.replace(/([A-Z])/g, " $1").replace(/^./, function (str) {
                                return str.toUpperCase();
                              })}
                            </span>
                            <span className="w-8/12 font-light capitalize">
                              {singleProduct?.specsFields[key].split("-").join(" ")}
                            </span>
                          </div>
                        )}
                      </>
                    ))}
                </ul>
              </div>
            )}

            <div
              className={`${
                singleProduct?.specsFields && Object.keys(singleProduct?.specsFields).length > 0
                  ? "md:w-6/12 md:ml-4"
                  : "md:w-full md:ml-0"
              } w-full ml-0`}
            >
              {singleProduct?.articleAttributes &&
                Object.keys(singleProduct?.articleAttributes).length > 2 && (
                  <h5 className="font-semibold mt-6">Features</h5>
                )}
              <div className="unset-tailwind detail-font">
                {singleProduct?.articleAttributes &&
                  Object.keys(singleProduct?.articleAttributes).length > 0 &&
                  Object.keys(singleProduct?.articleAttributes).map((key) => (
                    <>
                      {singleProduct?.articleAttributes[key].length > 0 && (
                        <div className="border-b border-solid border-gray-100 flex  py-4">
                          <span className="w-4/12 font-medium bg-white">
                            {key.replace(/([A-Z])/g, " $1").replace(/^./, function (str) {
                              return str.toUpperCase();
                            })}
                          </span>
                          <span className="w-8/12 font-light capitalize">
                            {singleProduct?.articleAttributes[key].split("-").join(" ")}
                          </span>
                        </div>
                      )}
                    </>
                  ))}
                <div className="bg-zinc-50 md:px-8 px-4 py-8 mt-8 my-3">
                  <div>
                    <div className="mx-1 flex items-center">
                      <TbPoint className="text-green-700" />
                      <span className="ml-1 text-green-700 font-semibold">
                        100% Genuine Products
                      </span>
                    </div>
                    <div className="mx-1 flex items-center">
                      <TbPoint className="text-green-700" />
                      <span className="ml-1 text-green-700 font-semibold">Brand New Products</span>
                    </div>
                    <div className="mx-1 flex items-center">
                      <TbPoint className="text-green-700" />
                      <span className="ml-1 text-green-700 font-semibold">Authentic Seller</span>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mt-6 pb-1">Returns</h4>
                    <div>
                      <p className="mt-2">
                        If you are not satisfied with your purchase you can return it to us within{" "}
                        {singleProduct?.merchant?.returnPeriod} days.
                      </p>
                      <p className="mt-2">
                        You can{" "}
                        <a
                          href="/explore/returns"
                          className="underline text-blue-500 cursor-pointer font-semibold"
                          target="_blank"
                        >
                          return
                        </a>{" "}
                        &nbsp;this product in these scenario:
                      </p>
                      <ul className="mt-2 mb-2 ml-4">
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
                    </div>
                  </div>
                  <div className="mt-4">
                    <h4 className="font-semibold">Need More Assistance?</h4>
                    <p className="cursor-pointer">
                      Email us at{" "}
                      <a href="https://mail.google.com/mail/?view=cm&fs=1&tf=1&to=support@arktastic.com">
                        support@arktastic.com
                      </a>
                      ,
                      <span className="text-zinc-600 ml-1">
                        or chat with us from Floating <b>i</b> on right bottom.
                      </span>
                      .
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      {accordionPanel === "review" && (
        <div className="min-h-specs">
          <DetailsReview profile={profile} product={singleProduct} />
        </div>
      )}
    </>
  );
};

export const defaultDescriptionTemplate = (
  singleProduct,
  accordionPanel,
  setaccordionPanel,
  profile
) => {
  return (
    <div>
      <div className="flex flex-wrap items-center justify-center border-b mb-4 cursor-pointer">
        <h3
          className={`mr-6 pt-4 pb-2 cursor-pointer font-semibold text-zinc-600 text-base ${
            accordionPanel === "detail"
              ? "border-b-2  border-slate-700 text-zinc-600"
              : "border-b-2  border-transparent"
          }`}
          onClick={() => setaccordionPanel("detail")}
        >
          Product Description
        </h3>
        <h3
          className={`mr-6 pt-4 pb-2 cursor-pointer font-semibold text-zinc-600 text-base ${
            accordionPanel === "spec"
              ? "border-b-2  border-slate-700 text-zinc-600"
              : "border-b-2  border-transparent"
          }`}
          onClick={() => setaccordionPanel("spec")}
        >
          Specifications
        </h3>
        <h3
          className={`mr-6 pt-4 pb-2 cursor-pointer font-semibold text-zinc-600 text-base ${
            accordionPanel === "info"
              ? "border-b-2  border-slate-700 text-zinc-600"
              : "border-b-2  border-transparent"
          }`}
          onClick={() => setaccordionPanel("info")}
        >
          Shipping & Returns
        </h3>
        <h3
          className={` pt-4 pb-2 cursor-pointer font-semibold text-zinc-600 text-base ${
            accordionPanel === "review"
              ? "border-b-2  border-slate-700 text-zinc-600"
              : "border-b-2  border-transparent"
          }`}
          onClick={() => setaccordionPanel("review")}
        >
          Customer Reviews ({singleProduct?.numReviews})
        </h3>
      </div>

      {accordionPanel === "detail" && (
        <div className="unset-tailwind detail-font min-h-specs">
          <>{ReactHtmlParser(singleProduct?.description)}</>
        </div>
      )}

      {accordionPanel === "spec" && (
        <div className="min-h-specs w-full">
          <div className="unset-tailwind detail-font">
            {singleProduct?.weight && singleProduct.weight != 0 ? (
              <div className="border-b border-solid border-slate-100 flex text-sm  py-4">
                <span className="w-4/12 font-medium font-serif bg-white">Weight</span>
                <span className="w-8/12 font-light font-serif">{singleProduct.weight} gm</span>
              </div>
            ) : null}

            <div className="unset-tailwind detail-font">
              {singleProduct?.articleAttributes &&
                Object.keys(singleProduct?.articleAttributes).length > 0 &&
                Object.keys(singleProduct?.articleAttributes).map((key) => (
                  <>
                    {singleProduct?.articleAttributes[key].length > 0 && (
                      <div className="border-b border-solid border-slate-100 flex text-sm py-4">
                        <span className="w-4/12 font-medium font-serif bg-white">
                          {key.replace(/([A-Z])/g, " $1").replace(/^./, function (str) {
                            return str.toUpperCase();
                          })}
                        </span>
                        <span className="w-8/12 font-normal font-serif capitalize">
                          {singleProduct?.articleAttributes[key].split("-").join(" ")}
                        </span>
                      </div>
                    )}
                  </>
                ))}
            </div>

            <div className="unset-tailwind detail-font">
              {singleProduct?.specsFields &&
                Object.keys(singleProduct?.specsFields).length > 0 &&
                Object.keys(singleProduct?.specsFields).map((key) => (
                  <>
                    {singleProduct?.specsFields[key].length > 0 && (
                      <div className="border-b border-solid border-gray-100 flex items-center py-4">
                        <span className="w-4/12 font-medium bg-white">
                          {key.replace(/([A-Z])/g, " $1").replace(/^./, function (str) {
                            return str.toUpperCase();
                          })}
                        </span>
                        <span className="w-8/12 font-light capitalize">
                          {singleProduct?.specsFields[key].split("-").join(" ")}
                        </span>
                      </div>
                    )}
                  </>
                ))}
            </div>
          </div>
        </div>
      )}

      {accordionPanel === "info" && (
        <div className="unset-tailwind detail-font">
          <div>
            <div className="mx-1 flex items-center">
              <TbPoint className="text-green-700" />
              <span className="ml-1 text-green-700 font-normal tracking-wider text-sm">
                100% Genuine Products
              </span>
            </div>
            <div className="mx-1 flex items-center">
              <TbPoint className="text-green-700" />
              <span className="ml-1 text-green-700 font-normal tracking-wider text-sm">
                Brand New Products
              </span>
            </div>
            <div className="mx-1 flex items-center">
              <TbPoint className="text-green-700" />
              <span className="ml-1 text-green-700 font-normal tracking-wider text-sm">
                Authentic Seller
              </span>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mt-6 pb-1">Returns</h4>
            <div>
              <p className="mt-2">
                If you are not satisfied with your purchase you can return it to us within{" "}
                {singleProduct?.merchant.returnPeriod} days.
              </p>
              <p className="mt-2">
                You can{" "}
                <a
                  href="/explore/returns"
                  className="underline text-blue-500 cursor-pointer font-semibold"
                  target="_blank"
                >
                  return
                </a>
                &nbsp;this product in these scenario:
              </p>
              <ul className="mt-2 mb-2 ml-4">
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
            </div>
          </div>
          <div className="mt-4">
            <h4 className="font-semibold">Need More Assistance?</h4>
            <p className="cursor-pointer">
              Email us at{" "}
              <a href="https://mail.google.com/mail/?view=cm&fs=1&tf=1&to=support@arktastic.com">
                support@arktastic.com
              </a>
              ,
              <span className="text-zinc-600 ml-1">
                or chat with us from Floating <b>i</b> on right bottom.
              </span>
              .
            </p>
          </div>
        </div>
      )}
      {accordionPanel === "review" && (
        <div className="min-h-specs">
          <DetailsReview profile={profile} product={singleProduct} />
        </div>
      )}
    </div>
  );
};
